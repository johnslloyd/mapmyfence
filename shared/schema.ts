import { pgTable, text, serial, doublePrecision, timestamp, integer, boolean, unique } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  hashedPassword: text("hashed_password").notNull(),
  // Password reset — set together, cleared together. Store a SHA-256
  // HASH of the reset token here, never the raw token (same reasoning as
  // hashing the password itself: a DB leak shouldn't hand out usable
  // credentials). The raw token only ever exists in the emailed link and
  // the incoming request that redeems it.
  resetTokenHash: text("reset_token_hash"),
  resetTokenExpiresAt: timestamp("reset_token_expires_at"),
  // Free accounts are capped at FREE_PROPERTY_LIMIT properties (see
  // server/routes.ts); Pro is unlimited, and (2026-09-10) gates access
  // to the Mapbox-powered map tier too — see the Account tiers section
  // in CLAUDE.md for the cost reasoning. No billing exists yet, and
  // upgrading is no longer self-serve as of the same date: a user
  // REQUESTS Pro (planRequestedAt below), an admin manually approves it
  // (POST /api/account/upgrade sets the request; POST
  // /api/admin/users/:id/approve-pro grants it) — a deliberate,
  // explicit choice to curate who gets a real, cost-sensitive external
  // dependency (Mapbox) during beta, not a payment gate.
  plan: text("plan", { enum: ["free", "pro"] }).default("free").notNull(),
  // Null = no pending request. Set the moment a user asks for Pro
  // (POST /api/account/upgrade); cleared either by approval (plan
  // flips to "pro" at the same time) or by an admin dismissing the
  // request without granting it. A user can be free with a pending
  // request — plan alone doesn't capture that state, which is why this
  // is a separate column rather than widening plan's enum to a third
  // value: every existing plan === "pro" / !== "pro" check elsewhere in
  // the app stays correct unchanged (a pending request is still "not
  // pro" everywhere that matters — the property limit, Mapbox access).
  planRequestedAt: timestamp("plan_requested_at"),
  // Gates /admin and the api.admin.* routes — checked server-side on
  // every admin route (server/adminRoutes.ts), never just hidden client-
  // side. False for everyone by default; there's no self-serve way to
  // become an admin (that would defeat the point) — granted by hand
  // against the DB, same spirit as the account-deletion flow being
  // deliberately not self-serve yet.
  isAdmin: boolean("is_admin").default(false).notNull(),
  // Added retroactively (2026-08-30, alongside the admin panel) —
  // existing rows backfill to the migration's run time, NOT their real
  // signup date, since that was never captured before now. Real for
  // every account created from this point forward.
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// A property is just an address — no type, no status. One user can have
// many properties (multiple yards). Renamed from the original "projects"
// table (2026-08-28 restructure, see CLAUDE.md's "Property / Project
// restructure" section) once it became clear "project" was being asked
// to carry two different meanings: the physical yard (never changes,
// has an address) and a typed unit of work on that yard (has a status,
// a lifecycle, and — with the lawn-care vertical coming — a type).
export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address"),
  description: text("description"),
  // The yard's confirmed map location (2026-10-16). Set when the user
  // taps "Use my location" while adding a property (the browser's own
  // Geolocation API — no vendor). When present, the editor opens here
  // directly instead of geocoding `address`, which is the step real
  // users kept failing at (Nominatim often lacks house-level data).
  // Nullable: every property created before this, or by typing an
  // address, has none and falls back to geocoding exactly as before.
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  userId: text("user_id").references(() => users.id),
});

// A project is a typed, named, statused unit of work under a property —
// "Backyard Privacy Fence" (type: fence), "Spring Pre-Emergent Plan"
// (type: lawn_care). This is the NEW entity that used to be conflated
// with the property itself. `status` moved here from the old top-level
// table — it always described work-in-progress, never the property.
// Every existing property got exactly one type="fence" project created
// for it during the restructure migration, so today's single-fence-plan
// UX is unchanged; multiple projects per property (a second fence
// project, or eventually a lawn-care project) is what this unlocks.
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id, { onDelete: 'cascade' }).notNull(),
  type: text("type", { enum: ["fence", "lawn_care"] }).notNull(),
  name: text("name").notNull(),
  // Narrowed 2026-09-13, direct feedback — "in-progress"/"completed"
  // never had a way to actually get set (no UI ever wrote them; every
  // project sat at "planning" forever regardless of real progress) and
  // status is only meaningful at all for a business/Pro project today:
  // "quoting" is set automatically the moment a quote is sent
  // (POST /api/projects/:id/quotes), never chosen by hand. A DIY
  // project has no event that could ever move it off "planning", so
  // the client deliberately doesn't surface status for those at all —
  // see Properties.tsx/PropertyOverview.tsx. `text`'s `enum` option is
  // TS-only (see "Database migrations" in CLAUDE.md), so narrowing this
  // needed no ALTER TABLE — a stray old "in-progress"/"completed" row
  // simply can't exist since nothing ever wrote one.
  //
  // "scheduled" added (2026-09-16) — scheduling MVP slice 1. Same
  // manual-only caveat as the dropped in-progress/completed values: the
  // app has no way to observe that a business actually called the
  // customer and agreed a date, so this is set by the business clicking
  // "Mark as Scheduled" on their Sent Quotes list after a quote's
  // acceptedAt is set (see quotes.acceptedAt below), not inferred.
  status: text("status", { enum: ["planning", "quoting", "scheduled"] }).default("planning").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const fenceLines = pgTable("fence_lines", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id, { onDelete: 'cascade' }).notNull(),
  name: text("name").notNull(),
  material: text("material"), // e.g., Cedar, Vinyl, Chain Link
  height: doublePrecision("height"), // in feet
  length: doublePrecision("length"), // in feet
  color: text("color"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const coordinates = pgTable("coordinates", {
  id: serial("id").primaryKey(),
  fenceLineId: integer("fence_line_id").references(() => fenceLines.id, { onDelete: 'cascade' }).notNull(),
  order: integer("order").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
});

// A gate placed on a fence line. Deliberately NOT user-drawn — the user
// picks "single" or "double" and clicks a spot on the already-drawn
// line; the gate snaps to that click's position on whichever segment it
// landed on. Storing (segmentIndex, position) rather than a raw lat/lng
// is what makes that survive later edits: MapEditorComponent already
// lets a fence line's points be dragged after the fact, and a
// segment-relative position is re-derived by interpolating between
// coordinates[segmentIndex] and coordinates[segmentIndex+1] at render
// time, so the gate stays put relative to the line even if an endpoint
// moves — the same "derive, don't duplicate" spirit as recomputing
// length from coordinates instead of trusting a stored value.
export const gates = pgTable("gates", {
  id: serial("id").primaryKey(),
  fenceLineId: integer("fence_line_id").references(() => fenceLines.id, { onDelete: 'cascade' }).notNull(),
  type: text("type", { enum: ["single", "double"] }).notNull(),
  // The gate sits on the segment between coordinates[segmentIndex] and
  // coordinates[segmentIndex+1] (coordinates ordered by `order`).
  segmentIndex: integer("segment_index").notNull(),
  // 0..1 fraction along that segment where the gate is centered —
  // wherever the user actually clicked, projected onto the segment.
  position: doublePrecision("position").notNull().default(0.5),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Yard-care vertical groundwork — schema only, nothing else built yet.
// A yard boundary is the enclosed polygon for a property, distinct from
// fenceLines (open polylines with a length): fertilizer/pre-emergent/
// herbicide coverage is sold per square foot, the same way fence
// materials are sold per linear foot, so a future lawn-care estimate
// engine needs an area, not a length. Belongs to the PROPERTY, not a
// project — the physical boundary doesn't change between (say) a Spring
// and a Fall lawn-care project on the same yard, so it's measured once
// per property and reused, not duplicated per project. One boundary per
// property — enforced via .unique() on propertyId. No drawing UI, no
// area-based product recommendations, and no timing/scheduling logic
// exist yet — see "Lawn-care vertical — architecture groundwork only" in
// CLAUDE.md for what this is (and isn't) meant to unblock.
export const yardBoundaries = pgTable("yard_boundaries", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id, { onDelete: 'cascade' }).notNull().unique(),
  areaSqFt: doublePrecision("area_sq_ft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const yardBoundaryPoints = pgTable("yard_boundary_points", {
  id: serial("id").primaryKey(),
  yardBoundaryId: integer("yard_boundary_id").references(() => yardBoundaries.id, { onDelete: 'cascade' }).notNull(),
  order: integer("order").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
});

// Minimal local usage funnel logging — no external analytics service.
// Deliberately NOT foreign-keyed to properties/projects/users: this is an
// append-only log, and a hard FK would block deleting a property/project/
// user that has history.
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  // "property_created" added alongside the Property/Project restructure —
  // fires on the top-level "Add a Property" action (which also creates
  // that property's first project, so a property_created event is always
  // paired with a project_created one today). "project_created" now means
  // a typed project specifically, not the old top-level entity.
  // "admin_viewed_users"/"admin_viewed_user" (2026-08-30) are the admin
  // panel's own audit trail — see targetUserId below and
  // server/adminRoutes.ts. Deliberately logged the same way every other
  // funnel event is, not a separate audit system, so "who looked at
  // what, and when" lives in one place. "admin_viewed_project"
  // (2026-09-01) is the same idea, one level deeper — opening a specific
  // fence diagram/estimate from a user's detail page. "admin_deleted_user"
  // (2026-09-04) is the one admin_* event that's an ACTION, not a view —
  // targetUserId there points at a user row that's gone the instant
  // after the event is written; harmless, since targetUserId (like
  // userId) carries no FK constraint to users.id. "pro_requested"
  // (2026-09-10) fires when a user asks for Pro (userId = the
  // requester); "admin_approved_pro"/"admin_dismissed_pro_request" are
  // the admin's two possible responses to that request (userId = the
  // admin, targetUserId = the requester) — the second and third
  // admin_* ACTIONS after admin_deleted_user, same convention.
  // "quote_accepted" (2026-09-16, scheduling MVP slice 1) fires from the
  // public, no-login accept route — userId is left unset (there's no
  // account on that side of the request), same as any other funnel event
  // triggered by a guest.
  // "admin_sent_property" (2026-12-01): an admin transferred one of
  // their own properties to another user (userId = admin, targetUserId =
  // recipient, propertyId = the property). See CLAUDE.md "Admin: send a
  // property to a user".
  type: text("type", {
    enum: ["property_created", "project_created", "fence_line_created", "estimate_viewed", "account_created", "account_upgraded", "admin_viewed_users", "admin_viewed_user", "admin_viewed_project", "admin_deleted_user", "pro_requested", "admin_approved_pro", "admin_dismissed_pro_request", "quote_accepted", "admin_sent_property"],
  }).notNull(),
  propertyId: integer("property_id"),
  projectId: integer("project_id"),
  // For every event type EXCEPT the admin_* ones, this is who the event
  // is ABOUT (the new account, the property's owner, etc.). For
  // admin_viewed_users/admin_viewed_user, this is the ADMIN who took the
  // action instead — targetUserId (admin_viewed_user only) is who they
  // looked at. Reusing `userId` for "the admin" rather than adding a
  // third id column keeps every other event type's meaning unchanged.
  userId: text("user_id"),
  targetUserId: text("target_user_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // e.g., "6 ft. Cedar Fence Panel"
  // "fertilizer"/"pre_emergent"/"herbicide"/"pesticide" are lawn-care
  // groundwork — placeholder types only, nothing seeds or queries them
  // yet (no lawn-care estimate engine exists). Added now because this
  // is a TypeScript-only enum (Drizzle's `enum` option, not a native
  // Postgres constraint — see "Database migrations" below), so there's
  // zero migration cost to reserving the values ahead of the feature.
  type: text("type", { enum: ["panel", "post", "concrete", "gate", "picket", "rail", "fasteners", "fertilizer", "pre_emergent", "herbicide", "pesticide"] }).notNull(),
  store: text("store", { enum: ["lowes", "home_depot"] }).notNull(),
  price: doublePrecision("price").notNull(), // price per unit
  unit: text("unit"), // e.g., "per panel", "per bag"
  url: text("url"), // URL to the product page
  sku: text("sku"), // Store's SKU
  // Meaningful for "post", "rail", and "picket" — which wood species this
  // listing is. Full species consistency: a "Wood: Cedar" fence line uses
  // cedar posts and rails too, not just cedar pickets (a deliberate
  // decision — the more common real-world default is PT pine framing
  // regardless of picket species, but this app intentionally goes
  // further). concrete/fasteners/gate stay untagged/null — genuinely no
  // species variant exists for hardware/consumables.
  material: text("material", { enum: ["pine", "cedar"] }),
  // Meaningful for "post" and "picket" — which fence height (ft) this
  // listing is sized for. A post long enough to be buried for a 6-ft
  // fence isn't long enough for an 8-ft fence, and 8-ft pickets are a
  // different (longer, often thicker-profile) product than 6-ft ones.
  // "rail" is NOT height-tagged — the horizontal board itself is the
  // same 8-ft length regardless of fence height; only the QUANTITY per
  // section changes for taller fences (see RAILS_PER_SECTION in
  // server/estimates.ts). concrete/fasteners/gate stay untagged/null.
  forHeight: integer("for_height"),
  // Meaningful only for type="gate" — which role this hardware plays in
  // a gate's BOM. A "single" gate needs one hardware_kit (hinges +
  // latch); a "double" gate needs two (one per leaf) PLUS one
  // cane_bolt to anchor the inactive leaf into the ground — modeled as
  // two real, separately-bought hardware products rather than one
  // fabricated "double gate kit" SKU, because no single-SKU double-gate
  // kit was found to actually exist at either retailer (see
  // server/estimates.ts). Gate hardware is species-agnostic (steel),
  // so `material`/`forHeight` stay null here the same as concrete and
  // fasteners.
  gateComponent: text("gate_component", { enum: ["hardware_kit", "cane_bolt"] }),
});

// Business tier, phase 0 (2026-09-10) — see CLAUDE.md's "PostPlotter for
// Business" section for the full product reasoning. A business is a
// ROSTER of member accounts, not a bigger toolset of its own: the
// business itself gets no extra fence-planning capability, it grants
// every member Pro-tier access automatically for as long as they're on
// the roster (see server/auth.ts's isEffectivelyPro). Deliberately does
// NOT own properties or projects — an org never appears as a FK on
// `projects`/`properties` at all. A project is tagged to a business only
// indirectly, through the `quotes` row that names it (`quotes.
// organizationId`) — the actual thing a quote needs to know "who sent
// this," not a general-purpose ownership link. This was a deliberate
// choice over adding a `projects.organizationId` column: nothing in
// Phase 1 needs "list every project this business has touched," only
// "who is this specific quote from," so the narrower attachment point
// is what actually gets built — see CLAUDE.md's Phase 1 write-up.
//
// `phone`/`email` (2026-09-10, Phase 1) are the business's own contact
// info, shown on a sent quote — plain text, no verification, editable by
// any admin member (see PUT /api/my-organization). Deliberately NOT
// re-derived from the sending member's own personal account — a
// business wants ITS number on a quote, not whichever member happened
// to send it.
export const organizations = pgTable("organizations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone"),
  email: text("email"),
  // Phase 2 (2026-09-10) — a small logo, stored as a base64 data URI
  // directly in this row rather than a real object-storage service.
  // This app has no file-upload subsystem anywhere else (satellite
  // imagery is FETCHED from Esri, never uploaded) and no S3/Cloudinary
  // account exists — adding one just for a small logo would be a new
  // external dependency for a nice-to-have. Postgres already holds
  // everything else this app needs; a client-side-resized logo (a few
  // hundred KB at most, enforced by ORG_LOGO_MAX_CHARS in
  // shared/routes.ts) costs nothing extra to keep here. Revisit if
  // logos turn out to need real CDN delivery at scale.
  logoData: text("logo_data"),
  // Phase 3 (2026-09-10) — a flat, material/height-agnostic add-on rate
  // for tearing down an EXISTING fence before building the new one.
  // Deliberately NOT a row in organizationRates below: teardown isn't
  // about what's being BUILT (material/height), it's about what's
  // being removed — one number covers it regardless of the new fence's
  // material, and it's opt-in per quote (see quotes.includesTeardown).
  teardownRatePerFoot: doublePrecision("teardown_rate_per_foot"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Phase 3 (2026-09-10) — the business's OWN sell rate per linear foot,
// set by material AND height (a taller fence costs more to build, same
// real-world reasoning `products.forHeight` already models for retail
// cost). This is a genuine pivot from Phase 1: a sent quote's bottom-
// line price used to be the real Lowe's/Home Depot material cost
// (`calculateEstimate`'s output) presented as a rate; it's now this —
// the business's own price, which fully REPLACES that calculation for
// quote creation. Direct product decision, not a default: a contractor
// can't hand a customer an itemized Lowe's receipt (this app's own
// original framing for the linear-foot view), and exposing PostPlotter's
// computed retail cost as the quote total was already halfway to that
// mistake — this closes the gap. `calculateEstimate` and the real
// material cost are STILL used for the DIYer's own itemized view
// (Editor.tsx's MaterialEstimates/ShoppingList) — nothing there changed.
//
// A row-per-(material, height) table, not 6 flat columns on
// `organizations` — this app's own `material` values have already
// grown once before (pine / cedar / pine-post-cedar-picket, added
// 2026-09-03, see CLAUDE.md), and a table survives that kind of growth
// without a schema migration each time, the same reasoning `products`
// itself already uses (type/store/material/forHeight as row dimensions,
// not one column per combination). Missing = "this business doesn't
// quote this material/height yet," not "$0" — a project needing an
// unset combination blocks quote creation with a clear message (see
// server/routes.ts) rather than silently pricing it free.
export const organizationRates = pgTable("organization_rates", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").references(() => organizations.id, { onDelete: 'cascade' }).notNull(),
  // Matches fenceLines.material's real values exactly — "wood_pine" |
  // "wood_cedar" | "wood_pine_cedar_picket" (see EditFenceLineCard.tsx's
  // Material select). Kept as free text, same as fenceLines.material
  // itself, rather than a native enum — this app's own convention (see
  // "Database migrations" in CLAUDE.md on why Drizzle's `enum` option
  // is TypeScript-only) already makes adding a 4th material combo free.
  material: text("material").notNull(),
  height: integer("height").notNull(),
  ratePerFoot: doublePrecision("rate_per_foot").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  // One rate per (business, material, height) — setting a new rate for
  // a combination that already has one is an UPDATE, not a second row.
  uniqueRate: unique().on(table.organizationId, table.material, table.height),
}));

// One row per person on a business's roster. `role` is per-membership,
// not a single fixed ownerId on the organization — deliberately, so a
// business can have more than one admin (a real, explicit product
// decision, not the default "one owner" shape most Rails-tutorial SaaS
// examples reach for). The invariant every business must have AT LEAST
// ONE admin is enforced in server/storage.ts (removeOrganizationMember/
// updateOrganizationMemberRole refuse to leave a business with zero) —
// not something a plain CHECK constraint can express cleanly across
// multiple rows, so this follows the same "guard it in application code"
// convention already established for the gate-blocks-point-deletion
// rule elsewhere in this app, not a new pattern.
export const organizationMembers = pgTable("organization_members", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").references(() => organizations.id, { onDelete: 'cascade' }).notNull(),
  userId: text("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  role: text("role", { enum: ["admin", "member"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  // A person can't be added to the same business twice — a real
  // integrity rule, not just a nicety, so this is a genuine DB
  // constraint rather than only an application-level check.
  uniqueMembership: unique().on(table.organizationId, table.userId),
}));

// Business tier, Phase 1 (2026-09-10) — the actual hypothesis being
// tested: can a solo pro send a customer a real, linked, bottom-line
// quote and have them accept it. See CLAUDE.md's Phase 1 write-up for
// the full reasoning; the short version of every non-obvious choice
// below:
//
// - **Snapshot, not live-computed.** `totalLinearFeet`/`totalCost`, and
//   the `businessName`/`businessPhone`/`businessEmail` trio, are all
//   frozen at send time. A live-recalculated price could silently
//   change what the customer was actually offered if retailer prices
//   move, or if the sending business later edits its own contact info —
//   same "freeze what was actually promised" reasoning as this app's
//   password-reset token, just applied to a quote instead of a login
//   credential.
// - **`tokenHash`, never the raw token** — identical reasoning to
//   `users.resetTokenHash`: the public link's token is SHA-256 hashed
//   here; the raw value only ever exists in the emailed link and the
//   incoming request that redeems it, so a DB leak can't hand out
//   working quote links.
// - **No `acceptedAt` (or any accept/status tracking) yet** — the
//   accept button and any sent/viewed/accepted status view are
//   explicitly deferred past this first slice (see CLAUDE.md); adding a
//   nullable column later is the same cheap escape hatch every other
//   incremental column in this file already uses, so there's no cost to
//   waiting for it to actually be needed.
// - **`createdByUserId` is a plain, unconstrained `text` column** — same
//   convention as `events.userId`/`.targetUserId`: a quote is a
//   historical record of what was actually sent, and shouldn't block or
//   cascade off a later account change.
// - **No itemized materials breakdown stored** — Phase 1's presentation
//   is deliberately just linear-foot/bottom-line, not the DIY itemized
//   list; storing only the two numbers that view actually shows avoids
//   duplicating `calculateEstimate`'s real output into a second,
//   potentially-stale copy for data this feature doesn't display.
export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id, { onDelete: 'cascade' }).notNull(),
  organizationId: integer("organization_id").references(() => organizations.id).notNull(),
  createdByUserId: text("created_by_user_id").notNull(),
  customerName: text("customer_name"),
  customerEmail: text("customer_email").notNull(),
  // Scheduling MVP slice 1 (2026-09-16) — optional, unlike email: a
  // quote can still be sent and accepted with no phone on file, it just
  // means the business's post-acceptance notification email has nothing
  // to dial. Added via the usual additive-nullable-column raw-SQL escape
  // hatch (script/migrations/2026-09-16-quote-accept.ts).
  customerPhone: text("customer_phone"),
  businessName: text("business_name").notNull(),
  businessPhone: text("business_phone"),
  businessEmail: text("business_email"),
  // Phase 2 (2026-09-10) — same snapshot-at-send-time reasoning as
  // businessName/.../businessEmail above, extended to the logo added
  // in this phase: a business later replacing or removing its logo
  // shouldn't retroactively change what an already-sent quote shows.
  businessLogoData: text("business_logo_data"),
  // Phase 3 (2026-09-10) — whether teardown of an existing fence was
  // included in THIS quote's total. Opt-in per quote (see
  // POST /api/projects/:id/quotes's `includeTeardown` input) — most
  // quotes are new-build-only, so this isn't assumed. `totalCost` below
  // already has any teardown charge baked in; this flag is purely so
  // the sent-quotes rollup and the customer-facing view can say what
  // was actually included, not a separate amount to add at read time.
  includesTeardown: boolean("includes_teardown").notNull().default(false),
  totalLinearFeet: doublePrecision("total_linear_feet").notNull(),
  // Phase 3 — the business's OWN rate-based price (organizationRates ×
  // length, summed per line, plus teardown if included). Was the real
  // Lowe's/Home Depot material cost through Phase 1/2; see
  // organizationRates' own schema comment for the full reasoning on
  // why that changed. Still the field a sent quote's total lives in —
  // no rename, since "the bottom-line total" is the same concept, just
  // sourced differently now.
  totalCost: doublePrecision("total_cost").notNull(),
  tokenHash: text("token_hash").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  // Scheduling MVP slice 1 (2026-09-16) — set the moment the customer
  // clicks "Accept" on their no-login public quote page
  // (POST /api/quotes/public/:token/accept). Null means "not yet
  // accepted"; a single nullable timestamp doubles as both the
  // yes/no flag and the "when" a real acceptedAt/status pair would
  // otherwise need two columns for. Deliberately does NOT flip
  // projects.status on its own the way sending a quote does — accepting
  // only means "the customer said yes to the price," not "a date is
  // set." The business still has to actually call the customer and
  // mark the project "scheduled" themselves — see projects.status's own
  // comment on why that step can't be automatic.
  acceptedAt: timestamp("accepted_at"),
});

// === RELATIONS ===

export const usersRelations = relations(users, ({ many }) => ({
  properties: many(properties),
  organizationMemberships: many(organizationMembers),
}));

export const organizationsRelations = relations(organizations, ({ many }) => ({
  members: many(organizationMembers),
}));

export const organizationMembersRelations = relations(organizationMembers, ({ one }) => ({
  organization: one(organizations, {
    fields: [organizationMembers.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [organizationMembers.userId],
    references: [users.id],
  }),
}));

export const quotesRelations = relations(quotes, ({ one }) => ({
  project: one(projects, {
    fields: [quotes.projectId],
    references: [projects.id],
  }),
  organization: one(organizations, {
    fields: [quotes.organizationId],
    references: [organizations.id],
  }),
}));

export const organizationRatesRelations = relations(organizationRates, ({ one }) => ({
  organization: one(organizations, {
    fields: [organizationRates.organizationId],
    references: [organizations.id],
  }),
}));

export const propertiesRelations = relations(properties, ({ many, one }) => ({
  projects: many(projects),
  yardBoundary: one(yardBoundaries, {
    fields: [properties.id],
    references: [yardBoundaries.propertyId],
  }),
  user: one(users, {
    fields: [properties.userId],
    references: [users.id],
  }),
}));

export const projectsRelations = relations(projects, ({ many, one }) => ({
  fenceLines: many(fenceLines),
  property: one(properties, {
    fields: [projects.propertyId],
    references: [properties.id],
  }),
}));

export const fenceLinesRelations = relations(fenceLines, ({ one, many }) => ({
  project: one(projects, {
    fields: [fenceLines.projectId],
    references: [projects.id],
  }),
  coordinates: many(coordinates),
  gates: many(gates),
}));

export const gatesRelations = relations(gates, ({ one }) => ({
  fenceLine: one(fenceLines, {
    fields: [gates.fenceLineId],
    references: [fenceLines.id],
  }),
}));

export const yardBoundariesRelations = relations(yardBoundaries, ({ one, many }) => ({
  property: one(properties, {
    fields: [yardBoundaries.propertyId],
    references: [properties.id],
  }),
  points: many(yardBoundaryPoints),
}));

export const yardBoundaryPointsRelations = relations(yardBoundaryPoints, ({ one }) => ({
  yardBoundary: one(yardBoundaries, {
    fields: [yardBoundaryPoints.yardBoundaryId],
    references: [yardBoundaries.id],
  }),
}));

export const coordinatesRelations = relations(coordinates, ({ one }) => ({
  fenceLine: one(fenceLines, {
    fields: [coordinates.fenceLineId],
    references: [fenceLines.id],
  }),
}));

// === BASE SCHEMAS ===

export const insertPropertySchema = createInsertSchema(properties).omit({ id: true, createdAt: true });
export const insertProjectSchema = createInsertSchema(projects).omit({ id: true, createdAt: true });
export const insertFenceLineSchema = createInsertSchema(fenceLines).omit({ id: true, createdAt: true });
export const insertCoordinateSchema = createInsertSchema(coordinates).omit({ id: true });
export const insertGateSchema = createInsertSchema(gates).omit({ id: true, createdAt: true });
export const insertYardBoundarySchema = createInsertSchema(yardBoundaries).omit({ id: true, createdAt: true });
export const insertYardBoundaryPointSchema = createInsertSchema(yardBoundaryPoints).omit({ id: true });
export const insertOrganizationSchema = createInsertSchema(organizations).omit({ id: true, createdAt: true });
export const insertOrganizationMemberSchema = createInsertSchema(organizationMembers).omit({ id: true, createdAt: true });
export const insertQuoteSchema = createInsertSchema(quotes).omit({ id: true, createdAt: true, tokenHash: true });
export const insertOrganizationRateSchema = createInsertSchema(organizationRates).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type FenceLine = typeof fenceLines.$inferSelect;
export type InsertFenceLine = z.infer<typeof insertFenceLineSchema>;
export type Coordinate = typeof coordinates.$inferSelect;
export type InsertCoordinate = z.infer<typeof insertCoordinateSchema>;
export type Gate = typeof gates.$inferSelect;
export type InsertGate = z.infer<typeof insertGateSchema>;
export type Product = typeof products.$inferSelect;
export type YardBoundary = typeof yardBoundaries.$inferSelect;
export type InsertYardBoundary = z.infer<typeof insertYardBoundarySchema>;
export type YardBoundaryPoint = typeof yardBoundaryPoints.$inferSelect;
export type InsertYardBoundaryPoint = z.infer<typeof insertYardBoundaryPointSchema>;
export type Organization = typeof organizations.$inferSelect;
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;
export type OrganizationMember = typeof organizationMembers.$inferSelect;
export type InsertOrganizationMember = z.infer<typeof insertOrganizationMemberSchema>;
export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = z.infer<typeof insertQuoteSchema>;
export type OrganizationRate = typeof organizationRates.$inferSelect;
export type InsertOrganizationRate = z.infer<typeof insertOrganizationRateSchema>;

// Detailed types for frontend. ProjectWithLines is what the fence editor
// needs: the project's own fields (type/name/status) PLUS its parent
// property's fields (address, in particular — geocoding/the map need it)
// PLUS its fence lines. PropertyWithProjects is the lighter-weight shape
// for the property overview page — every project under a property, but
// without each one's full fenceLines/coordinates detail.
export type ProjectWithLines = Project & {
  property: Property;
  fenceLines: (FenceLine & { coordinates: Coordinate[]; gates: Gate[] })[];
};

export type PropertyWithProjects = Property & {
  projects: Project[];
};

export type CreatePropertyRequest = InsertProperty;
export type UpdatePropertyRequest = Partial<InsertProperty>;

export type CreateProjectRequest = InsertProject;
export type UpdateProjectRequest = Partial<InsertProject>;

export type AddFenceLineRequest = InsertFenceLine & {
  coordinates: Omit<InsertCoordinate, "fenceLineId">[];
};

export type FenceStatsResponse = {
  totalLength: number; // calculated in meters/feet
  estimatedCost: number;
  materialBreakdown: Record<string, number>;
};
