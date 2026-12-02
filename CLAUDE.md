# PostPlotter

DIY fence-planning tool: users map fence lines on a satellite view of their
property and get material estimates. Longer-term direction is a full yard
management feature set — fencing is the first vertical, not the whole product,
and a lawn-care vertical (yard boundary + area, fertilizer/pre-emergent/
herbicide product recommendations, region-and-season timing guidance) is the
planned second one — see "Lawn-care vertical — architecture groundwork
only" below for what's actually been built toward it so far (schema
only, nothing user-facing).

**Name history: "MapMyFence" → briefly "Yard Stick" → "MyYardManager" →
"Lot Planner" → "PostPlotter"** (first two renames same day, 2026-08-28;
the third 2026-09-03, alongside a full visual rebrand — see the dated
Brand-section note below for that one; the fourth 2026-09-04, one day
later, name only — see that same Brand-section note's follow-up entry).
The first rename (see the dated
note under Brand below) swapped to "Yard Stick" because a second,
non-fence vertical was coming — a yard-generic name fits a multi-vertical
product where a fence-specific one didn't. That name didn't survive
contact with actual competition research: a real brainstorming pass
(many candidates — Molehill, Furlong, the "Knots" family, Yardbird,
Yardvark, Plotypus, and others — each checked against live domains and
existing products) surfaced that short, evocative words in this space are
heavily occupied (Yardbird = an existing outdoor-furniture company,
Yardvark = a direct competing lawn-care tracking app, Plotypus = an
existing board game, Knoll = a famous furniture brand) — see the second
dated Brand-section note for the full reasoning and what got explicitly
ruled out. Landed on **"MyYardManager"** — longer and plainly
descriptive on purpose, chosen specifically because it's actually
available (domain unregistered, no competing app/company found), not for
cleverness. **"Lot Planner"** followed, chosen by the user directly (not
a research pass like the first two) alongside a genuine visual-identity
rebrand. **"PostPlotter"** is the current name, one day later — the
user's own choice again, name only this time, no accompanying visual
change (still the Blueprint theme, still the `Crosshair` mark) — see the
dated Brand-section note below. The
local directory (`/Users/johnlloyd/mapmyfence`) and the GitHub remote
(`johnslloyd/mapmyfence`) still carry the ORIGINAL name — renaming either
is a real, somewhat-disruptive infra action (breaks local shell muscle
memory; a GitHub rename leaves redirects but still changes clone URLs)
that has never been part of any of these four passes and should be its
own deliberate call, not something done incidentally while renaming
in-app strings.

## Brand: "Package" — warm light, deep green

The site's visual identity is intentional, not incidental: warm cream
background, a deep muted green primary/accent, Space Grotesk (display) +
IBM Plex Sans (body) + IBM Plex Mono (technical/measurement accents). This
supersedes an earlier dark "Precision" theme (near-black background, lime
accent) — that direction was picked first, then set aside after further
exploration pulled a muted palette from a reference product package
design. Several variations were explored on top of the package palette
(a dark combined version, organic-hills hero illustrations of varying
shapes) — all set aside; "Package-inspired (light)" — the plain version,
no organic shapes — is what actually shipped. See the design canvas
artifact from that session if it still exists for the full exploration.
All tokens (`--background`, `--primary`, etc. in `client/src/index.css`)
and the font variables are the real, live theme — not a demo. Don't
casually revert individual pieces (e.g. "just make the button green
again") without knowing this was a deliberate, reviewed choice; if it's
time for another rebrand, that's a real decision to have explicitly, the
same way this one was.

**That next rebrand decision, made explicitly (2026-08-28), part 1:
renamed "MapMyFence" → "Yard Stick," visual identity deliberately kept
unchanged.** (Superseded by "Yard Stick" → "MyYardManager" a few hours
later the same day — see the follow-up note right after this one for
why and what changed the second time. Keeping this note as-is: the
asset work it describes — the ruler icon, the favicon, the palette
decision — is still exactly what's live today, only the name string
itself moved again.) Prompted by the lawn-care vertical being planned (see the
top of this file) — a yard-generic name fits a multi-vertical product,
a fence-specific one didn't. Two options were considered for the visual
side specifically: keep the current warm-cream/deep-green "Package"
palette and just swap the name/mark, or open a full new visual-identity
exploration. User chose to keep the palette — it isn't fence-specific
to begin with (warm/earthy/green already reads as "outdoors/yard"), and
it's the deliberate, already-reviewed system described above; a fresh
visual exploration was explicitly deferred, not forgotten.

What actually changed: the nav logo (`Layout.tsx`) swapped from a
folded-map icon to a ruler icon (`lucide-react`'s `Ruler` — literally a
"yard stick," and already used elsewhere in the app for the "New Fence
Line" card header, so it wasn't a new visual element to the codebase)
in the same rounded-square/deep-green treatment. The favicon changed
the same way — `client/public/favicon.svg` (new) redraws that same
ruler icon at the exact `--primary`/`--primary-foreground` hex values
(`#1F4D31` / `#F7F2E8`, converted from the real HSL tokens, not
eyeballed) on the same rounded-square background; `client/index.html`'s
`<link rel="icon">` now points to it, and the old `favicon.png` (the
folded-map mark) was deleted rather than left as a dead, wrong-brand
asset. `client/index.html` also gained a `<title>` tag — it didn't have
one at all before this (a genuine pre-existing gap, not something this
rename introduced). Every other user-facing "MapMyFence" string was
swapped app-wide: the register/login copy, transactional email subject/
body/sender (`server/authRoutes.ts`, `server/email.ts`), the Before You
Dig disclaimer text, the Privacy Policy, and the Account page's
delete-account mailto subject. The placeholder support address also
moved from `support@mapmyfence.app` to `support@yardstick.app` — still
just a placeholder, still nothing receives mail there (see the MVP
launch-blockers note elsewhere in this file) — only the domain string
changed to stay consistent with the new name.

What deliberately did NOT change, and is still a separate decision for
later: the local directory name and the GitHub remote/repo name.
`package.json`'s `"name"` field (was already the generic leftover
`"rest-express"`, never actually branded) did get updated both times —
`"yard-stick"` then, `"my-yard-manager"` now — since package names
aren't user-facing, low-stakes either way; same for `.claude/
launch.json`'s dev server config name.

**Part 2, same day: "Yard Stick" → "MyYardManager."** "Yard Stick" was
picked fast and didn't survive a real competition check. A proper
brainstorming pass followed — many candidates tried (old land-
measurement words like Furlong/Perch/Rod, yard critters like Molehill/
Groundhog, a "Knots" family including Knothole/Knotworks, animal
blends like Plotypus, and more), each actually checked against live
domains and existing products rather than assumed available. Real
collisions turned up repeatedly: **Yardbird** is a real outdoor-
furniture company; **Yardvark** is a *direct* competing lawn-care
tracking app (same category as this app's planned lawn-care vertical,
not just an adjacent one); **Knoll** is a famous furniture brand;
**Plotypus** is an existing board game; **Knotworks** is contested by
several small crafts businesses plus the large "Knot Worldwide" wedding
brand. Landed on **MyYardManager** — deliberately long and plainly
descriptive rather than clever, chosen because it actually checked out
clean (domain unregistered, no competing app/company found), after
"clever and short" kept turning out to be exactly the territory
everyone else wants too. Known, accepted tradeoff: "yard manager" as a
phrase already means something in B2B software — warehouse/trucking
"Yard Management Systems" are an established enterprise category — so
there's real SEO noise to fight, not a name collision, just a
crowded-search-term cost that was weighed and accepted rather than
missed.

Visual identity: unchanged again, still the same call as part 1 — same
palette, same favicon treatment (rounded-square, deep-green badge,
cream icon). Every user-facing "Yard Stick" string from part 1 got the
same treatment "MapMyFence" did: swapped to "MyYardManager" across
`index.html`'s `<title>`, the nav logo text, transactional email
subject/body/sender, the Before You Dig disclaimer, the Privacy
Policy, and the Account page's delete-account mailto subject — and the
placeholder support address moved again, `support@yardstick.app` →
`support@myyardmanager.app`, still nothing receiving mail there (see
MVP launch-blockers).

**Icon swapped again, same day: `Ruler` → `LandPlot`.** User asked to
see a handful of clean, simple mark candidates in the actual badge
treatment (rendered a real comparison — six lucide icons in the exact
rounded-square/deep-green/cream styling — rather than describing them
in the abstract) and picked `LandPlot` (a flag-on-a-divided-plot glyph
— literally "land plot," reads as parcel/triangulation rather than a
generic tool), noting they may revisit other options later. Both
`Layout.tsx`'s nav badge and `favicon.svg` updated to the same
`LandPlot` path (`lucide-react`'s exact glyph, not hand-approximated).
Homepage H1 also tightened same day, per direct wording feedback: "Plan
your yard projects like a pro, one at a time." — comma instead of an
em dash, and "one at a time" deliberately doesn't restate "project(s)"
a third time.

`client/src/index.css`'s old `.dark` class block was deleted — it was
dead code (`next-themes` is a dependency but was never wired to a
`ThemeProvider`, so `.dark` was never actually applied). The `:root`
tokens ARE the dark theme now; there's no separate light/dark mode.

Also fixed while touching this: `tailwind.config.ts`'s `fontFamily` never
had a `display` entry, even though `font-display` has been used on
headings across the app since early in the project. Every `font-display`
class was silently falling back to `font-sans` the entire time — not a
new mistake, just finally caught and fixed alongside the rest of the
token work.

**Lightened, and a real latent-token bug fixed (2026-08-27).** The
palette read "muddied," so `background`/`secondary`/`muted`/`accent`/
`border` were all nudged lighter and less saturated in `index.css`, and
a new `--panel`/`--panel-foreground` pair (significantly lighter than
`--card`) was added specifically for the editor's right-hand panel
(`EditorSidebar`, `EditFenceLineCard`, `NewFenceLineCard`,
`NewProjectInstructions`, and `MapEditorComponent`'s own drawing-controls
card — every state of that panel, not just one). While in there, found
and fixed the SAME shape of bug as the `font-display` miss above, but
worse — two layers of it:

1. `tailwind.config.ts`'s `card`/`popover`/`secondary`/`muted`/`accent`/
   `primary`/`destructive` color groups each reference a `-border`
   sub-token (`--card-border`, `--primary-border`, ...) that was never
   defined in `index.css` at all. `border-card-border` resolving to
   `hsl(var(--card-border) / <alpha>)` with an empty variable is invalid
   CSS, so the browser drops it and falls back to the spec default of
   `currentColor` — confirmed live via computed styles: every `Card`
   without an explicit border override (e.g. the "Editing Line" panel)
   was rendering a harsh near-black border (matching its own text
   color), and every `bg-primary` button had a pale cream rim (matching
   its own text color) instead of a clean edge.
2. Even after adding those tokens, `primary`/`secondary`/`muted`/
   `accent`/`destructive` (unlike `card`/`popover`) referenced their
   border token as a bare `var(--x-border)` with no `hsl()` wrapper —
   so a proper `H S% L%` triplet still didn't parse there either. Fixed
   by wrapping all of them in `hsl(var(--x-border) / <alpha-value>)`
   consistently, matching how `card`/`popover` already did it.

Surface roles (`card`/`popover`/`secondary`/`muted`/`accent`) now get a
soft neutral `-border` matching `--border`; fill roles (`primary`/
`destructive`) get their own color so the border seam disappears into
the fill. `sidebar-primary`/`sidebar-accent` have the identical
bare-`var()` bug and were deliberately left alone — see "Known dead
files," `client/src/components/ui/sidebar.tsx` is unused.

**Toasts: success is green, errors are red, both from the real theme
tokens.** Previously every toast — success or error — rendered with the
same `default` variant (`bg-background`, the warm tan/cream surface
color), because no `success` variant existed at all; only `default` and
`destructive` did. Every `onSuccess`/success-titled `toast()` call
across `use-projects.ts`, `Editor.tsx`, and `Register.tsx` now passes
`variant: "success"`. `toast.tsx`'s `toastVariants` gained a `success`
entry styled `bg-primary text-primary-foreground border-primary` — the
site's own deep muted green, not a generic bright green — mirroring how
`destructive` already reused `--destructive`. While in there, also
fixed `ToastClose`'s `group-[.destructive]:` styling, which used
hardcoded Tailwind `red-300`/`red-50`/`red-400`/`red-600` utilities
instead of the theme's own `--destructive`/`--destructive-foreground`
tokens — inconsistent with the rest of this app's token-driven styling
(same shape of issue as the `-border` bug above, just not a hard
failure this time, just off-palette hardcoded color). Added matching
`group-[.success]:` treatment to both `ToastClose` and `ToastAction` for
parity. Verified live: triggered a real success toast (project created)
and a real error toast (geocoding an invalid address) side by side —
green and red respectively, both clearly legible and visibly part of
the same warm/muted palette rather than a bolted-on alert-library look.

**Success toasts silently went navy, not green, for the entire
"Blueprint" era — fixed (2026-09-14).** Direct feedback: "success and
other positive toast notifications should be green." First checked
whether the real bug was a missing `variant: "success"` somewhere —
audited every `toast()` call site app-wide and found exactly one
(`AddPropertyDialog.tsx`'s "Creating property" toast) that was
positively-toned but fell back to the plain `default` variant; fixed
with `variant: "success"`. But live-verifying that fix surfaced the
actual, much bigger root cause: the write-up directly above this one
styled `success` as `bg-primary text-primary-foreground border-primary`
— correct at the time, since `--primary` WAS the site's deep muted
green under the old "Package" theme. The "Blueprint" rebrand
(2026-09-03, see below) repointed `--primary` to ink navy and nothing
ever updated this toast to match — so every genuinely-tagged
`variant: "success"` toast in the app (project created, quote sent,
password changed, ...) had been rendering navy blue, not green, for
the past eleven days, confirmed live via computed style
(`backgroundColor: rgb(22, 41, 75)` on a real triggered toast, not
`rgb(27, 121, 60)`).

Fixed with a real green token, not a reuse of another role's color:
`--success`/`--success-foreground`/`--success-border`
(`client/src/index.css`), converted from hex the same disciplined way
every other color in this palette was, wired into `tailwind.config.ts`
mirroring the existing `destructive` color-group pattern, and
`toast.tsx`'s `success` variant (plus its `ToastClose`/`ToastAction`
`group-[.success]:` hover/focus rules, which had the identical
`-primary`-based staleness) repointed to the new tokens. Verified live:
a real triggered success toast now computes to `rgb(27, 121, 60)` — a
genuine green — not `rgb(22, 41, 75)`.

## Rebrand: "Package" → "Blueprint," MyYardManager → Lot Planner (2026-09-03)

**A genuine third theme, and a fourth product name — the first time
either has changed since the app settled on "Package" and
"MyYardManager."** Explored as five distinct visual directions first
(Blueprint, Fieldwork, Ledger, Signal, Parcel — technical/precision,
confident-outdoors, ultra-minimal, bold-editorial, and colorful-
product-led respectively), each built as a full nav+hero+card mockup
on real app copy in a design-canvas artifact (see that artifact if it
still exists), before the user picked **Blueprint** to actually ship.
Unlike the two prior name changes (each a real competition-research
pass — see "Name history" above), "Lot Planner" was simply the user's
own choice going in; this pass was about the LOOK, not the name
search.

**Blueprint's concept**: a technical, precision-drafting feel —
pale blue-gray "paper" background, a single dominant ink-navy brand
color, safety-orange reserved as a genuine but MINORITY accent,
Archivo/Public Sans/JetBrains Mono in place of Space Grotesk/IBM Plex
Sans/IBM Plex Mono, and sharper, more technical corners than the old
theme's rounder scale.

**The one real design decision this took, not just a recolor**: does
orange become the new `--primary` (matching its starring role in the
mockup's CTA button), or does navy stay `--primary`? `--primary` alone
drives 100+ call sites app-wide (`text-primary`/`bg-primary`/
`border-primary`/focus rings/badges — checked via a real grep count
before deciding, not guessed) — making it orange would have meant
either an all-orange app (loud, not what the mockup's actual balance
showed — navy-dominant with orange as a rare highlight) or manually
re-auditing 100+ individual call sites to split "should stay navy" from
"should go orange," which isn't a recolor anymore, it's a rewrite.
Resolved by keeping `--primary` = ink navy (mirrors the exact role deep
green played in the old theme, so nearly every existing call site is
already correct with zero component changes) and mapping orange onto
`--accent`/`--accent-foreground` instead — a token this app ALREADY
uses exactly where Blueprint wants a highlighted callout (the map
editor's run-length pill and gate label, `bg-accent/95 text-primary
border border-primary`; every homepage "eyebrow"/`STEP_0N` mono label,
retargeted from `text-primary` to `text-accent-foreground` specifically
for this pass in `Dashboard.tsx` and `Properties.tsx`) — so real orange
presence shows up automatically in the right places without touching
most component code at all.

**Tokens** (`client/src/index.css`): full HSL palette swap, converted
from exact hex via a hex->HSL script, not eyeballed — same discipline
"Package" was built with. `tailwind.config.ts`'s `borderRadius` scale
(hardcoded rem values, confirmed NOT wired to `--radius` — a
pre-existing gap this pass found but didn't fix, since fixing it wasn't
necessary to ship the new radii) went from 9px/6px/3px to 4px/3px/2px.

**One deliberate, scoped decorative flourish**: a `.grid-paper`
background texture (thin repeating grid lines from `--border`) on the
guest homepage's hero section only (`Dashboard.tsx`) — not app-wide.
Considered and rejected for the working screens (editor, admin,
property list) — texture behind data-dense UI is noise, not polish;
the homepage is the one page that's actually a marketing surface. The
existing hero illustration (`HeroIllustration`, the dashed-line
property diagram) needed zero code changes — it was already fully
token-driven (`hsl(var(--primary))`/`hsl(var(--accent))`), so it just
picked up the new navy/orange palette for free.

**Logo mark: `LandPlot` → `Crosshair`** (`lucide-react`), in the same
rounded-square/`bg-primary`/`text-primary-foreground` badge treatment
already established — swapped in `Layout.tsx`'s nav, `AuthLayout.tsx`'s
auth-page header, and `Properties.tsx`'s first-property-onboarding icon
(all three previously used `LandPlot`), plus `favicon.svg`, redrawn
using Crosshair's exact lucide path data at the new navy/cream hex
values — same "confirmed exact glyph, not hand-approximated" discipline
the favicon was built with originally.

**Full name sweep, same scope as the two prior renames**: `index.html`
(`<title>`), `Layout.tsx`/`AuthLayout.tsx` (nav wordmark),
`BeforeYouDig.tsx`, `AddPropertyDialog.tsx`, `Account.tsx`,
`Privacy.tsx`, `server/authRoutes.ts` (password-reset email subject/
body), `server/email.ts` (from-address display name) — every
`MyYardManager` string swapped to `Lot Planner`. Support address moved
`support@myyardmanager.app` → `support@lotplanner.app`, same placeholder
caveat as always (nothing receives mail there yet — see MVP launch
blockers). `package.json`'s `"name"` (`my-yard-manager` →
`lot-planner`) and `.claude/launch.json`'s dev-server config name
(`my-yard-manager-dev` → `lot-planner-dev`) updated too, same low-stakes
reasoning as the prior renames. Local directory and GitHub remote name
deliberately untouched — see "Name history" above.

**Found and fixed while touching `index.html`, not part of the ask**:
its Google Fonts `<link>` was loading ~25 entirely unused font families
(Architects Daughter, DM Sans, Geist, Inter, Montserrat, Playfair
Display, Poppins, Roboto, and more) — dead weight left over from
whatever template originally generated this app, on top of and
inconsistent with `index.css`'s own separate `@import` for the fonts
actually used. Trimmed to the same 3 families the theme actually needs;
`index.html`'s production build output dropped from 2.50 kB to 1.52 kB
from this alone.

Verified live across both authenticated and guest surfaces, not just
the homepage: the guest landing hero (grid-paper texture, orange
eyebrow label, the illustration's dimension badges reading correctly in
orange), the properties grid and Dossier page (satellite-image cards,
plan thumbnails), the map editor (gate label and run-length badges in
orange, confirming the `--accent` retarget reached a real data-dense
working screen), Account, and Login/Register — zero console errors in
a fresh tab, `npm run check` and `npm run build` both clean, 375px
mobile checked on both the homepage and an authenticated page with zero
horizontal overflow.

**Name changed again the next day: "Lot Planner" → "PostPlotter"
(2026-09-04).** Same full sweep, visual identity (Blueprint theme, the
`Crosshair` mark) untouched — this was purely the name string moving
again, not another look-and-feel pass. Every `Lot Planner` occurrence
found via grep before editing (confirmed against the sweep list this
section's own prior entry documents, so nothing got missed): `index.html`
`<title>`, `Layout.tsx`/`AuthLayout.tsx` nav wordmark,
`AddPropertyDialog.tsx`, `Account.tsx`, `Privacy.tsx`,
`BeforeYouDig.tsx`, `server/authRoutes.ts` (reset-email subject/body),
`server/email.ts` (from-address display name), `package.json`'s
`"name"` (`lot-planner` → `postplotter`), `.claude/launch.json`'s dev
server config name (`lot-planner-dev` → `postplotter-dev`). The one
`Lot Planner` string deliberately left alone: `index.css`'s own Brand
comment documenting the PRIOR rename event itself — that's real history,
not current-state copy, same as every other historical note in this
file.

**Support email changed at the same time**: the placeholder
`support@lotplanner.app` (never a real inbox, across every rename)
swapped for the user's own real address,
`john.steven.lloyd.jr@gmail.com`, "for now" — a genuinely monitored
inbox in place of a domain nobody receives mail at, not a permanent
choice. Two call sites: `Account.tsx`'s `SUPPORT_EMAIL` constant
(delete-account mailto) and `Privacy.tsx`'s separate hardcoded literal
(never actually shared the constant — a pre-existing minor duplication,
not fixed here, just both values updated in step). Update the MVP
launch-blockers note (memory) once a real dedicated inbox exists.

**Support address moved to `john@postplotter.com` (2026-09-20)** — a
real Hostinger mailbox on the app's own domain, replacing the personal
Gmail above in both places (`Account.tsx`'s `SUPPORT_EMAIL`,
`Privacy.tsx`). Independent of Resend, which only sends the app's
transactional email (`EMAIL_FROM`, set in the VPS `.env`) — but both
share the domain's DNS, so root SPF must stay a single `v=spf1` record
covering every sender, and adding a `_dmarc` record is worthwhile.

**Homepage H1 narrowed to what's actually built, same day**: "Plan your
yard projects like a pro, one at a time." read as already covering the
lawn-care vertical, which doesn't exist yet — direct feedback that this
overclaimed readiness the way the "Homepage copy updated to match"
lawn-care section elsewhere in this file already commits to avoiding.
Changed to "Plan your fence like a pro, one line at a time." — same
rhythm/length as the wording it replaces (a deliberately tightened
phrase from an earlier pass), just narrowed from "yard projects"/
"project" to "fence"/"line," this app's own term for what a user
actually draws. The subhead directly below it already does the
"fencing today, lawn care coming" framing correctly and was left
untouched — a targeted fix, not a rewrite of the whole hero.

Verified live: fresh dev-server tab confirms zero occurrences of "Lot
Planner" anywhere in the rendered DOM and the new support email present
on both Account and Privacy; `npm run check` clean; the new H1 renders
at the same size/wrap behavior as before.

## Property / Project restructure (2026-08-28)

**"Project" used to mean two different things at once, and that finally
got fixed.** It was both "the physical yard" (an address, never changes)
and "a unit of work on that yard" (has a status, a lifecycle) — fine
while fencing was the only vertical, but the lawn-care vertical made the
conflict concrete: does adding lawn care mean a NEW top-level project on
the same address (duplicating the map/address work), or does the fence
concept need to grow a type field? Neither was right. The actual fix,
worked out with the user in conversation before any code changed:

- **`properties`** (renamed from the old top-level `projects` table) is
  now just an address — `name`, `address`, `description`, `userId`,
  `createdAt`. No type, no status. One user can have many properties
  (multiple yards) — this already worked before the rename and needed
  no new capability, just the right name.
- **`projects`** (new table) is a typed, named, statused unit of work
  *under* a property — `propertyId`, `type` (`"fence" | "lawn_care"`),
  `name`, `status` (`planning | quoting | in-progress | completed` —
  this field moved here from the old top-level table; it always
  described work-in-progress, never the property itself, so this was a
  real correctness fix, not just a rename). A property can hold
  multiple projects — a second fence plan (phased build: front yard
  this year, backyard next), or eventually a lawn-care plan alongside
  a fence one on the same yard.
- **`fenceLines.projectId`** now points at the new `projects` table
  (was the old top-level `projects`, i.e. what's now `properties`).
- **`yardBoundaries`** moved from `projectId` to `propertyId` — the
  physical yard boundary doesn't change between (say) a Spring and a
  Fall lawn-care project on the same yard, so it's measured once per
  property and reused, not duplicated per project.

**UX decision, made explicit before building**: does "New Project"
force a fence-vs-lawn-care choice up front? No — that would fragment
one physical yard into disconnected records the moment someone wants
both, directly undercutting the "One map. Every yard project." homepage
positioning (a property has ONE map; the type choice belongs on the
project you add under it, not on the property itself). Concretely:
- **"Add a Property"** (`AddPropertyDialog.tsx`, was
  `CreateProjectDialog.tsx`) stays exactly as low-friction as project
  creation was before this restructure — name + address only, and the
  server auto-creates that property's first project (`type: "fence"`,
  named from the address the same way fence lines already were) in the
  *same request*, landing the user straight in the fence editor. Zero
  added friction for the only vertical that's actually live.
- **`PropertyOverview.tsx`** (new page, `/properties/:id`) is where
  "+ Add Project" and its type picker actually live — Fence enabled,
  Lawn Care visibly present but disabled with a "Coming soon" badge
  (matching the homepage's own available-now/coming-soon language).
  This is genuinely optional, additive — most properties will show
  exactly one project for a while, since every existing property got
  exactly one auto-created fence project in the migration.

**Migration**: a real rename-and-restructure, not the free additive-
column kind documented earlier in this file. Hand-written raw SQL
against `pool` inside one transaction (rollback on any failure) —
NOT `drizzle-kit push` (would hit the documented `session`-table
interactive prompt anyway). Backed up first (67 properties-to-be, 56
fence lines, 319 coordinates, 0 yard_boundaries rows — written to
`.backups/`, gitignored, not committed) as cheap insurance given this
touches real user data (confirmed: the 22 accounts in the DB at
migration time were the user and friends testing, not the public, per
explicit user confirmation — "let's do it now and risk the data
challenges" is what greenlit skipping a more elaborate zero-downtime
migration approach). Verified post-migration with an integrity query:
zero orphan fence_lines, zero orphan projects, zero properties without
a project, spot-checked sample rows including real names ("Mimi's
fence") — all correct. See "Database migrations" below for why a new
*table* (not just a new column) still qualifies for the raw-SQL escape
hatch.

**Everywhere this touched** (for the next person's sanity, since this
was a genuinely wide change): `shared/schema.ts` (both tables +
relations + insert schemas + `ProjectWithLines` now nests `property`,
new `PropertyWithProjects` type), `shared/routes.ts` (new
`api.properties.*`, restructured `api.projects.*`), `server/storage.ts`
and `server/routes.ts` (full rewrite — ownership on `getProject` now
runs through the parent property, since a project has no `userId` of
its own), `server/events.ts` (`propertyId` field added, new
`property_created` event type), `client/src/hooks/use-projects.ts`
(`useProperties`/`useProperty`/`useCreateProperty`/etc. alongside the
narrower `useProject`/`useCreateProject`/etc.), `AddPropertyDialog.tsx`
+ `EditPropertyDialog.tsx` (renamed from the `*Project*` versions),
`Properties.tsx` (renamed from `Projects.tsx`), `PropertyOverview.tsx`
(new), `Editor.tsx` (every `project.address`/`.name`/`.description`
read that meant the property became `project.property.*`; the "Project
Details" tab became "Property Details" and shows property fields, with
a small "This Project" line for the project's own name/status),
`ShoppingList.tsx` / `BeforeYouDig.tsx` (same `project.property.address`
fix), `SignUpToSaveModal.tsx` / `Register.tsx` / `server/authRoutes.ts`
(the guest-claim-on-signup flow now threads a `propertyId` — where
ownership actually lives — AND a `returnTo` path, since claiming the
property alone doesn't say which project's editor to resume into for
the pending-fence-line-save effect), `Dashboard.tsx` / `Layout.tsx` /
`App.tsx` (nav/redirect/routing renamed to match). Also deleted while
in there: `Editor.tsx.bak`, a stray uncommitted-to-history backup file
that TypeScript never compiled (dead, not previously documented) —
found only because a restructure this size meant grepping for every
"project" reference in the client, which surfaced it.

Verified live end-to-end after the code changes (not just the DB
migration): guest creates a property → draws a fence line → signs up →
property claimed AND the pending line saved onto the correct project →
Property Details tab shows property fields correctly → Properties list
shows a project-count badge instead of a single status once a property
has more than one project → Property Overview's "+ Add Project" →
Fence creates a genuine second, independent project on the same
property, landing in its own empty editor → logged back in fresh and
confirmed the same state persisted.

## Lawn-care vertical — architecture groundwork only

Second product vertical, planned per the top of this file — fertilizer/
pre-emergent/herbicide/pesticide planning by yard size and season,
alongside the existing fence vertical on the same property. **Nothing
user-facing exists yet.** What was deliberately laid down now, while
touching schema for the rename anyway, because it's additive and
essentially free:

- `shared/schema.ts`: `yardBoundaries` (one per property — `.unique()`
  on `propertyId`, since a property has one yard the same way it has
  one address — holding a computed `areaSqFt`) and `yardBoundaryPoints`
  (ordered lat/lng points, same shape as the existing `fenceLines` /
  `coordinates` pair). Deliberately a **separate table pair from
  `fenceLines`**, not a reused one — a yard boundary is a closed
  polygon with an area, fence lines are open polylines with a length;
  forcing them into one shape would've been the wrong abstraction.
  Created directly via the `pool` connection (`CREATE TABLE IF NOT
  EXISTS`), not `drizzle-kit push` — seed "Database migrations" below:
  this extends that escape hatch's reasoning from additive *columns* to
  a brand new, non-destructive, non-renaming *table*. A new table can
  never collide with `db:push`'s `session`-table rename ambiguity (that
  ambiguity is specifically about whether an existing table's column
  signature might match a rename candidate — a table that didn't exist
  a moment ago has no such candidate), so the same "simple, additive,
  unambiguous" justification applies even more cleanly here than it did
  for a single nullable column.
- `products.type` gained four placeholder values (`fertilizer`,
  `pre_emergent`, `herbicide`, `pesticide`) — zero migration cost since
  `type` is Drizzle's TypeScript-only `enum` option, not a native
  Postgres constraint (same fact that made adding `"fasteners"`
  free, originally).

**What this does NOT include, on purpose**: no yard-boundary drawing UI
(`MapEditorComponent.tsx` only draws open polylines today — a closed-
polygon mode is real, separate frontend work), no geodesic area
calculation (would need a real library — `@turf/area` was the
candidate discussed, not `distanceTo()`-chain math, which only measures
open-path length the way it's used for fence lines today), no lawn-care
product seed data, and — the genuinely hard part — no timing/scheduling
recommendation logic at all. That last piece needs real, sourced
research (state extension-service lawn calendars, not a plausible-
sounding hardcoded calendar) before any code, the same discipline that
governed the Mississippi-only parcel data and the Before You Dig
content — explicitly flagged as the highest-risk, do-this-last part of
this vertical when it's actually greenlit.

**Homepage copy updated to match (2026-08-28), same honesty discipline
as the rest of this section.** The guest landing page (`Dashboard.tsx`'s
`UnauthenticatedDashboard`) used to read as a fence-only tool throughout
— hero, value props, and the three-step walkthrough all said "fence
line" specifically. Rewritten to position the product as a general
yard-project platform without overclaiming what's actually built: the
hero and value props are now vertical-agnostic, and a new "One map.
Every yard project." section explicitly labels **Fencing** "Available
now" and **Lawn care** "Coming soon" as two real, distinctly-badged
cards, with a plain-text line below (deliberately lighter visual
weight than the cards — not real cards, no badges) for "sprinkler
systems, landscaping layouts, and more." The three-step "how it works"
walkthrough still describes fencing specifically (that's the only
vertical that's actually true today) — kept as-is but now under a
`FENCING · HOW IT WORKS` eyebrow tag so it reads as "here's the fencing
flow" rather than implying it's the only flow that will ever exist.
Never claims lawn care is usable today — same posture as the
Before You Dig page: describe real status, don't get ahead of what's
built.

## Project history — read before assuming anything

This repo was built across several different tools/environments before
settling on Claude Code (Replit Agent → direct root SSH edits on the
production VPS → local Mac development). Each transition left artifacts
behind that look like real config but are dead or actively misleading. Two
concrete consequences, both still true as of writing:

- There are **two auth implementations** in this repo. Only one is real —
  see "Auth" below. Do not "complete" the other one; delete it instead.
- There were **two deployment configs** (Replit and a VPS) — resolved. The
  `.replit` file and the Replit-only dev dependencies it needed have been
  removed; the VPS is the only deployment path now. See "Deployment" below.

When you hit something that looks unfinished or duplicated, assume it's a
leftover from a prior tool, not a deliberate abstraction. Check before
building on top of it.

## Stack

- **Client**: React 18 + Vite, Wouter for routing, TanStack Query for data
  fetching, Tailwind + shadcn/radix components, react-leaflet for the map.
- **Server**: Express (single process serves API + client), TypeScript via
  `tsx` in dev, esbuild-bundled for production (`script/build.ts`).
- **DB**: Postgres, hosted on Supabase, accessed via `drizzle-orm` (schema in
  `shared/schema.ts`, migrations via `drizzle-kit`).
- **API contract**: `shared/routes.ts` defines every endpoint's path, method,
  and Zod response schema, imported by both client and server. This is the
  intended pattern for *every* route — see "API convention" below.

## Auth (real vs. dead)

**Real**: `passport` + `passport-local` + `express-session`
(`server/auth.ts`, `server/authRoutes.ts`). Passwords are hashed with
`Scrypt` imported from the `lucia` package — that's the only thing `lucia`
is used for.

~~Dead: the `lucia` session/token model implied by a `sessions` table~~ —
**removed**. The unused `@lucia-auth/adapter-drizzle` and `memorystore`
packages were uninstalled too. `lucia` itself is still a dependency, kept
only for its `Scrypt` hasher used in `server/auth.ts` / `server/authRoutes.ts`
— don't build session/token logic against it.

**Session store: resolved.** `express-session` now uses `connect-pg-simple`
(`server/index.ts`), backed by a `session` table auto-created via
`createTableIfMissing: true` on the existing `pool`. Verified by registering
a user, restarting the dev server, and confirming `GET /api/user` still
resolved with the same cookie — sessions now survive a restart/redeploy.

**Resolved (2026-09-04/09).** `cookie.secure` now follows `NODE_ENV` (see
the "Security settings" section below for the full writeup) and
`SESSION_SECRET` is set as a real env var on the VPS — both were genuine
hard launch blockers, confirmed done rather than assumed: TLS was
verified live on the actual domain first (a real cert, not Traefik's
self-signed default), then the code changed, then a live login/DB round
trip was checked after deploy.

**Password reset: added.** There was no way to recover a locked-out
account at all before this — `server/email.ts`, `/api/forgot-password`
and `/api/reset-password` (`server/authRoutes.ts`), `ForgotPassword.tsx`
and `ResetPassword.tsx`. Reset tokens are stored as a SHA-256 hash
(`users.resetTokenHash` / `resetTokenExpiresAt`, added via the direct-
`ALTER TABLE` escape hatch documented under Database migrations) — never
the raw token, same reasoning as hashing the password itself. `/api/
forgot-password` always returns the same generic message regardless of
whether the email is registered, unlike `/api/register`'s "Email already
registered" (an accepted, lower-stakes tradeoff there) — this endpoint
is unauthenticated and specifically about account existence, so it gets
the stricter treatment. `toSafeUser` (`server/auth.ts`) now also strips
`resetTokenHash`/`resetTokenExpiresAt`, not just `hashedPassword`, before
a user record reaches the client — needed updating the moment those
columns were added or they'd have leaked into `/api/user`'s response.

`server/email.ts` calls Resend's plain HTTP API directly (a `fetch` call,
not their SDK — matches how this app already calls Nominatim/Esri/ArcGIS
directly rather than pulling in a client library per external service).
**No `RESEND_API_KEY` is set anywhere yet** — without one, `sendEmail`
logs the email's full content to the server console instead of sending
it, which keeps the whole reset flow testable end-to-end (verified live:
registered a user, requested a reset, read the link out of the console
log, reset the password, logged in with it) but means **email doesn't
actually reach anyone yet**. A real `RESEND_API_KEY` (or swapping in
whatever provider is actually chosen) needs to be set before this goes
in front of real users, or password reset silently does nothing for them
beyond a reassuring on-screen message.

**Account page: added.** `client/src/pages/Account.tsx` at `/account` —
unlike `Editor.tsx`, this enforces its own auth redirect-to-`/login`
directly in the component rather than relying on `ProtectedRoute` (which
is a no-op passthrough, see `ProtectedRoute.tsx`), since there's no
guest-meaningful version of an account page the way there deliberately
is for the editor. Two pieces: change password (`/api/account/change-
password`, requires the current password, verified via the same `Scrypt`
used for login), and delete-account — **deliberately not automated**.
`projects.userId` has no `ON DELETE` behavior defined, so a real
self-serve instant delete would need to decide what happens to a user's
existing projects/fence lines first; for a beta-sized user base, a
working "email us and we'll take care of it" (`mailto:support@
mapmyfence.app`, prefilled subject) is the honest, safe scope — a real
automated flow can follow once that's actually been thought through.
**The support address is a placeholder** — nothing currently receives
mail at `support@mapmyfence.app`; swap it for a real monitored inbox
(here and in `Privacy.tsx`) before relying on it.

**Rate limiting: added.** Every auth-sensitive route had zero rate
limiting before this — unlimited scripted account creation, unlimited
login/password-reset guessing. `express-rate-limit`, two tiers in
`authRoutes.ts`: `authLimiter` (20/15min — register, login, change-
password) and the tighter `passwordResetLimiter` (5/hour — forgot/reset-
password, since that route is also an email-bombing vector against a
real inbox, not just a credential-guessing target). Verified live: 22
rapid login attempts against the same IP correctly started returning 429
partway through.

**Session cookie `sameSite`: added.** Wasn't set at all before (`server/
index.ts`) — now `sameSite: "lax"`, a real, free CSRF-hardening step that
still allows normal top-level navigation (clicking a link to the app
from email). Verified live via a raw `curl -i` login request that the
`Set-Cookie` header actually carries `SameSite=Lax`.

**Found and fixed in passing**: `/api/register`'s Zod schema had
`projectId: z.string().optional()` — `.optional()` alone accepts
`undefined` but rejects `null`, and `Register.tsx` reads `projectId` from
`URLSearchParams.get()`, which returns `null` (not `undefined`) when
absent. Every *direct* signup — the homepage's own "Sign up" link, not
arriving via a guest project's save-prompt redirect — was failing
validation outright with "Expected string, received null." Pre-existing,
unrelated to this pass, caught live while testing the new forgot-
password work. Fixed with `.nullable().optional()`.

**Show/hide password toggle: added (2026-08-30).** Every password field
in the app (`LoginModal.tsx`, `Login.tsx`, `Register.tsx`,
`ResetPassword.tsx`'s two fields, `Account.tsx`'s change-password form's
three fields — 8 total) was a plain `<Input type="password">` with no
way to check what you'd typed. `client/src/components/ui/password-
input.tsx` is a single shared `PasswordInput` component (wraps the
existing `Input`, toggles `type` between `password`/`text`, an eye/
eye-off icon button positioned inside the field) — all 8 usages swapped
to it rather than wiring the same toggle by hand in each place.
`className` on `PasswordInput` deliberately lands on the outer wrapper
`<div>`, not the inner `<input>` — caught live: `LoginModal.tsx` passes
`className="col-span-3"` for its grid layout, and an earlier version of
this component forwarded `className` straight to the inner input,
which silently broke that grid span (the wrapper div, the actual grid
item, never got the class). Fixed, then verified via
`getBoundingClientRect()` that the password field's wrapper is
pixel-identical in width/alignment to the email field above it. Each
instance's show/hide state is fully independent — verified live on
Account's three-password form that toggling "New password" doesn't
affect "Current password" or "Confirm new password".

## Security settings — do not loosen these to silence an error

This codebase has a history of security controls being widened to make a
symptom disappear, rather than fixing the underlying config issue. Don't
repeat that pattern:

- **CSP: resolved.** `server/index.ts` defines a `CONTENT_SECURITY_POLICY`
  constant scoped to the actual external origins the app uses (Esri tiles,
  unpkg, Nominatim, Google Fonts, the dashboard hero image) — used by both
  the header and the prod-only meta-tag-stripping override, and mirrored in
  `client/index.html`'s meta tag so dev and prod match. `unsafe-inline` /
  `unsafe-eval` remain in script-src (Vite dev needs eval; no nonce infra
  exists) — tightening further needs a real nonce-based rework, not a
  drop-in edit. If you add a new external origin (a new font, a new API),
  add it to the constant rather than widening to `*`.
- **Session cookie `secure`: resolved (2026-09-04).** Was hardcoded
  `false`; now `secure: process.env.NODE_ENV === "production"`
  (`server/index.ts`) — `true` in production, still `false` in local dev
  (a browser never sends a `secure` cookie over plain `http://localhost`,
  so a hardcoded `true` would have silently broken every local login
  test). Flipped only after confirming live that TLS is genuinely up
  (a real Let's Encrypt cert, not Traefik's self-signed default) on the
  domain testers actually use — flipping it before that would have meant
  the browser silently refusing to send the cookie at all.
- **Supabase Row-Level Security: enabled on every table (2026-09-09),
  not previously on at all.** Real, live gap: Supabase auto-provisions a
  PostgREST-based REST API on top of every table
  (`https://<project>.supabase.co/rest/v1/<table>`), gated by a public
  `anon` API key, completely separate from and parallel to this app's
  own Express API — live by default whether you use it or not. This app
  never uses Supabase's client library or that key anywhere (confirmed
  via grep before touching anything), but with RLS off, anyone holding
  that key could read/write every table directly through that URL —
  including `users` (hashed passwords, reset token hashes) — bypassing
  this app's own auth entirely. Surfaced by Supabase's own dashboard
  security scanner, not found proactively.

  Fixed by running `alter table public.<name> enable row level security`
  against every public table, with **zero policies added** — the
  standard fix for an app that doesn't use Supabase's Data API/PostgREST
  layer at all. Confirmed safe before touching anything, not assumed:
  `server/db.ts`'s connection authenticates as the `postgres` role,
  which has `rolbypassrls: true` AND owns every table outright (checked
  directly via `pg_roles`/`pg_class`) — RLS with no policies denies
  every *other* role (the `anon`/`authenticated` roles PostgREST uses)
  while this app's own connection is completely unaffected either way.
  Verified live after enabling it on all 11 tables: the homepage and a
  real DB-backed request (touching `users`) both still worked exactly
  as before.

  **Not automatic for a new table.** RLS status isn't part of
  `shared/schema.ts` or anything Drizzle manages — a future migration
  that adds a table starts with RLS off by default, same gap as this
  one, unless `enable row level security` is included explicitly. Worth
  checking any time a genuinely new table is added, the same way the
  `session`-table migration prompt is a recurring thing to remember (see
  Database migrations below).
- **`anon`/`authenticated` table grants: revoked on every table
  (2026-09-09), same session as the RLS fix above.** A second, related
  gap Supabase's advisor flagged separately (as
  "table is visible in the GraphQL schema" — pg_graphql lists a table
  in its schema based on table-level GRANTs, independent of RLS, so a
  table can still be schema-*discoverable* even with RLS fully denying
  actual rows): every one of the 11 public tables had Supabase's
  project-default grant of FULL privileges (`SELECT, INSERT, UPDATE,
  DELETE, TRUNCATE, REFERENCES, TRIGGER`) to both `anon` AND
  `authenticated`, not just `SELECT` — 11 tables × 2 roles is exactly
  where "22 warnings" in the dashboard came from. This is Supabase's own
  default project bootstrap (a Supabase-native app is expected to run
  as `anon`/`authenticated` via its client library and rely on RLS
  policies as the actual gate) — not a mistake introduced by this
  codebase, just a default that doesn't fit an app that never uses
  those roles at all.

  Fixed with `revoke all privileges on public.<name> from anon,
  authenticated` on all 11 tables (not just revoking `SELECT` — those
  write privileges were equally real, RLS-with-no-policies already
  blocked them in practice but removing the grant outright is
  correct defense-in-depth, not just quieting the warning). Verified
  live afterward: a real login attempt against `postplotter.com`
  returned the normal app-level `400 Incorrect password` (not a 500),
  proving the `users` table read still worked correctly through the
  app's own `postgres`-role connection.

  **Also fixed at the source, not just per-table**: Supabase's project
  had a standing `ALTER DEFAULT PRIVILEGES` rule (checked directly via
  `pg_default_acl`) that auto-grants `anon`/`authenticated` full
  privileges on any NEW table the `postgres` role ever creates in
  `public` — meaning this exact gap would have silently reappeared on
  every future migration otherwise. Ran `alter default privileges for
  role postgres in schema public revoke all on tables from anon,
  authenticated` once, so a new table created via this app's normal
  raw-SQL migration escape hatch (see Database migrations below) starts
  with zero `anon`/`authenticated` privilege instead of the platform's
  broad default. RLS itself is still NOT covered by that default fix
  (Postgres has no "default RLS status" concept) — a new table still
  needs `enable row level security` explicitly, per the note just
  above.
- If a security-related change is the only way you can find to fix a bug,
  stop and say so explicitly rather than making the change — there's almost
  always a root cause underneath.

## API convention

New endpoints should follow the existing pattern, not the shortcut taken by
`/api/projects/:id/estimates`:

1. Define path/method/response Zod schema in `shared/routes.ts`.
2. Server route in `server/routes.ts` returns data matching that schema.
3. Client fetches via a hook in `client/src/hooks/use-projects.ts`
   (`fetch(...) → api.x.responses[200].parse(await res.json())`), not an
   inline `fetch` in a component.

**Estimates: fixed.** `server/estimates.ts` now queries the `products` table
(cheapest per material type) instead of a hardcoded price list, and
`client/src/hooks/use-projects.ts` has a `useEstimates()` hook following the
normal parse-against-contract convention. `products` needs seeding — see
Commands.

**Cross-retailer pricing: real, one full option per store — not a mix.**
`calculateEstimate` (`server/estimates.ts`) returns one COMPLETE,
independently-priced option per store (that store's own cheapest
post/rail/picket/concrete), not a single list cherry-picking the
cheapest item across stores — a homeowner shops at one store, not half
a fence from each. A store is only included if it prices every required
type; response shape is `{ options: [{ store, materials, totalCost },
...] }`, sorted cheapest-total-first by the server.
`client/src/pages/Editor.tsx`'s `MaterialEstimates` shows a picker (only
rendered when there's more than one option) with the cheapest store
badged "Best price," defaulting to it. Verified live (most recently
after the seed-data re-verification below): a test line came back with
two real, different totals — Lowe's $1813.85 (marked best) and Home
Depot $2043.85 — and switching the picker correctly swapped in that
store's own complete material list and links, not a blend. Which store
wins changes as the underlying prices get re-verified — don't treat
either total as a fixed expectation.

`products.store` has real Lowe's *and* Home Depot rows for all five
required wood-fence types — see "Seed data" below for how confident to
be in that data specifically.

**Fasteners: added.** The BOM was missing hardware entirely — no way to
build a real fence with just post/concrete/rail/picket. `products.type`
now includes `"fasteners"` (a box of ~300-350 exterior wood screws;
`server/estimates.ts` estimates 1 box per 3 8-ft sections, the same
rule-of-thumb spirit as "one bag of concrete per post"). Tools
(post-hole digger, etc.) were deliberately NOT added here — homeowners
rent or already own them, they're not a per-fence purchase; that belongs
in a future execution/build checklist, not the cost estimate.

**Pine vs. cedar pricing: wired up, fully species-consistent, per fence
line.** Previously the fence line `material` field (Wood: Pine / Wood:
Cedar / Vinyl / Iron) was completely decorative. Fixed in two passes:
first just the picket (species-tagging only `type: "picket"`, since
that's the visible/face material and post/rail were assumed
pressure-treated regardless — matching common real-world practice), then
widened to full consistency after explicit user direction: "Wood: Cedar"
now means cedar posts and cedar rails too, not just cedar pickets.
`products.material` (`"pine" | "cedar"`) is now meaningful for `post`,
`rail`, AND `picket`; only `concrete`/`fasteners`/`gate` stay untagged —
no species variant genuinely exists for hardware/consumables.
`calculateEstimate` (`server/estimates.ts`) takes the project's fence
lines directly (not a single summed length) and buckets them by
species (and height — see below), pricing each combination's
post/rail/picket separately, so a project can mix pine and cedar lines
and get a correct combined total, and editing a line's material
actually changes every wood line item's price, not just the picket's.

Species-agnostic legacy/unrecognized material values (`Cedar`, `wood`,
free text) and Vinyl/Iron all fall back to cedar pricing — the same
generic-wood-fence simplification this app already made project-wide,
just applied per line now instead of uniformly. This is NOT a claim
that a vinyl line "is cedar" — Vinyl/Iron remain disabled in the
material picker (`EditFenceLineCard.tsx`, "pricing coming soon") because
they need a genuinely different bill-of-materials (pre-fab panels, not
individual pickets/rails), deliberately out of scope for now — 3 real
fence lines already have `material: "vinyl"` from before this was
caught, left alone, not mine to migrate unsupervised. Material values in
the DB are still inconsistent free text (`wood_cedar` vs `Cedar` vs
`wood`, no enum constraint) — a data-quality issue, not fixed, though
narrower now that only the pine/not-pine distinction actually matters
for pricing.

**A third material option: pine post/rail, cedar picket (2026-09-03).**
Direct request, prompted by the user asking how the post-spacing formula
worked and then wanting a real mixed option — cheaper structural lumber,
nicer-looking cedar face. Real structural change, not just a new
dropdown entry: post/picket had shared ONE `species` value per fence
line since the original species-consistency work (species-consistent
meant "post AND rail AND picket," on purpose, at the time) — supporting
a genuine post/rail-vs-picket split meant `calculateEstimate`
(`server/estimates.ts`) needed two independent species per line, not
one.

- `speciesFor` split into `postRailSpeciesFor` (unchanged logic — still
  "contains /pine/i, else cedar") and `picketSpeciesFor` (same fallback,
  but checks the new material value as an exact literal FIRST, so it
  doesn't fall into the plain-pine branch below it).
- Grouping key widened from `(species, height)` to `(postRailSpecies,
  picketSpecies, height)` — a project mixing plain-pine and
  pine-with-cedar-picket lines at the same height now correctly forms
  TWO groups, not one, since their pickets differ even though their
  posts don't.
- Rail sourcing stayed keyed on post/rail species only (a picket-species
  change never changes which rail gets bought); post and picket lookups
  were split into their OWN independently-keyed maps (by their own
  species+height, not the full group key) so two groups sharing a post
  species — or sharing a picket species — reuse one product lookup
  instead of repeating it.
- New picker entry: `EditFenceLineCard.tsx`'s Material `<Select>` gained
  `"wood_pine_cedar_picket"` → "Wood: Pine (Cedar Pickets)", a third
  real value alongside the existing `wood_pine`/`wood_cedar`. Needed
  **zero new seed data** — the combination just recombines the pine
  post/rail products and the cedar picket product that already exist
  for the two pure options.
- New `MATERIAL_LABELS` map (`client/src/lib/estimates.ts`, alongside
  `STORE_LABELS`/`MATERIAL_TYPE_LABELS`) gives all three real material
  values a readable label ("Pine (Cedar Pickets)", not the raw
  `wood_pine_cedar_picket` string) — used in `Editor.tsx`'s fence-line
  list badge, which was rendering `line.material` completely raw before
  this (a pre-existing, harmless-until-now gap: "wood_pine"/"wood_cedar"
  read passably raw, the new three-word value wouldn't have).

Verified live end-to-end on a real fence line (506 ft, 1 gate): pure
cedar priced at $12,726.37 (posts/rail/picket all cedar); switching to
the new mixed option repriced to $6,453.27 with posts and rails
correctly switching to the SAME pine SKUs the pure-pine option uses,
while the picket line item stayed the exact same cedar product/price as
the pure-cedar option ($3,665.92 for 1024 pickets, unchanged) — proving
the two species are genuinely independent, not one silently overriding
the other. Switched back to pure cedar and pure pine afterward and
confirmed both still price at their original, unchanged totals —
no regression to the two existing options.

**Pine post/rail + cedar picket is now the DEFAULT for a brand-new
line**, not plain cedar — direct follow-up request, same day. Was
`'wood_cedar'` hardcoded in exactly two places in `Editor.tsx`'s
`handleSaveLine` — the guest (localStorage `pendingFenceLine`) path and
the authenticated direct-save path, the only two places a newly-drawn
line's initial material gets set (confirmed via grep before changing
anything; `shared/schema.ts`'s `fenceLines.material` column has no
DB-level default of its own). Both now default to
`'wood_pine_cedar_picket'`; still fully user-changeable right after via
`EditFenceLineCard`'s Material picker, same as any other line. Verified
live on both paths: drew a real line as an authenticated user and
confirmed the saved row's `material` and the sidebar's "Pine (Cedar
Pickets)" badge; separately drew a line as a guest and confirmed the
`pendingFenceLine_*` `localStorage` entry (read before completing
signup, so no server round-trip to check instead) carries the same new
default.

**Fence line edits were silently corrupting length/cost estimates: fixed.**
`Editor.tsx`'s `handleUpdateLine` used to recompute a line's length with a
flat `sqrt(dLat^2 + dLng^2) * 111320` approximation on every save — wrong
everywhere except the equator, since a degree of longitude is shorter than
a degree of latitude by `cos(latitude)`. At this project's usual test
latitude (~39N) that inflated east-west lines by ~29%, and it fired on
*any* edit (e.g. just switching material), even with no point moved. Now
uses Leaflet's `LatLng.distanceTo()`, matching what `MapEditorComponent`
already used for the initial draw. Also: `useCreateFenceLine`,
`useUpdateFenceLine`, and `useDeleteFenceLine` (`use-projects.ts`) now all
invalidate the estimates query, not just the project query — previously
the estimate panel just showed stale numbers after any line change until
a manual refresh.

**Estimate query could briefly show stale data right after an edit: fixed.**
Reported as "the price changes but the link still points to the old
material" — the underlying data and calc were actually correct (verified:
switching a line's material always produced the right product/price in
the API response), but `MaterialEstimates` (the component that owns the
`useEstimates` query) is UNMOUNTED while the right panel shows the
drawing/editing card instead of the sidebar. `invalidateQueries`'s
default `refetchType: 'active'` only force-refetches queries with a
current observer — an invalidate that fires while `MaterialEstimates`
is unmounted just marks the query stale and waits for its NEXT mount to
lazily refetch, so the panel could remount showing the previous
(stale, cached) material's product for a moment before the background
refetch resolved. `useCreateFenceLine`/`useUpdateFenceLine`/
`useDeleteFenceLine` (`use-projects.ts`) now pass `refetchType: 'all'`
on the estimates invalidation, forcing the refetch immediately while
still unmounted so the cache is already fresh by the time the panel
remounts. Verified live checking the link with zero artificial wait
after save (previously my own testing missed this because I was
waiting ~1s between actions, long enough to mask it).

**Height (6ft vs 8ft): wired up.** Was a real gap — switching a line's
height used to produce byte-identical materials and cost, because every
picket was a 6-ft SKU and posts/rail quantities never looked at height.
Fixed alongside the full species-consistency work above, since sourcing
was the same exercise either way:
- `products.forHeight` (`6 | 8`) is now meaningful for `post` and
  `picket` — an 8-ft-tall fence needs a longer post to bury (this app
  uses the same "+2ft over nominal fence height" convention already
  implicit in the original 6ft-fence/8ft-post data: a 6ft fence uses an
  8-ft post, so an 8ft fence uses a 10-ft post) and a genuinely
  different, often thicker-profile 8-ft picket, not just a taller 6-ft
  one. `rail` is NOT height-tagged — the horizontal 2x4x8 board is the
  same length regardless of fence height; only the quantity per section
  changes (`RAILS_PER_SECTION` in `server/estimates.ts`: 3 for 6ft, 4
  for 8ft — a standard construction rule of thumb for privacy fences
  over 6ft, not independently verified against a retailer spec the way
  prices are).
- `calculateEstimate` now groups lines by **(species, height)** pairs,
  not species alone, and looks up a matching post+picket for every
  group a store must be able to price before that store is offered as
  an option at all.
- **Real, honest finding from sourcing this, not a data gap on this
  app's part**: Lowe's does not stock a 10-ft cedar 4x4 post at all
  (checked twice, two different search phrasings — only 6ft/8ft cedar
  4x4 lengths exist there); Home Depot does. Verified live: a cedar+8ft
  line correctly shows only ONE store option (Home Depot) with no
  store-picker UI at all, rather than a broken or incomplete Lowe's
  entry — the existing "only offer a store if it can fulfill
  everything" rule handles this correctly with no special-casing
  needed.
- Verified live end-to-end: pine 6ft→8ft on the same line jumped the
  Lowe's total from $1643.08 to $2361.36 (taller post $230.56→$380.16,
  8ft picket $732.48→unchanged-count-but-different-product, rail
  quantity 63→84 from the 3→4 rails-per-section rule) — matches the
  real-world expectation that an 8ft fence costs meaningfully more, not
  just a little.

**Seed data: all 21 product rows verified live, not guessed — but this
needs periodic re-checking.** `script/seed.ts` went through three rounds:
first a hardcoded price list, then Lowe's-only real products (one entry,
picket, had a placeholder `sku`/URL of literally `"1000"` and resolved to
a light switch), then Home Depot added for cross-retailer pricing but
seeded from web-search snippets because both retailers were blocking this
app's web-fetch and browser tools (403/"Access Denied") at the time —
same bot protection Shelby County TN's GIS uses against this app.

On a later pass, both sites let the browser tool through, so every
existing entry was re-checked by actually loading its product page — and
that surfaced three MORE broken links that had never been caught: Lowe's
"post" resolved to a light switch, "gate" to an area rug, "concrete" to a
cabinet hardware knob, and Home Depot's "concrete" URL 404'd outright.
The picket/rail entries from the earlier patch were themselves the right
product, just discontinued/out of stock. All nine rows are now the
result of an actual page load confirming name, live price, and in-stock
status (checked from a Memphis, TN store context, this project's usual
test region).

This does NOT mean the data stays correct indefinitely — it means
today's snapshot is real, not that retailers won't change/discontinue
these same SKUs again. Bot-blocking on both sites has been inconsistent
across sessions (sometimes 403, sometimes not) — if a future check gets
blocked again, don't silently fall back to guessing without saying so;
that's exactly the gap that let three of these five Lowe's links break
without anyone noticing.

**Default fence line name: fixed.** A newly-drawn line used to default to
`Line ${n}` (a plain counter — "Line 1", "Line 2", ...), which carried no
real information and looked like a placeholder that was never filled in.
`Editor.tsx` now has a `defaultLineName(address)` helper —
`` `New Fence at ${address}` `` when the project has an address, else
`"New Fence Line"` — used at both places a line's default name is set: the
authenticated direct-save path (`handleSaveLine`) and the guest→signup
pending-line-save effect. This was a client-only change: `shared/routes.ts`
already accepted an optional `name` on fence line update, and
`server/storage.ts`'s `updateFenceLine` already passed any field through
generically, so no contract or server change was needed.

Users can also now rename a line: `EditFenceLineCard.tsx` has a new Name
`<Input>` above the Material/Height controls, wired to `editingLine.name`.
`handleUpdateLine`'s save payload trims the value and falls back to
`defaultLineName(project.address)` if cleared to empty, so a line can never
end up with a blank name. Verified live: created a project with a
geocodable address, drew a line as a guest, signed up (exercising the
pending-line-save path), confirmed the sidebar showed "New Fence at 200 E
Capitol St, Jackson, MS 39201", opened the edit panel, renamed it to
"Backyard North Fence", saved, and confirmed the rename persisted after a
full page reload (not just local state).

**Failed-geocode dead end: fixed.** Follow-up to the finding above. A
project whose address fails to geocode (nonexistent/malformed address)
used to leave the Leaflet map in a state where clicks didn't register at
all — not even via directly dispatching the map's own registered click
handler, so it wasn't a browser-automation artifact. Root cause:
`Editor.tsx` hardcodes `initialCenter={undefined}` on every render — there
was never a real value to pass (geocoding happens client-side in
`MapEditorComponent`, not at project-creation time) — and that flowed
straight into `MapContainer`'s `center` prop. When the automatic
`initialAddress` geocode (fired from a `useEffect` on mount) failed,
nothing ever called `map.setView(...)`, so Leaflet never received a valid
initial view and its own click handling never actually finished
initializing. `MapEditorComponent.tsx` now has a `DEFAULT_CENTER`/
`DEFAULT_ZOOM` fallback (continental-US centroid, zoom 4) used whenever
`initialCenter` is absent, so the map is always interactive regardless of
whether geocoding ever succeeds; a later successful geocode still
recenters it via the existing `setView` call.

Separately, the only feedback on a failed geocode was a toast that
disappears in a few seconds, leaving no obvious next step — especially
before a fence line exists, when the address search box only lives inside
the (not-yet-visible) "New Fence Line" card. `MapEditorComponent` now
tracks a `geocodeIssue` state and renders a persistent, dismissible
banner (distinct top-center position so it doesn't collide with either
the "New Fence Line" card or `Editor.tsx`'s own floating "Create your
first fence line" instructions, both anchored top-right) naming the
address that failed, plain-language guidance, and its own
auto-focused retry search box — usable immediately, with no dependency on
first finding/clicking into drawing mode. Suppressed while the "New Fence
Line" card is showing, since that card already has its own address search
box and a second one would just be redundant. Verified live: created a
project with an unresolvable address, confirmed the map loaded fully
interactive (real satellite imagery, no longer blank/stuck) with the
banner shown alongside the toast and the INSTRUCTIONS card, dismissed the
banner, entered drawing mode, and placed two points on the map that
correctly computed a real distance — all of which was simply impossible
before this fix.

**A second, distinct geocoding failure mode: partially mitigated, not
solved.** Reported as "I typed a bad address and it still took me to an
unclickable weird random zoom-in," after the fix above had already
shipped — and reproducing it showed why: Nominatim doesn't just fail on
garbage input, it often *fuzzy-matches* it to a real, unrelated place
worldwide and returns a normal success. `1234 Fake St` resolved to a
residential block in Xi'an, China; `asdf` resolved to a village in
Germany. Since the app treats this as a successful geocode, neither the
toast nor the `geocodeIssue` banner above ever fires — the map just
silently zooms to z20 on a random wrong location with zero indication
anything went wrong. (The map itself was confirmed still clickable there
— points landed correctly — so "unclickable" was almost certainly this
disorienting teleport, not a real interactivity bug.)

Tried filtering on Nominatim's own confidence signals first — not
reliable enough to use: a real, correct address in this project's usual
test region (Jackson, MS) scored a *lower* `importance` than the bogus
China match, and `class`/`type`/`place_rank` weren't consistent between
runs either (same garbage query matched a `highway/track` in one request
and a `shop` with full address-level `place_rank` in another). Nominatim
gives no trustworthy per-result confidence score to filter bad matches
on.

What shipped instead: `handleSearch`'s fetch now passes
`countrycodes=us` — this product is entirely US-scoped already (Lowe's/
Home Depot pricing, Mississippi-only parcel lookups), so there's no
legitimate reason to ever geocode outside the US. Verified live: the
same `1234 Fake St` query that previously teleported to China now lands
in Massachusetts instead — still the wrong location, but no longer a
different continent. This is a real, meaningful narrowing of the failure
mode, **not a fix** — a US-scoped fuzzy match to the wrong place is still
possible and confirmed to still happen. A real fix needs the geocode
result surfaced to the user for confirmation before the map commits to
it (e.g. "We found: {display_name} — is this right?"), which is a bigger
UX change and was deliberately not built without asking first.

**The real fix flagged above finally landed (2026-09-14)** — reported
directly: entering "12141 N Shady Tree Ln" (no city/state) landed on a
property in Idaho instead of the intended Tennessee one. Investigated
before building anything: this ISN'T actually a "multiple candidates,
pick one" case — confirmed live against Nominatim's real API that this
exact query returns exactly ONE result (Idaho, matched at the ROAD
level, not even the specific house number — a real Tennessee street
with that name and house-number range genuinely exists in OSM's data,
per a separate query, but the bare state-less query never found it).
A results-count check alone can't catch a single, confident-looking,
wrong answer — the fix needed to also judge whether the INPUT itself
earned enough trust for that answer.

`handleSearch` now requests `limit=5` (was `1`), de-duplicated by
`display_name` (Nominatim can return more than one raw entry for the
same real place). New `looksSpecificEnoughToTrust(input)` — a real
ZIP code or a real US state name/abbreviation present in the typed
address — gates whether a single result auto-navigates at all. Only
when the API returns exactly one match AND the input looks specific
enough does the map jump there automatically, same as before; every
other case (genuinely multiple real candidates, OR a single result
for a bare, state-less query) now holds off entirely and shows a new
top-center picker card — the same UI serving two different framings:
"Which one did you mean?" (multiple real places) or "Is this the
right address?" (one place, but the search didn't earn enough trust
to commit to it silently) — each candidate's own button label is its
full `display_name`, which is exactly what actually disambiguates
Idaho from Tennessee. The card also carries its own retry search box
(same reasoning as `geocodeIssue`'s), so dismissing it without picking
never strands the user on an interactive-but-un-navigated map.

**A real bug in the fix itself, caught live before shipping — not
after**: the first version's ZIP-detection regex (`\b\d{5}\b`) matched
"12141" — the HOUSE NUMBER at the very start of the address — as if it
were a trailing ZIP code, marking the exact address this was built for
as "specific enough" and silently reproducing the original bug. Found
by adding temporary debug logging and confirming `handleSearch` really
was being called with the right results, then noticing the
confirmation card still never showed. Fixed by end-anchoring the ZIP
regex (`\d{5}(-\d{4})?\s*$`) — a real ZIP is the last token in a
normal US address, a house number is the first; this distinguishes
them without needing to actually parse the string into structured
fields.

Verified live end-to-end: the exact reported address now stays at the
default zoomed-out view and shows "Is this the right address?" naming
the real Idaho match by its full `display_name` (obviously wrong once
named); searching "Shady Tree Lane, Tennessee" (no house number, which
Nominatim DOES have data for) correctly shows "Which one did you
mean?" with both real Tennessee streets (Nashville and Arlington)
listed, and clicking one navigates there and closes the card; a real,
well-specified address ("200 E Capitol St, Jackson, MS 39201") still
auto-navigates with zero added friction, confirming the common case is
unaffected. `npm run check` and `npm run build` both clean; test
accounts/properties deleted afterward.

## Mobile menu trigger: moved off the zoom controls, given a real icon (2026-09-14)

Direct feedback: at mobile widths, `Editor.tsx`'s own floating "open
the project sidebar" button sat at `top-4 left-4` — the exact corner
Leaflet renders its default zoom `+`/`-` controls in, so the two
collided (the same shape of bug already fixed once for
`QuotePlanView.tsx`'s "View only" badge, and again for this same
page's Before You Dig banner). Moved to `top-4 right-4`, a corner
nothing else claims on mobile (the desktop-only floating/docked right
panel is `hidden md:block`).

**Also swapped its icon**, per the same feedback: it used a plain
`Menu` (hamburger) icon — identical to `Layout.tsx`'s own, completely
unrelated mobile nav toggle in the header (that one opens the account
nav; this one opens this project's fence-line sidebar) — genuinely
confusing to have the same glyph mean two different things one scroll
apart. Swapped for `PanelLeftOpen`, which actually depicts the real
interaction (a panel opening from the left) and matches this button's
own `SheetContent side="left"`.

Verified live on a real 375px mobile viewport: the trigger now sits
clear of the zoom controls, opens the correct sidebar content, and
renders the new icon — re-confirmed on a genuinely fresh tab after a
same-tab check briefly showed stale `ReferenceError`s from this file's
own documented HMR-replay gotcha, not a real regression. `npm run
check` and `npm run build` both clean.

**A real, more serious bug this trigger's own Sheet was hiding, found
the same day creating a fresh property on mobile (2026-09-14).**
Reported as three symptoms together — "the green banner doesn't go
away," "there's no start-project box," and "a second banner covers
the navigation" — that turned out to share one root cause plus one
separate, real duplicate-toast bug:

1. **The mobile Sheet's `SheetContent` hardcoded `<EditorSidebar />`
   regardless of `uiState`.** `RightPanel()` (see "Editor panel
   layout" above) already switches on `uiState` to show the right
   content — `NewProjectInstructions` for a brand-new project
   (`INSTRUCTIONS`), `NewFenceLineCard` while drawing, `EditorSidebar`
   for the line list, `EditFenceLineCard` while editing one — but on
   mobile the Sheet ignored all of that and always showed the line-list
   view. For a genuinely NEW property (zero lines, `uiState ===
   "INSTRUCTIONS"`), that meant the "Create a Fence Line" button —
   the only affordance that starts drawing at all — straight up did
   not exist anywhere reachable on mobile; not hidden behind an extra
   tap, actually absent. The same hardcoding meant `EDITING` was
   equally unreachable — no way to rename a line, change material/
   height, add a gate, or click "Save Changes" from the sheet, only
   the drag/delete-point/square-corner affordances baked directly into
   the map itself. This had nothing to do with the mobile trigger fix
   directly above — it's a pre-existing gap in how the Sheet was
   wired, just found while testing the mobile flow end-to-end same
   day. Fixed by swapping `<EditorSidebar />` for `<RightPanel />`
   inside `SheetContent`, so mobile shows whatever state the editor is
   actually in, exactly like desktop's floating/docked panel already
   does — zero new components. Padding is now conditional
   (`uiState === "SIDEBAR" ? "p-0" : "p-4 overflow-y-auto"`) since
   `EditorSidebar` manages its own internal padding but the other
   states' plain `Card`s need the Sheet to supply it.
2. **A genuine duplicate toast, not just a long-lived one.**
   `AddPropertyDialog.tsx`'s `onSubmit` fired its own
   `toast({ title: 'Creating property', description: 'Starting
   property creation', ... })` immediately, then `useCreateProperty`'s
   `onSuccess` fired a SECOND, real `"Property created successfully"`
   toast a moment later — the only two-toasts-for-one-action call site
   in the entire app (checked via a full grep of every `toast()` call
   before touching anything). Harmless-looking on desktop, where
   `ToastViewport` stacks toasts bottom-right — but below the `sm:`
   breakpoint it's `fixed top-0 w-full`, so two toasts there are two
   full-width green banners stacked at the very top of the screen,
   above the header, for as long as both remain visible — reads
   exactly like "the banner won't go away" plus "a second banner
   covers the navigation," which is literally what was happening.
   Removed the premature toast entirely — it announced a request
   STARTING, the only such toast anywhere in this app (every other
   success toast fires exactly once, from a mutation's own
   `onSuccess`) — and a property create resolves in well under a
   second locally, so it added a false sense of a multi-step process
   for nothing a user needed to know.

Verified live end-to-end on a real 375px mobile viewport: a fresh
account's very first "Add a Property" now lands on a real, reachable
"Create your first fence line" card inside the sheet (confirmed via
the sheet's own rendered text, not assumed); tapping "Create a Fence
Line" correctly enters drawing mode and the sheet auto-closes onto the
map's own drawing card, same as before; created a real fence line via
a direct API call, entered edit mode, and confirmed the sheet now
shows the full Name/Material/Height/Gates/Save Changes form — Cancel
correctly returns to the line-list view in place; confirmed via a
tick-by-tick DOM poll that exactly one toast now fires per property
creation. `npm run check` and `npm run build` both clean; the test
account and its properties were deleted afterward.

## Gates on wooden fences — single/double, placed not drawn (2026-08-29)

Real gap identified during a pre-VPS-push strategy review: the BOM had
no concept of a gate at all — `products.type` included a `"gate"` value
and `script/seed.ts` had one row for it (a standalone black powder-
coated steel "no-dig" gate), but `server/estimates.ts`'s
`calculateEstimate` never referenced `"gate"` anywhere. It was orphaned
seed data, not a working feature, and the one product it named was the
wrong fit for a wood privacy fence's BOM anyway (breaks the species-
consistency work above).

**Explicit user direction on scope**: "I don't trust them to draw one" —
start with a simple, deterministic single/double gate placement, mark it
clearly on the map, then solve materials. Confirmed via
[[gate-placement-ux]] (or see this section if that memory doesn't
exist): click directly on the already-drawn line to place it (not a
sidebar-only picker, not freehand drawing) — the gate marker snaps to
whichever segment was clicked.

**Data model**: a new `gates` table (`shared/schema.ts`), one row per
gate — `fenceLineId`, `type` (`single`/`double`), `segmentIndex`, and
`position` (0..1 fraction along that segment). Deliberately stores a
segment-relative position, not a raw lat/lng: `MapEditorComponent`
already lets a fence line's points be dragged during an edit, and
re-deriving the gate's marker position by interpolating between
`coordinates[segmentIndex]` and `coordinates[segmentIndex+1]` at render
time means the gate stays correctly placed on the line even after a
point moves — the same "derive, don't duplicate" spirit as recomputing
length from coordinates instead of trusting a stored value. Added via
the established raw-SQL-via-`pool` migration escape hatch (a brand new,
non-destructive table, same class as `yardBoundaries`) —
`script/migrations/2026-08-29-gates.ts`. `products` also gained one new
nullable column the same way: `gateComponent` (`hardware_kit` |
`cane_bolt` — see Materials below).

**Placement UX**: `EditFenceLineCard`'s new Gates section has "+ Single
Gate" / "+ Double Gate" buttons. Clicking one puts the currently-edited
line into a placing mode — `MapEditorComponent` highlights that line's
segments (thicker, amber, dashed) and swaps their click handler from
line-selection to a segment-click handler that projects the click point
onto the clicked segment (flat-lat/lng closest-point projection, clamped
0..1 — fine for snapping a marker, unlike the real distance calculations
elsewhere in this app which correctly use `LatLng.distanceTo()`) and
immediately POSTs the new gate. A placed gate renders as a distinct
amber circle marker with a permanent "Single Gate"/"Double Gate" label,
on both the line being edited and any other saved line. Existing gates
list in the sidebar with a delete button. Scope deliberately limited to
saved, authenticated fence lines being edited — a gate can't be placed
on an in-progress guest draw or the not-yet-saved `pendingFenceLine`;
gate mutations use the same `isAuthenticated`-gated routes as fence line
mutations, so this needed no new auth model.

**Materials — the actual "how do gates affect the estimate" answer**:
`calculateEstimate` (`server/estimates.ts`) deliberately does NOT shrink
the picket/rail/post linear-footage math for a gate's width — that math
sums each line's total length with no concept of a gap partway through,
and teaching it that correctly (post-spacing near a gate opening isn't
just "subtract the width") is real, error-prone work for a feature
explicitly asked to start simple. The safe direction to be wrong in is
over-counting, not under-counting: treating the gate's span as if it
were solid fence means the picket/rail total already includes enough
lumber to build a matching gate panel, so the only thing actually
missing — and the only thing added — is the hardware to hang it.

No single-SKU "double gate kit" was found to exist at either retailer
(checked live, several search phrasings) — modeled as what a double
gate really is: two independently-hinged leaves (2x a single-gate
hardware kit) plus one cane bolt to anchor the inactive leaf into the
ground, both real, separately verified Lowe's products rather than one
fabricated SKU:
- **National Hardware 8-in Black Gate Hardware Kit** (hinges + latch),
  Item #674922 / Model N343-467, $29.98 — one per gate leaf (1 for
  single, 2 for double).
- **National Hardware 18-in Black Gate Cane Bolt**, Item #4103316 /
  Model N166-019, $19.48 — one per double gate.

Both verified live (Memphis, TN store context, this project's usual
test region) the same way every other seed row has been. **Home Depot
gate hardware is not seeded** — HD's search blocked this session's
browser tool on every attempt (the same inconsistent bot-protection
documented under Seed data below; Lowe's let the tool through every
time this session). This is handled correctly, not silently: the
existing "only offer a store if it can price everything a project
needs" rule means a project with a gate simply won't offer Home Depot
as an option until HD gate data is sourced — same mechanism that
already excludes Lowe's for cedar+8ft-post projects. A real gap to
close, not a data quality risk in the meantime.

Verified live end-to-end: placed a single gate on one segment and a
double gate on another of the same line, watched the sidebar estimate
jump by exactly $109.42 (3 hardware kits + 1 cane bolt) with Home Depot
correctly dropping out as a store option, confirmed the Shopping List
groups both under a "GATES" section with working Lowe's product links
(`gate` was already in `MATERIAL_TYPE_LABELS`/`MATERIAL_TYPE_ORDER` in
`client/src/lib/estimates.ts` — anticipated but never populated until
now), deleted the double gate and confirmed the estimate dropped back
to exactly one hardware kit with the cane bolt gone.

**The "+ Single Gate"/"+ Double Gate" buttons now say how wide each
one actually is (2026-09-14).** Direct feedback — nothing on the
buttons themselves said what "single" vs. "double" meant size-wise
before you placed one; `GATE_WIDTH_FEET` (the real 4ft/8ft opening
widths the map marker is ALREADY sized to, see `GateMarker` above) had
never been surfaced anywhere in the UI, only used internally for the
rendered span. Buttons now read "+ Single Gate (4 ft)" / "+ Double
Gate (8 ft)"; the list of already-placed gates in the sidebar gained
the same suffix ("Single Gate — 4 ft"). While in there, pulled
`GATE_LABEL` (which `EditFenceLineCard.tsx` and `MapEditorComponent.tsx`
had each separately defined, byte-for-byte identical) and
`GATE_WIDTH_FEET` into a new shared `client/src/lib/gates.ts`, so both
files read the same real numbers instead of two copies that could
silently drift apart. Verified live: a real gate placement flow still
worked end-to-end (placed a single gate, confirmed it listed correctly
with its width); `npm run check` and `npm run build` both clean.

## First-fence-line onboarding clarity (2026-09-10)

Direct feedback: clicking "Create a Fence Line" didn't clearly communicate
what to do next — the map itself gave no signal that a click there now
meant something different than panning. Three fixes, all in
`MapEditorComponent.tsx` / `index.css`:

1. **Crosshair cursor while placing a point** (drawing a new line,
   extending one, or placing a gate). Real gotcha hit while building
   this: `MapContainer`'s `className` prop only applies once, at the
   initial imperative `L.map(...)` construction — react-leaflet doesn't
   re-render it on later prop changes (confirmed live: setting it
   conditionally via `cn()` silently never took effect after mount, same
   category of "imperatively-owned DOM node" gotcha as the ResizeObserver
   effect elsewhere in this file needing `map.getContainer()` directly
   rather than relying on React's normal prop diffing). Fixed the same
   way: a `useEffect` toggling the class directly via
   `mapRef.current.getContainer().classList.toggle(...)`. The CSS itself
   needs `!important` (`.leaflet-container.cursor-crosshair-map` in
   `index.css`) since Leaflet sets its own cursor directly on
   `.leaflet-container`/`.leaflet-interactive`.
2. **Progressive status-pill text**, not a static message regardless of
   progress — it used to say "Click on map to place fence posts" the
   whole time, whether 0 or 3 points were placed. Now: "place your first
   fence post" → (1 point) "add your next post" → (2+) "add another
   post, or click your first post again to finish" — the last matching
   `NewFenceLineCard`'s own existing "click the first point again to
   finish" promise, not a new behavior.
3. **A one-time pulse around the map's edge** the moment a new line's
   drawing session starts (`.fence-draw-hint` keyframes, 2s, fades to
   nothing on its own) — connects "I clicked the button" to "now look at
   the map" more directly than text in a corner card, since that's the
   one thing none of the existing guidance actually pointed at. Scoped to
   starting a brand-new line specifically, not extending one or placing a
   gate (more advanced, already-familiar actions by then). Respects
   `prefers-reduced-motion`.

Verified live end-to-end: registered a fresh test account, created a
property, opened its auto-created empty fence project, and confirmed all
three — cursor genuinely reads `crosshair` (checked via computed style,
not just the class being present), the pill text updates correctly at
0/1/2+ points, and the pulse element appears immediately then is gone
~2s later — with zero regression to actually drawing and saving a real
line (a real two-point line placed via simulated clicks came back with a
correct computed length).

## "Square this corner" — fixing up an off-angle vertex after drawing (2026-09-10)

Real, common problem: getting an exact 90° corner by eye while clicking on a
satellite image is genuinely hard, and this app had zero help for it — a
corner is whatever angle you happened to click. Several approaches were
discussed (live snap-while-drawing with a mouse-tracked preview; silent
post-click correction; an explicit toggle "square mode" reusing the gate-
placement pattern) — landed on the simplest, safest one to start: an
explicit, after-the-fact fix-up tool in the existing edit mode, not a
change to the live drawing flow at all.

**Same hover-affordance pattern as the existing delete-point ×**
(`MapEditorComponent.tsx`) — a small blue "∟" badge, hover-only, desktop-
only by design (same reasoning as delete: hover has no touch equivalent).
Only appears on INTERIOR vertices (index > 0 and < last), since squaring
needs two adjacent segments to form a corner at all — an endpoint only
has one. Anchored up-and-LEFT of the point (mirrored from delete's
up-and-right) so the two never overlap on the same hovered point.

**Real design decision: which point moves.** Clicking "square this
corner" at vertex V moves ONLY the point AFTER V — it swings around V
until the outgoing segment is exactly perpendicular to the incoming one,
at the SAME distance from V it already was (only the bearing changes,
not the length). V and the point before it never move. Deliberately
one-sided rather than splitting the correction across both neighbors,
so clicking has a predictable effect: "the shape up through this point
is trusted; the next point swings into a right angle from here," not two
points moving at once for one click. Of the two possible perpendicular
directions, picks whichever is closer to the corner's CURRENT outgoing
direction, so a near-90° corner snaps to exactly 90° without flipping to
the opposite side of the incoming segment.

**Real local-planar geometry, not a naive lat/lng slope comparison** —
same reasoning this file already applies elsewhere (`handleUpdateLine`'s
length recompute, `PropertySatelliteImage`'s aspect math): a degree of
longitude is shorter than a degree of latitude by `cos(latitude)`, so
treating raw `(lat, lng)` deltas as a square grid computes the wrong
angle away from the equator. `squareCorner()` converts to a local
Cartesian frame scaled by `cos(latitude)` first, does ordinary 2D vector
rotation there, then converts back — correct at fence-line scale (tens
to low hundreds of feet), same as every other "local, small-scale, real-
consequence geometry" calculation in this file, as opposed to the actual
distance/pricing math elsewhere, which correctly uses
`LatLng.distanceTo()` instead of this approximation.

Existing gates needed no special handling at all — unlike point
*deletion* (which merges two segments and has to shift/block gates by
`segmentIndex`), squaring never changes segment topology or count, only
vertex positions. A gate's `segmentIndex`/`position` stay fully valid;
its rendered marker just follows the segment's new endpoint automatically
(same "derive, don't duplicate" reasoning gate rendering already used).

Verified live end-to-end, not just typechecked: created a real 3-point
line with a deliberately non-square corner (computed independently at
-70.46°), clicked the new affordance, and confirmed via a direct
database read afterward — new angle exactly -90.0°, the untouched
point-to-vertex distance preserved to 9 decimal places, and the corner
stayed on the same side (didn't flip to the opposite perpendicular).

**A real testing-environment gotcha hit and resolved while verifying
this, not a bug in the app**: `FitBoundsOnLoad`'s `requestAnimationFrame`
callback never fires while the Browser pane tab is backgrounded
(`document.hidden === true`) — genuine browser behavior (rAF is throttled
to near-never for hidden pages), not something `tabs_select` alone
fixes if the whole pane itself isn't actively rendered. Looked exactly
like a real regression at first (map stuck at the DEFAULT_ZOOM=4
fallback) until isolated with `document.hidden` and confirmed fixed by
forcing a real render (a `computer` screenshot action) before checking
map state. Worth remembering for any future live-testing of code that
runs inside `requestAnimationFrame`/similar visibility-gated APIs in
this environment specifically — take a screenshot (or otherwise force
the pane to actually render) before trusting a "the map never updated"
observation.

**Same conversation, a small related de-emphasis**: the sidebar's "New
Fence Line" button (`Editor.tsx`, the Lines tab) only ever renders once
at least one line already exists, so it's always semantically "add a
SECOND line" — an uncommon case, not the expected next action, but it
was styled as a full-width primary CTA competing with the real lines
listed just above it. Changed to `variant="outline"`, smaller, muted
text, and reworded to "Add another fence line" so it reads as a quiet,
available option rather than something demanding attention. The
zero-lines case is unaffected — that's a different, correctly-prominent
button (`NewProjectInstructions`'s own "Create a Fence Line").

**Both marker icons redone the same day, direct feedback on the first
pass's visual execution.** The plain `×`/`∟` characters (font glyphs,
not drawn icons) read as thin and inconsistent, and the square-corner
badge's blue wasn't a color this app's palette actually uses anywhere.
Explored real alternatives first as a published side-by-side comparison
(exact Lucide path data at real badge scale, on a satellite-imagery-
toned ground) rather than describing options in prose — same "show,
don't describe" approach this app's own logo-icon selection used
originally. Landed on: Lucide's exact `X` path for delete (matches
`lucide-react`'s own `x.js`, same "confirmed exact glyph, not hand-
approximated" discipline the favicon was built with) and `CornerRightDown`
for square-corner, recolored to this app's real ink navy. Both bumped
from 18px to 26px; `iconAnchor` on each recalculated to preserve the
same real gap above the point marker's pin and the same horizontal
offset the 18px versions used, not just scaled proportionally.

**A real bug caught live, not assumed correct**: the first attempt used
`background:var(--primary)` directly, which resolved to fully
transparent — checked via computed style, not eyeballed. This app's CSS
variables store raw HSL *components* (`--primary: 218 55% 19%`), not
complete color values (see the Brand section's token discipline) — a
bare `var()` reference is invalid CSS and silently drops, the exact
same shape of bug this file's `-border` token issue already hit once
before. Fixed with `hsl(var(--primary))`; verified live afterward that
the computed background resolved to `rgb(22, 41, 75)` — `#16294B`,
the real token value, not a coincidence.

**A redundant second address search removed (2026-09-11).** Direct
feedback: a property's address is already entered once, at creation —
clicking "Create a Fence Line" then offered a SECOND "Search Address"
field in the New Fence Line card, asking the same question again for
no reason. Removed that field entirely from `DesktopContent()`'s
render (it was never in `MobileContent()` to begin with — only the
desktop card had it); the underlying `address`/`setAddress`/
`onManualSearch`/`isSearching` state is untouched, since the
`geocodeIssue` retry banner still genuinely needs it.

**That removal surfaced a real, related gap the old comment had
papered over**: the `geocodeIssue` banner (the one that lets a user
retry a bad address after the AUTOMATIC geocode fails) was suppressed
with `!isDrawing` specifically because "the New Fence Line card already
has its own address search box, so a second one here would be
redundant." With that box now gone, keeping the suppression would have
left someone with a genuinely bad address and NO way to fix it once
they clicked into drawing mode — the exact stranding this banner was
originally built to prevent (see the Failed-geocode-dead-end section
under "API convention" above). Removed the `!isDrawing` condition too,
so the retry banner now stays up regardless of drawing state — the two
UI elements don't visually collide anyway (this banner is top-center;
the New Fence Line card is anchored top-left/top-right).

Verified live: registered a fresh test property with a real, correctly-
geocoding address, opened the editor, clicked "Create a Fence Line,"
and confirmed the New Fence Line card goes straight from its header to
Total Length/action buttons — no address field at all.

## Map editor polish + a real latent Tooltip bug (2026-08-29)

Four separate pieces of direct user feedback after trying the gate
feature above, all in `client/src/components/MapEditorComponent.tsx`
unless noted:

**1. Map centering on load.** Reopening a project used to leave the map
centered on the whole browser window (often not even zoomed to the
actual fence line) rather than the fence itself. Real fix needed TWO
separate react-leaflet/Leaflet timing gotchas, not just padding math:
- `fitBounds()` measures the container's size at CALL time — called too
  early (right at mount, before layout settles), it measures a 0×0
  container and "fits" by zooming out to nearly the whole world.
  `map.invalidateSize()` immediately before `fitBounds()`, deferred one
  `requestAnimationFrame` past the browser's first paint, fixes this.
- `mapRef.current` (the ref passed to `<MapContainer ref={mapRef}>`) is
  **not populated synchronously at mount** the way a normal DOM ref
  would be — react-leaflet's `MapContainer` only exposes the real map
  instance via `useImperativeHandle` after an internal `setContext`
  state update propagates, which lags a render behind actual map
  creation. Confirmed by logging: on a fresh load, a plain
  `useEffect(() => {...}, [])` in the SAME component saw
  `mapRef.current === null`. Fixed by moving the fit-on-load logic into
  a `FitBoundsOnLoad` component rendered as a CHILD of `MapContainer`,
  using react-leaflet's `useMap()` hook instead — children are only
  rendered once the real context/map already exists, so this has no
  such gap (the same reason `MapEvents`/`useMapEvents` elsewhere in this
  file already worked reliably).
- Padding is right-biased on desktop (`paddingBottomRight: [520, 40]`)
  to account for the docked right panel eating real map width whenever
  there's a line to show — see "Editor panel layout" below — so the
  fence centers in the space that's actually visible, not the space the
  panel covers. No bias on mobile, where the panel is a sheet overlay,
  not a width-eating column. Fires once per mount (ref-guarded) so it
  doesn't fight a user's own later pan/zoom.

**2. A real, previously-unknown bug: the per-segment "XXX ft" length
label had never actually rendered, ever, on any line.** Found while
restyling it (see #3) — before touching anything, a DOM check turned up
zero rendered tooltips for it. Root cause: react-leaflet's `<Tooltip>`
binds to `context.overlayContainer`, which only exists when the
Tooltip is rendered as a CHILD of a Layer component (Marker/Polyline/
etc.) — used as a bare sibling in a `<Fragment>` (its previous shape
here), `context.overlayContainer` is `null` and the tooltip's own
binding effect silently no-ops, forever. The point-number tooltips
("1", "2", "3") worked all along specifically because they're nested
INSIDE their `<Marker>`, not siblings of it — that contrast is what
surfaced the bug. Fixed by nesting the length Tooltip inside its
segment's `<Polyline>...</Polyline>` instead of self-closing it; the
same fix was needed for the new gate label (#4) too, since it was
written the same (broken) way from the start.

**3. Run length badges — restyled to match the homepage hero
illustration** (`bg-accent/95 text-primary border border-primary
font-mono`, rounded pill) instead of plain white shadowed text, per
direct feedback: "explore the idea of 'runs'... like the illustration
you created on the homepage." A "run" is just the existing per-segment
straight stretch between two consecutive points — no new data model,
purely a rendering treatment change (entangled with the #2 fix above,
since it had never actually been visible before regardless of style).

**4. Gate marker — a real span, not a dot.** Was a single `CircleMarker`
regardless of gate type; per feedback ("show a line between two dots...
a small one for single, slightly longer for double"), now renders two
dots connected by a line, sized as an ACTUAL fraction of the segment's
real length (single ≈4ft, double ≈8ft opening, via `LatLng.
distanceTo()` — same real-math discipline as every other distance in
this app) rather than a fixed pixel size, so it reads as genuinely
wider on the map at any zoom level, not just a bigger icon.

**5. Delete a single point while editing a line.** Didn't exist before
— only whole-line delete did (the sidebar's per-line trash icon, which
was already there and is unrelated to this). User picked the
interaction explicitly (asked, not assumed): hovering any point while
editing reveals a small red × button; click it to remove that point.
Desktop-only by design (hover has no touch equivalent) — a known,
accepted tradeoff from the option's own description, not an oversight.
The delete button only appears when the line has more than 2 points
(verified live: hovering a point on a 2-point line shows no delete
button at all), since a line can't be shorter than that — dropping to 1
point isn't a valid line; deleting the whole thing is the sidebar
trash icon's job instead.

Deleting a point that has a gate on either of its two adjacent segments
is blocked with a toast ("remove the gate first") rather than guessed
at — there's no sane new segment for that gate to land on. A gate on a
LATER segment has its `segmentIndex` shifted down by one to stay
attached to the same physical spot (removing a point merges two
segments into one, so every later segment's index moves down by one).
There's no gate-UPDATE endpoint (never needed one before this) — done
instead as delete-then-recreate with the same type/position via the
existing create/delete gate mutations, in `Editor.tsx`'s
`handleDeletePoint`. Reuses the same auto-save-on-edit plumbing
dragging a point already used (`onLineUpdate` → `handleUpdateLine`),
so a point deletion saves immediately, consistent with existing drag
behavior — no separate "Save Changes" click needed.

Verified live end-to-end (fresh browser tab — see the tooling note
below): deleted the endpoint of a 3-point/431ft line with a gate on its
FIRST segment; the deletion succeeded (that gate's segment was
untouched), the line correctly became 2 points/221ft, the sidebar
estimate recalculated ($10734.75 → $5628.49), the gate survived, and
the delete-point button correctly stopped appearing once only 2 points
remained.

**Logout used to leave stale data visible.** `client/src/hooks/use-
auth.tsx`'s `logout()` cleared the auth state and redirected home, but
never touched TanStack Query's cache — every property/project/estimate
query fetched while logged in (none of their query keys include a
userId) kept its last-successful data sitting in the cache, so
navigating back to a page like `PropertyOverview` after logging out
(or just having it still mounted) could keep showing the previous
session's data. Fixed with one `queryClient.clear()` call before the
redirect.

**Tooling note, for the next session**: mid-debugging, this app's dev
tab hit a state where `console.log`/`read_console_messages` kept
replaying the exact same stale error (`fitToExistingLines is not
defined`, from an already-fixed intermediate version of this work) on
every reload, even after the on-disk source was confirmed clean and
`node_modules/.vite` was deleted and the dev server restarted. A
brand-new browser tab immediately worked correctly with zero errors.
If a dev tab's console output ever seems "stuck" repeating an error
that doesn't match the current source, don't trust it — open a fresh
tab before concluding the code is still broken.

## Shopping list — the first slice of "give execution its own focused state"

PM-roadmap item 2 (per the user: after tightening plan→execution — item
1, fasteners/species/height pricing above — execution itself needs a
focused state, not just more sidebar content). This is the first piece:
a dedicated, printable shopping-list view, built deliberately on a
line-item data shape so it can be extended later without a rewrite.

**Architecture decision, made explicit before building:** the user raised
two future directions this needs to survive — (1) an eventual affiliate
program (send users to buy online, not just print a list), and (2) Pro
users reusing this same list as the basis of a customer quote (markup,
labor, travel cost added on top). Neither is built here. What IS
deliberate: `calculateEstimate` (`server/estimates.ts`) already returned
real line items (`{id, name, type, store, price, unit, url, sku,
quantity, totalCost}`) rather than a pre-summed blob — that shape is the
shared foundation both future directions sit on (a DIYer checklist is
that list rendered plain; a Pro quote would be the same list with
markup/labor/travel line items appended and different presentation).
Nothing new needed on the server or the contract for this feature — it
was already there. Affiliate-readiness is just discipline: `products.url`
stays a plain, swappable field rather than link-building logic baked
into UI, so tagged/affiliate URLs later are a data change, not a UI
rework. Actual affiliate integration and actual Pro accounts/roles/
persisted quotes are NOT built — those need a real affiliate agreement
and a real schema addition (a `quotes` table) respectively, out of scope
here.

**What shipped:** `client/src/pages/ShoppingList.tsx` at
`/editor/:id/shopping-list` (registered in `App.tsx`, same guest-access
pattern as `Editor.tsx` — `ProtectedRoute` doesn't actually gate
unauthenticated users, see `ProtectedRoute.tsx`). Reuses the exact same
`useEstimates` data as the sidebar's `MaterialEstimates`, presented as a
real checklist: grouped by material type in buying order (posts →
concrete → rail → pickets → fasteners), a store picker matching the
sidebar's (same "Best price" badge logic), and a "Print" button
(`window.print()` + Tailwind's `print:` variant — added `print:hidden`
to `Layout.tsx`'s header too, so the site nav doesn't print on any page,
not just this one). Switching stores correctly shows a separate,
independent list (verified live) — nothing selected at one store bleeds
into the other, since they're genuinely different physical shopping
trips.

**Checkboxes: redesigned before the first real use, per direct user
feedback.** Shipped first as a "mark as gathered" tracker driving a
progress bar — the user pointed out this doesn't map to how anyone
actually uses the page: you either print it (physical pen ticks, no
digital state needed) or click straight through to a product page,
neither of which involves pre-checking boxes in the app. Their own
framing: repurpose the checkbox as a **selector for a future batch
action** ("give them control here to select what gets batched"),
anticipating the same future-quote/ordering direction from the
architecture note above. Rebuilt around that: checking an item now
means "include it," with "Select all" / "Clear" plus an "Open N online"
button that opens every selected (and linked) item's product page in a
new tab — a real, immediately useful action with zero new backend,
and the natural, small, un-scoped-creep step toward an eventual real
"send as a batch order" feature. The progress bar is gone; selection
state still persists to `localStorage` per `(projectId, store)` — not a
schema addition, same class of simplification `pendingFenceLine`
already makes elsewhere: no other viewer needs to see it, and it's fine
if it goes stale after a project's materials change materially. The
printed view is unaffected either way — its checkboxes render as plain
blank boxes regardless of on-screen selection, since a paper checklist
still means "tick it off as you physically grab it," a use case that
never went away.

Also fixed while redesigning: `useSelectedItems`'s `toggle` originally
computed its next state as `{ ...selected, [id]: ... }` off the outer
render's `selected` closure rather than a functional `setState`
updater. Caught live during the same feedback pass — two checkbox
clicks dispatched back-to-back in one script (no re-render in between)
both read the same stale snapshot, so the second toggle silently
clobbered the first instead of composing with it (checking two boxes
in the same tick left only the second one checked). `toggle`,
`selectAll`, and `clear` all use the functional form now; verified live
that selecting three items in immediate succession leaves all three
selected.

**Visual redesign, also per direct user feedback**: the page originally
sat directly on the app's muted page background with only per-item
borders — felt flat/gray. Wrapped the whole list in
`bg-panel text-panel-foreground`, the same lighter-surface treatment
already established for the editor's right-hand panel (`EditorSidebar`,
`EditFenceLineCard`, etc. — see the Brand section), so this page reads
as visually consistent with the rest of the app's execution-focused
surfaces instead of introducing its own look.

**Found and fixed while building this, not asked for but a real
correctness bug**: `calculateEstimate` can legitimately return the SAME
product twice in one store's `materials` array — e.g. a project with
both a pine-6ft and a pine-8ft line needs pine rail priced for each
(species, height) group separately (rail isn't height-specific, but the
grouping loop iterates per group regardless), so the same rail product
appeared as two separate rows with different quantities. Correct for the
pricing math, wrong to show a shopper as two lines — and the sidebar's
existing `key={item.id}` on that list was a latent React key collision
whenever this happened. Added `consolidateMaterials()` in the new
`client/src/lib/estimates.ts` (also home to `STORE_LABELS` and the
material-type label/order maps, pulled out of `Editor.tsx` so both
pages share one source of truth) — merges same-product rows by id,
summing quantity and cost, before rendering anywhere. Used in both the
new shopping list and retrofitted into the sidebar's `MaterialEstimates`.

Verified live end-to-end: created a project, drew a line, saved it,
opened the shopping list from a new "View Shopping List" link in the
sidebar, confirmed grouping/prices/SKUs/order-online links matched the
sidebar's numbers exactly, checked an item (progress bar updated to "1
of 5 items checked"), reloaded the page and confirmed the check
survived, switched stores and confirmed Home Depot's own products/prices
loaded with its own independent (unchecked) progress, then switched back
to Lowe's and confirmed its checked state was still intact.

## Before You Dig & Permits — informational only, deliberately no clearance

Second and third pieces of roadmap item 2 (after the shopping list
above): utility-locate (811) and permit guidance. **Explicit user
direction on scope, not a default I chose**: treat both purely as
disclaimer/informational content pointing homeowners to the real
authorities — never assert or imply that a project IS cleared to dig or
build. This app has no way to actually know that, and getting it wrong
is a real liability the user was explicit about not wanting to take on.
Every sentence on this page describes a process or names a contact;
none of it states an outcome on the user's behalf. If this page is ever
extended, keep that same shape.

`client/src/pages/BeforeYouDig.tsx` at `/editor/:id/before-you-dig`
(same route/registration/guest-access pattern as `ShoppingList.tsx`;
linked from the sidebar next to "View Shopping List" as "Before You Dig
& Permits"). A persistent `Alert` at the top states the disclaimer
before anything else: *"This is general information, not a clearance to
build."*

- **811**: real, verified facts only — 811 is the free, nationwide
  call-before-you-dig number, legally required before digging in all 50
  states (a national number that routes to the correct state/regional
  one-call center, so no per-state research/customization was needed the
  way parcels required). Deliberately did NOT assert a specific notice
  period as universal ("a few business days" — phrased as varying by
  state, since exact required lead time does vary). Links to
  `call811.com` (verified live: redirects to `811beforeyoudig.com`, the
  real Common Ground Alliance site — confirmed by reading its actual
  page content, not assumed from the domain name, same rigor as the
  tile-layer/parcel-source lessons elsewhere in this file) and a
  `tel:811` quick-dial button.
- **Permits**: NO fabricated rules, on purpose — fence permit
  requirements (whether one's needed at all, height/setback/material
  limits) are hyper-local (city/county/HOA) and this app has no real
  data source for them, the same category of gap as Tennessee/Arkansas
  parcels. Content is limited to "contact your local building/zoning
  department, and check your HOA if you have one." The one convenience
  added is a pre-filled Google search link
  (`fence permit requirements {project.address}`) — explicitly labeled
  as "a convenience, not an answer" in the UI, never presented as
  authoritative.
- No checkboxes/"mark as done" state on this page, unlike the shopping
  list — deliberately omitted. A checked "I called 811" box could visually
  read as the app vouching that it's actually safe to dig, which is
  exactly the implied-clearance risk this page exists to avoid.

Verified live: real project address flowed correctly into the permit
search URL, `call811.com`/`tel:811` links resolved to the correct
destinations, and the disclaimer banner renders before any actionable
content on the page.

**The sidebar's own link to this page read as a disabled button —
fixed, and a second surface added (2026-09-14).** Direct feedback:
`Editor.tsx`'s "Before You Dig & Permits" link used the exact same
bordered-button chrome as "View Shopping List" above it, just in muted
gray (`border-border text-muted-foreground`) — which read as a
DISABLED button, not a real, working, lower-emphasis link. Simplified
to a plain small text link (`text-xs text-muted-foreground`, no
border) — this page is genuinely secondary to Shopping List, not a
second primary action competing for the same visual weight.

**Also added, alongside (not instead of) that link**: a real toast-
styled banner ("Remember to call 811 before you dig") in the map's
own bottom-left corner, matching `toast.tsx`'s own `border shadow-lg
rounded-md` visual language rather than inventing a new one — a
second, more visible surface for the same reminder. Dismissible (an
X, no auto-timeout, since a real toast's usual auto-dismiss would
undercut the point of a safety reminder someone might not read in
time) and deliberately session-local, not persisted to `localStorage`
— worth surfacing again on a later visit, unlike a one-time onboarding
tip.

**A real mobile overlap caught live, not shipped**: this banner and
`MapEditorComponent`'s own "Show property line"/"Hide property line"
buttons (bottom-right, see "Parcel boundaries" above) both fit fine
side-by-side on desktop, but collided on a narrow viewport — confirmed
on a real Mississippi property (the one case both actually render at
once, now that the property-line buttons are gated by location).
Fixed with a mobile-only vertical offset (`bottom-20 md:bottom-4`)
that stacks the banner above that row instead of beside it, plus a
tighter `max-w-[240px]` on mobile so its own text doesn't spill wider
than that gap allows.

Verified live: the sidebar link now renders as plain text with no
button chrome; the map banner shows in the correct corner, links to
the right project's Before You Dig page, and its dismiss button
actually hides it; re-checked the real Mississippi-property overlap
case at both 375px mobile (stacks cleanly, no collision) and 1400px
desktop (sits side-by-side as originally intended) after the fix.
Zero console errors. `npm run check` and `npm run build` both clean;
test account/property deleted afterward.

## Account tiers — the first real piece of the "Pro tool set" roadmap item (2026-08-30)

Prompted by a UX complaint: "My Properties" (a searchable tile grid) is
overkill for the common case — most users have exactly one property and
never need to search/switch. Two things came out of that conversation
together, deliberately: a property-count-aware nav (below), and — since
"how many properties can a free account have" is a real business
question the nav change surfaced — actual free/Pro account tiers. This
is genuinely the first concrete piece of roadmap item 3 ("Pro tool
set"), not a one-off gate; see [[product-roadmap]] memory.

**`users.plan`** (`'free' | 'pro'`, default `'free'`) — added via the
usual additive-nullable-with-default-column escape hatch
(`script/migrations/2026-08-30-user-plan.ts`). Free accounts are capped
at `FREE_PROPERTY_LIMIT = 3` properties (`server/routes.ts`); Pro is
unlimited. Enforced only for AUTHENTICATED property creation — a
guest's flow always ends in claiming exactly one property at signup, so
"free tier" has no meaning before that point.

**No billing exists, so "Pro" is self-serve and free during beta** —
`POST /api/account/upgrade` just flips the flag, no payment info
collected. This was a real, explicit choice (asked, not assumed)
between three options: self-serve free upgrade, manual-grant-only (a
"contact us" wall), or shipping the schema/limit without turning on
enforcement at all yet. Self-serve won on two grounds: lowest friction,
and it doubles as real signal for who actually wants more, before any
billing work is ever built. Live on the Account page's new "Plan" card
(`client/src/pages/Account.tsx`) — shows the current plan as a badge,
and an "Upgrade to Pro — free during beta" button when on free.
Verified live end-to-end: created 3 properties on a fresh account (hit
the cap), a 4th was correctly rejected with a clear message pointing at
the Account page, clicked Upgrade, badge flipped to Pro instantly, and
a 4th property then succeeded.

**Property-count-aware nav** (`client/src/components/Layout.tsx`,
`client/src/pages/Dashboard.tsx`) — the single nav slot that used to
always say "My Properties" → `/properties` now adapts: 0 properties
shows nothing there (they'd use "Add a Property," already prominent in
the header); exactly 1 property shows THAT property's own name, linking
straight to it; 2+ properties shows "My Properties" → the searchable
grid, same as before — it only earns a dedicated page once there's
actually something to search or switch between. `Dashboard.tsx`'s
post-login redirect got the same treatment: 1 property skips the list
and lands straight on `/properties/:id`. Deliberately did NOT move
property management under the Account page, despite that being one of
the options raised — property switching ("which yard am I working on")
and account settings ("change my password") are different concerns,
and folding one into the other would trade one confusion for another.
Verified live: an account with 1 property shows the property's name in
nav and redirects straight to it; the same account after creating a
2nd/3rd property switches back to "My Properties" on both the nav and
the post-login redirect.

**Property page redesign: built.** `PropertyOverview.tsx` was flagged
in the same conversation as "very basic, a centered list" — mocked up
as a static artifact first (dashboard layout, real app tokens), then
built for real the same day once reviewed. Same routes, same data
hooks, same "+ Add Project" flow as before — the actual change is
presentation and, in a few places, real new data:

- **Full-width dashboard layout** (`max-w-6xl`, not the old `max-w-3xl`
  centered column) — a header band (property icon/name/address + an
  "Edit Property" button, the first real trigger for
  `EditPropertyDialog`, previously unwired — see "Known dead files")
  above a two-column body: a wider project-card grid on the left, a
  narrower property-summary column on the right.
- **Project cards show real stats, not just a name and status** — for a
  fence project: total fence length and gate count (from a `useProject`
  fetch of that project's own `fenceLines`/`gates`), and estimated cost
  (from `useEstimates`). One extra fetch pair per visible project card;
  fine at today's scale (every property has ~1 project) — see the
  "N+1" note below if that changes. "+ Add Project" is an in-grid
  dashed tile, a grid member alongside the real cards, not a button
  below the fold.
- ~~A plan-preview diagram drawn from REAL coordinates, shown once in a
  property-level sidebar, mirroring the primary (first) fence
  project's shape and gates only~~ — **superseded**, see "Property page
  redesign, round two" below: the illustration now renders per-project,
  not once per-property, and the sidebar/"At a glance" stats block it
  lived in no longer exists in this layout.
- **A real, easy-to-miss CSS bug caught and fixed while building**: a
  Tailwind grid with ONLY a breakpoint-prefixed column count
  (`sm:grid-cols-2` or `lg:grid-cols-[1fr_340px]`, no unprefixed base)
  does NOT fall back to a real single-column layout below that
  breakpoint the way it looks like it should — with no explicit
  `grid-template-columns` at all, a CSS grid defaults to sizing its one
  implicit column to its content's natural width, not the container's
  available width. On mobile this silently rendered ~490px wide inside
  a 375px viewport; `document.body.scrollWidth` still read a clean 375
  because `Layout.tsx`'s own outer wrapper has `overflow-hidden` (for
  the docked-editor-panel machinery elsewhere in the app), so the
  overflow was invisibly CLIPPED, not scrollable — text just vanished
  off the right edge with no scrollbar as a hint anything was wrong.
  Fixed by always giving a grid an explicit unprefixed `grid-cols-1`
  base and layering breakpoints on top of that, every time — a bare
  `grid-cols-2`/`grid-cols-[...]` on its own, prefixed or not, is a
  latent version of this same bug. Verified live at a real 375px
  viewport (`window.innerWidth`/`body.scrollWidth`/`main.scrollWidth`
  all equal, confirming zero overflow) both before (bug reproduced) and
  after the fix.

**Upgrade prompts, placed before the wall rather than only at it
(2026-08-30).** Follow-up product conversation: where else should the
app mention account types or prompt an upgrade? Landed on two concrete,
low-risk pieces (homepage copy and a dedicated plan-comparison page
were explicitly deferred — open product/design decisions, not this
pass):

- **`AddPropertyDialog` now checks the limit BEFORE showing the create
  form**, not after a submission gets rejected. Previously a free user
  at the cap could fill out the whole name/address/notes form and only
  find out it was pointless on submit. Now `isAtLimit` (authenticated +
  `plan !== "pro"` + at `FREE_PROPERTY_LIMIT`) swaps the entire dialog
  body for a one-click upgrade prompt instead of the form — and
  upgrading transforms the SAME open dialog into the real create-property
  form in place (no close/reopen), since `isAtLimit` just flips false on
  the next render once `user.plan` updates. Guests never see this at
  all — the limit is only meaningful once a property is tied to an
  account, same reasoning as the property-count-aware nav above.
- **A quiet usage meter** — "N / 3 properties," not just text — added
  in two places for free accounts: a small pill next to the page title
  on `Properties.tsx` (links to Account, doesn't duplicate the upgrade
  pitch itself), and a proper progress bar on the Account page's Plan
  card. Both ordinary ambient awareness, not a second sales pitch —
  the actual upgrade CTA still lives in exactly two places (Account,
  and the dialog once you're actually blocked).
- **De-duplicated the upgrade call itself**: it was hand-rolled once in
  `Account.tsx`; pulled into a shared `useUpgradeToPro()` hook
  (`client/src/hooks/use-projects.ts`) used by both Account's Plan card
  and the new dialog prompt, so the fetch/toast logic can't drift
  between the two call sites the way `FREE_PROPERTY_LIMIT` almost did
  (also moved that constant to `shared/routes.ts`, one definition
  instead of hand-duplicated in `server/routes.ts` and `Account.tsx`).

Verified live end-to-end on a fresh test account: created 3 properties
via direct API calls (to skip the UI round-trip), confirmed the
Properties page showed "3 / 3 properties (Free)", clicked "Add a
Property" and got the upgrade prompt instead of a form, clicked
upgrade, watched the SAME dialog turn into the real create form with no
reopen, and confirmed a fresh 1-property account's Account page showed
a correctly-proportioned "1 / 3" progress bar.

**A Pro badge, and the header-width fix caught its own gap
(2026-08-30).** Two follow-ups from actually using the upgrade flow:

- **Pro badge on the nav avatar** — upgrading was otherwise invisible
  outside the Account page. A small badge now sits on the avatar's
  corner whenever `user.plan === "pro"`, plus a matching "Pro" `Badge`
  next to "My Account" inside the dropdown itself. Verified live on a
  Pro test account: badge visible on the avatar, and `[role="menu"]`'s
  text content confirmed literally reads "My Account Pro...". **The
  avatar-corner badge's glyph changed again the same day**, per direct
  feedback ("don't love the pro icon, can we switch to just a P") — a
  plain bold "P" character now, not a `Sparkles` icon. Scoped narrowly:
  only the avatar-corner badge changed, since it's the one place a
  Sparkles icon stood ALONE for "Pro" with no adjacent text; the
  dropdown's own "Pro" `Badge` keeps its `Sparkles` + the literal word
  "Pro" right next to it (swapping that one to "P" too would have read
  as "P Pro," redundant rather than clearer), and the Sparkles icons on
  Account.tsx's Plan card / "Upgrade to Pro" buttons elsewhere are also
  unchanged for the same reason — icon+text, not a standalone glyph.
  Verified live: upgraded a test account, confirmed via the badge
  element's own `textContent` that it renders literally `"P"`, and that
  the dropdown's separate "Pro" badge still renders its icon+text
  unchanged.
- **The header-width fix from the consistency pass had already
  drifted** — caught by direct user report ("still bounces around on
  account, sign in, sign up, and home page"), not by re-testing
  proactively, worth being honest about. Root cause: `AuthLayout.tsx`
  hand-copied Layout.tsx's header markup when it was built, and the
  later `max-w-6xl` cap fix only touched `Layout.tsx` — nothing forced
  the two to stay in sync, so Login/Register/ForgotPassword/
  ResetPassword quietly went back to an uncapped header while every
  other page had a capped one. Separately, `Dashboard.tsx`'s guest
  landing hero used its own THIRD width (`max-w-[1280px]`, a value that
  was never part of any standard) which, once the header itself got
  capped at 1152px, was now wider than the header above it — a new,
  different misalignment than the one already fixed. Real fix, not a
  patch: extracted `client/src/components/PageHeader.tsx` as the ONE
  place the header shell (border/blur/height/the `max-w-6xl mx-auto
  px-4 md:px-8` cap) is defined — `Layout.tsx` and `AuthLayout.tsx`
  both render it now instead of each authoring their own `<header>`,
  so this specific drift can't recur (a `below` prop handles
  Layout.tsx's mobile nav dropdown, which needs to live inside the
  header band but outside the capped/fixed-height content row).
  Dashboard's hero and its own loading-skeleton wrapper both moved to
  the real `max-w-6xl` standard. Verified live via
  `getBoundingClientRect()` on Login, Register, and the guest
  homepage — header and page content report byte-identical left/right
  edges (1152px) on all three, not just the pages checked in the
  original pass.

## Pro access: manual approval + Mapbox imagery (2026-09-10)

Two changes together, both from the same conversation: the map's
satellite imagery quality was flagged as the app's main remaining weak
point (Esri's real resolution ceiling is z19 — see "Map layers" below),
and Mapbox is a real fix for that, but it's a genuinely paid,
usage-metered external service — not something to expose to every free
signup while this app has no billing and no way yet to cap runaway
cost. Direct user decision: gate Mapbox behind Pro, AND — while
touching Pro at all — replace the old instant self-serve upgrade with
manual admin approval, specifically so a real cost-sensitive dependency
can be curated during beta rather than opened to anyone who clicks a
button.

**`users.plan` alone can't represent "asked, waiting on review"** — it's
still just `free`/`pro` (existing `plan === "pro"` checks all over the
app, e.g. `AddPropertyDialog`'s property-limit gate, stay correct
unchanged). A new nullable `users.planRequestedAt` timestamp carries the
pending state instead: null means "hasn't asked," non-null means "asked,
not yet resolved," cleared either by approval (`plan` flips to `"pro"`
at the same time) or by an admin dismissing the request without
granting it. Added via the usual additive-nullable-column raw-SQL
escape hatch (`script/migrations/2026-09-10-pro-request.ts`) — a new
column on an EXISTING table, so the RLS-enabled-with-zero-policies state
that table already has (see "Security settings" below) is completely
unaffected.

**The request side lives in `authRoutes.ts`, not through the storage
layer** — that file already updated `users.plan` with raw `db` calls
before this (see its own `POST /api/account/upgrade`), so the new
"set `planRequestedAt`, then look up and email every admin" logic
follows the same existing pattern rather than introducing a
`storage`-layer dependency into a file that's never had one. Querying
`users.isAdmin` directly (not a hand-maintained admin-email env var)
means the notification list can't drift from who's actually an admin.
The approve/dismiss side, by contrast, DOES go through
`storage.approveProUpgrade`/`dismissProRequest` — those are called from
`server/routes.ts`'s `isAdmin`-gated routes, which already have
`storage` available, same as every other admin action.

**The notification, exactly as asked for**: "an email that brings my
admin account to the admin usage page with a view of the account that
wants pro access" — `POST /api/admin/users/:id/approve-pro` and
`.../dismiss-pro-request` are the two responses, and the email links
directly to `/admin/users/:id` for the REQUESTING user (not a generic
admin-panel link), landing an admin straight on `ProRequestBanner`
(`AdminUserDetail.tsx`) — the account's email, how long ago they asked,
and Approve/Dismiss buttons right there. `Admin.tsx`'s main user table
also gets a lightweight "Pending" badge per row and a quick-glance
"N Pro requests awaiting review" banner, for browsing directly instead
of only ever arriving via email. Both admin actions are logged the same
way `admin_deleted_user` already is (`admin_approved_pro`/
`admin_dismissed_pro_request`, `userId` = the admin, `targetUserId` =
the requester) — the second and third `admin_*` events that are
ACTIONS, not views. `Admin.tsx`'s header comment ("no edit affordances
anywhere on this page") was already stale before this — delete-user
predates it — fixed to actually describe both real edit actions instead
of pretending the page is still purely read-only.

**Client side, the real behavior change**: `useUpgradeToPro`'s toast and
both call sites (`Account.tsx`'s Plan card, `AddPropertyDialog`'s
at-the-limit prompt) no longer treat a click as an instant grant.
`AddPropertyDialog` in particular loses its old "the dialog morphs into
the create-property form in place, no reopen" behavior from the
original self-serve version — that specifically relied on `plan`
flipping to `"pro"` synchronously, which no longer happens. It now has
three real states instead of two: the normal create form, "you're at
the limit, request Pro" (if never asked), and "request pending" (if
`planRequestedAt` is set) — clicking Request stays in the dialog and
swaps to the pending message in place, same "don't make them reopen it"
spirit as before, just landing on a wait state instead of a ready form.

**Mapbox imagery, the part that couldn't be verified against real
tiles**: `MAPBOX_STYLE = "mapbox/satellite-streets-v12"` — Mapbox's own
combined satellite-imagery-plus-street-labels style, picked so it
replaces BOTH of Esri's current layers (imagery + a separate
`World_Transportation` labels overlay) with one tile fetch, gated by a
new `isPro` prop threaded from `Editor.tsx` (`user?.plan === "pro"`)
into `MapEditorComponent`. Unlike every other tile source this app has
ever added (see "Map layers" below — this file has a standing rule to
fetch real tiles before trusting a service's name), **this one is
built from Mapbox's public documentation only** — there was no access
token available to test against while building it. `VITE_MAPBOX_TOKEN`
being unset means `useMapboxImagery` is false regardless of `isPro`,
so every account — Pro included — gets the existing free Esri stack
today; confirmed live (a Pro-flagged test account's map genuinely
requested Esri tiles, zero Mapbox requests, zero console errors).
**Before trusting this in front of real users**: set `VITE_MAPBOX_TOKEN`,
open a real Pro account's map, and check the actual tiles — confirm
they're genuinely sharper than Esri's z19 ceiling, and correct
`MAPBOX_NATIVE_ZOOM` (currently 22, from Mapbox's docs, not measured)
if this app's usual test regions turn out to have a real ceiling below
that. CSP (`server/index.ts` and its `client/index.html` mirror) already
allows `https://api.mapbox.com` in `img-src`. `VITE_MAPBOX_TOKEN` is now
set as a real GitHub Actions secret (2026-09-10) — the real-tile
verification above still hadn't happened as of this note.

**Two auto-zoom ceilings made Pro-aware too, same day**: both places
this file computes an automatic zoom level were still hardcoded to
Esri's z19 ceiling regardless of plan — direct ask, since a Pro
account's Mapbox imagery has a higher real ceiling and was being wasted
by capping the auto-zoom below it. `FitBoundsOnLoad`'s `maxZoom` (fits
to a project's existing fence line on load) and `handleSearch`'s
"close zoom" branch (a brand-new property with no line yet, geocoded on
first load) both now take `MAPBOX_NATIVE_ZOOM` when `useMapboxImagery`
is true, `TILE_NATIVE_ZOOM`/`20` otherwise — deliberately kept
consistent between the two so a property doesn't visibly jump zoom
levels between "no line yet" and "line saved, page reloaded." Verified
live that the free/Esri path is a genuine no-op (a fresh property's
map still requested z19 tiles, unchanged) — the Pro/Mapbox branch
itself couldn't be exercised without a real token locally, same
untested-tile caveat as the imagery work above.

Verified live end-to-end, the request/approval half fully (a real
throwaway requester + a real throwaway admin, using direct API calls
and the actual `AdminUserDetail`/`Admin.tsx` UI, not just
typechecking): a request set `planRequestedAt` and fired the admin
notification (logged to console locally, same as password reset,
since local dev has no reason to carry a real `RESEND_API_KEY` — see
Environment below) to every real admin in the database, including
production ones, since local dev shares the same DB — worth remembering
before testing this flow again locally. `ProRequestBanner` rendered
the exact pending account/timestamp; Approve flipped the badge to
"Pro" and cleared the banner; a second request, Dismissed, correctly
returned to plain "Free" with no badge; `Admin.tsx`'s table showed the
"Pending" badge and count banner correctly throughout; all three new
event types recorded with the right `userId`/`targetUserId` shape,
checked directly in the database. Every test account and its (zero)
properties were deleted afterward.

## Business accounts — Phase 0: the org/member data-model foundation (2026-09-10)

First concrete piece of a multi-round product-strategy conversation
about adapting PostPlotter (today: DIY homeowners only) for small
fencing companies/contractors — a full account model, property/project
ownership semantics, and a build-order backlog were worked out in
conversation and written up as one planning doc before any code
changed (the artifact from that session, if it still exists, has the
full reasoning). This section is Phase 0 from that plan: the org/member
schema and admin-only CRUD, with no business-facing UI at all yet — an
admin manages rosters directly via API/DB today, same "ship the
foundation, defer the UI" shape as the lawn-care vertical's schema-only
groundwork above.

**The account/ownership model, decided explicitly before building, for
context on why Phase 0 looks the way it does:**
- **One account per person, no separate logins.** Free → Pro (already
  existed, see "Account tiers"/"Pro access" above) → an org membership,
  which grants Pro automatically for as long as you're on the roster —
  not a separate account type, not a personal upgrade.
- **A property is never owned by a business** — only by a homeowner (if
  claimed) or unclaimed (`properties.userId` was already nullable). A
  **project**, not the property, is what a business actually attaches
  to; the business is a rollup/branding layer, not an owner. Neither
  direction of "customer claims a business-initiated project" nor "DIY
  user hands off to a business" is built — both explicitly deferred,
  not a pilot priority.
- **No shadow/dormant accounts are ever auto-created.** A homeowner who
  never signs up stays exactly that; claiming reuses the existing
  guest-claim-at-signup mechanic, never an email/address auto-match
  (deliberately, for privacy and reliability).
- **An org can have more than one admin but must always have at least
  one** — enforced in application code, not a DB constraint, same
  "guard the invariant in app code" convention gate-blocks-point-
  deletion already established. The many small-business org admins are
  the common case this naming needs to serve, not the one platform-
  level `isAdmin` — see the naming note below.
- Per-seat billing is a stated future direction, which is *why*
  membership is modeled as real, individually countable rows from day
  one rather than a headcount column. A 10-seat cap is planned but NOT
  enforced yet — Phase 0 scope stopped at the data model + invariants.

**Schema** (`shared/schema.ts`): `organizations` (`id`, `name`,
`createdAt`) and `organizationMembers` (`organizationId`, `userId`,
`role: "admin" | "member"`, `createdAt`, with a composite
`unique(organizationId, userId)` — one membership row per person per
org). Added via the established raw-SQL-via-`pool` escape hatch
(`script/migrations/2026-09-10-organizations.ts`, both tables) — same
"brand new, non-destructive table" reasoning as `yardBoundaries`/
`gates` — and this migration is the first to proactively include
`ALTER TABLE ... ENABLE ROW LEVEL SECURITY` for its own new tables
right alongside the `CREATE TABLE`, rather than that being a later
follow-up fix (see "Security settings" for why this matters — the RLS-
enabled-zero-policies state).

**Naming, deliberately**: `users.isAdmin` (the single platform-level
role — currently just the user themselves) and an org's `"admin"`
membership role are two different concepts that happen to share a
word. Not renamed yet — flagged as a real, separate, optional future
cleanup (recommended direction: rename the platform role to something
like "Staff") rather than done incidentally here, since the many real
org admins this feature is FOR should get the plain, obvious word.

**`isUserPro` / `isEffectivelyPro` — the same check, implemented twice
on purpose.** "Is this person Pro" now means `plan === "pro"` OR "has
any org membership" — but this app has two established, deliberately
separate data-access conventions (`server/routes.ts` always goes
through the `storage` abstraction; `server/auth.ts`/`authRoutes.ts`
always use raw `db` calls). Rather than force one file to reach into
the other's convention, the check exists twice, once per file, each
matching its own file's existing pattern: `storage.isUserPro(userId)`
and `auth.ts`'s exported `isEffectivelyPro(user)`. Every property-limit
/Pro-gating call site that used to read `user.plan === "pro"` directly
now goes through one of these two instead (`server/routes.ts`'s
property-creation limit check now calls `storage.isUserPro`, with a
comment pointing at this section) — an admin-approval-workflow display
(e.g. `Admin.tsx`'s "Pending" badge, which is genuinely about the raw
request state, not effective access) intentionally still reads the raw
`plan`/`planRequestedAt` fields instead.

**Client `user` object gained a computed `isPro: boolean`** (server-
computed at the source — `GET /api/user`, register, and login all
return it now) alongside the existing raw `plan` field. Client code was
audited call-site by call-site to pick the right one: `isPro` for
actual feature-gating (`AddPropertyDialog`'s limit check, `Layout.tsx`'s
Pro badge/avatar corner, `Properties.tsx`'s usage pill, `Account.tsx`'s
`PlanCard`, `Editor.tsx`'s Mapbox-imagery gate), raw `plan` where the
admin-approval-workflow display genuinely means "what did they
personally request," not "do they currently have access."

**`LastAdminError` / `DuplicateMemberError`** (`server/storage.ts`) —
both follow this app's established "named, exported `Error` subclass,
caught specifically in the route handler before falling through to the
generic 500" convention (`ParcelServiceUnavailableError` is the
original of this pattern). `removeOrganizationMember` and
`updateOrganizationMemberRole` both pre-check the target's role against
the org's current admin count and throw `LastAdminError` rather than
letting the removal/demotion happen and leave zero admins.
`addOrganizationMember` pre-checks for an existing membership row and
throws `DuplicateMemberError` rather than letting the composite unique
constraint's Postgres 23505 fall through uncaught — **this exact gap
was caught live during verification**: the first version relied on the
DB constraint alone, and a duplicate-add request returned a bare
generic 500 ("Failed to add organization member") instead of a real,
friendly 400. Fixed by adding the same pre-check-in-application-code
shape the other two methods already used, rather than catching the raw
Postgres exception — consistent with this codebase's stated preference
for guarding invariants explicitly rather than parsing DB error codes.

**Admin routes, all `isAdmin`-gated** (`server/routes.ts`,
`shared/routes.ts`'s `api.admin.*`): list/get/create organizations,
add/remove a member, update a member's role. `createOrganization` and
`addOrganizationMember` both take an email (not a raw userId) and
resolve it via a new `storage.getUserByEmail` — a 404 with a clear,
actionable message ("...they need to sign up for a free PostPlotter
account first") when no account exists, matching this app's existing
honest-error-message discipline rather than silently no-op'ing or
auto-creating anything (see the no-shadow-accounts decision above).

Verified live end-to-end via a real curl sequence (three throwaway
accounts, one granted platform admin): org creation; membership
granting `isPro` automatically and the property-limit gate genuinely
respecting it; `isPro` immediately reverting to `false` on removal;
the last-admin invariant blocking both removal and demotion of a sole
admin, and permitting either once a second admin exists; org listing
with correct per-org member counts; the duplicate-add case (after the
fix above) returning a clean 400; a create-org request for a
nonexistent email returning the real 404; and a non-staff account
correctly getting a 403 from every admin org route. All test accounts,
their properties, and the test organization were deleted afterward
(`npm run build` also re-confirmed clean after these changes).

**Deferred, per the build-order plan, not part of Phase 0**: any
business-facing UI (an org admin's own dashboard/roster page — today
this is API/DB-only, run by a platform admin), the 10-seat cap, the
`isAdmin`→"Staff" rename, and both claim-direction flows described
above.

## Business accounts — Phase 1: the quote-send-accept core loop (2026-09-10)

The actual hypothesis the whole business-tier plan exists to test — can
a solo pro send a customer a real, linked, bottom-line quote — built
the same day as Phase 0, per the plan's own explicit sequencing
(Phase 1 doesn't need any team/roster UI at all; a single-person
business already exercises the whole loop). Direct scope call from the
user: items 1–5 of the plan (linear-foot/bottom-line view, snapshot
pricing, business contact fields, email, public no-login link) — the
accept button (item 6) explicitly punted for now.

**Schema** (`shared/schema.ts`): `organizations` gained `phone`/`email`
(nullable text — the business's own contact info, shown on every quote
it sends) via the additive-column raw-SQL escape hatch. New `quotes`
table (`script/migrations/2026-09-10-quotes.ts`, RLS enabled) —
deliberately a snapshot, not a live join, for both price AND branding:
`totalLinearFeet`/`totalCost` are frozen at send time (same "don't let
a later change silently alter what was promised" reasoning as
everywhere else `snapshot` appears in this file), and so are
`businessName`/`businessPhone`/`businessEmail` — a business editing its
own contact info later shouldn't retroactively change what an already-
sent quote displays. `tokenHash` (never the raw token) is the exact
`users.resetTokenHash` pattern applied to a quote's public link instead
of a login credential. `createdByUserId` is a plain, unconstrained
`text` column, same convention as `events.userId` — a quote is a
historical record, not something that should cascade or block on a
later account change. No `acceptedAt`/status tracking at all yet — a
nullable column is cheap to add later (see Database migrations below),
so there's no cost to waiting until it's actually needed.

**Deliberately did NOT add `projects.organizationId`.** The `quotes`
row itself carries `organizationId` directly — nothing in Phase 1 needs
"list every project this business has touched," only "who sent this
particular quote," so the narrower attachment point is what actually
got built. (An earlier draft of the Phase 0 write-up forward-referenced
a `projects.organizationId` column that was never built — that stale
comment is now corrected in `organizations`' own schema comment to
describe what's actually there.)

**No new "create a property for a customer" flow.** A business rep
just uses their own account normally — draw a property/project the
same way any Pro user does (their org membership already grants Pro
automatically, see Phase 0) — and generates a quote off an existing
project. The "customer never needs an account" part is entirely about
the PUBLIC LINK (below), not about the property having no owner in the
DB; the DIY-user-hands-off-to-a-business and business-quotes-an-
unclaimed-customer flows are both still explicitly deferred, per the
plan.

**Server** (`server/routes.ts`, `shared/routes.ts`'s new
`api.myOrganization.*`/`api.quotes.*`): `GET`/`PUT /api/my-organization`
— a member's own view of their business, distinct from
`api.admin.organizations.*`'s platform-Staff-only CRUD from Phase 0.
Gated on real org membership (`storage.getUserOrganizations`), not
`users.isAdmin`; `PUT` additionally requires the caller's own
membership `role === "admin"` (checked server-side, 403 otherwise) —
editing contact info shown on every sent quote gets the same care as a
roster change, not a casual profile edit any member can make.
`POST /api/projects/:id/quotes` is ownership-gated the same way
`GET .../estimates` already is (`storage.getProject(id, userId)`), 400s
if the project has zero linear feet drawn or if no store can currently
price everything it needs, then snapshots the CURRENT cheapest-store
`calculateEstimate` result (no new pricing logic — the exact same real
cost this app already computes, just presented as $/ft + a bottom
line instead of an itemized list; no markup/labor added, per the
plan's own literal Phase 1 scope) and emails it via the existing
`sendEmail`/Resend plumbing. `GET /api/quotes/public/:token` is the one
route in this entire app meant to be reachable with NO session at
all — same shape as `/api/reset-password`'s token-redeem route — and
returns only what a customer needs (business branding + the two
numbers), nothing else.

**A "first/only org" simplification, stated explicitly**: both
`GET /api/my-organization` and quote creation just take
`getUserOrganizations(userId)[0]` — real multi-org membership is
already representable in the schema (Phase 0), but nothing in Phase 1
needs a picker for it. Flagged as a real, deliberate simplification
in both the shared contract's own comment and here, not an oversight.

**Client**: `Account.tsx` gained a `BusinessCard` (same silent-when-
not-applicable pattern as `PlanCard` — renders nothing for an account
with no org) — an admin member gets a real edit form; a plain member
sees the same fields read-only, since the server would 403 on their
submit anyway. `Editor.tsx`'s `MaterialEstimates` panel gained a "Send
Quote to Customer" trigger, shown only when the signed-in user belongs
to an org. New `client/src/pages/QuoteView.tsx` at `/quotes/:token` —
the public page, reusing `AuthLayout` (the same nav-free header
Login/Register already use, since a customer here has no PostPlotter
account to have a nav for) — deliberately just the linear-foot/
bottom-line numbers and business contact info, no itemized materials
list and no Accept button yet.

**A real bug found and fixed live, not hypothetical — worth documenting
in full since it's a genuinely subtle, reusable lesson for this
codebase specifically.** The first version of the "Send Quote" dialog
owned its own `open`/`result` state directly, nested inside
`MaterialEstimates` → `EditorSidebar`. Verified live: the quote email
sent correctly (a real 201, the email logged with the right content),
but the dialog itself visually vanished back to its closed, initial
state the INSTANT the request succeeded — before the user ever saw the
copyable public link, even though the toast ("Quote sent") displayed
correctly. Root cause, found by adding temporary diagnostic logging
rather than guessing: **`EditorSidebar` is defined INLINE inside
`Editor`'s render body** (`const EditorSidebar = () => (...)`) — a
pre-existing pattern in this file, not something this feature
introduced. Every time `Editor` re-renders, `EditorSidebar` gets a
BRAND NEW function identity, and React's reconciliation treats
`<EditorSidebar/>` as a different element type each time — it doesn't
diff the children, it fully UNMOUNTS the old subtree and mounts a fresh
one, silently discarding any local state inside it (even mid-async-
action). `Editor` itself calls `useToast()` for its own, unrelated
actions — so ANY toast firing ANYWHERE, including the quote dialog's
own success toast, re-renders `Editor`, which remounts the entire
sidebar the moment the mutation resolves, wiping the dialog's `result`
state right as it was set.

**The fix is NOT a workaround — the Dialog was lifted out of the
remount-prone subtree entirely.** `SendQuoteDialog` (the actual
Radix `Dialog`, `open`/`onOpenChange` fully controlled via props) now
renders once from `Editor`'s own stable top-level return, the same
place `SignUpToSaveModal` already lives — `Editor` itself never
remounts (only its inline-defined child does), so state stored at that
level survives any number of toast-triggered re-renders. The only
piece still nested inside `MaterialEstimates` is `SendQuoteTrigger`, a
deliberately stateless button (an `onClick` callback prop) — remounting
a stateless component changes nothing observable. `EditorSidebar`
itself was NOT refactored to fix its own root cause (wrapping it in
`useCallback` with a fully-correct dependency list was judged riskier
than this narrower, self-contained fix, given how large and
closure-heavy that pre-existing function is) — flagged here explicitly
as a real, latent bug class other stateful components nested under
`EditorSidebar`/`MaterialEstimates` could hit the same way, not just
this one.

**A second, smaller, real bug caught in the same pass**: the dialog's
"Send Quote" button used a native `disabled={isPending}` attribute to
block double-submit — disabling an element that currently holds
keyboard focus force-blurs it, and Radix's Dialog `FocusScope` can
treat focus landing outside the dialog as a real outside-interaction
and auto-dismiss. Fixed by never toggling the native `disabled`
attribute at all: `aria-disabled` + `pointer-events-none` styling
blocks the click and still reads correctly to assistive tech, without
ever forcing a focused element to blur.

Verified live end-to-end, with BOTH bugs actually reproduced first
(not assumed) and confirmed fixed after: registered four throwaway
accounts (a business owner + a second member, a platform Staff
account, and a plain DIY user with no org), created a real org via
Phase 0's admin routes, drew a real fence line, and confirmed —
`GET`/`PUT /api/my-organization` correctly scoped to the caller's own
org and role; a quote against a zero-length project correctly 400s;
sending a real quote returns a real snapshot (linear feet, bottom-line
cost, business branding) and a working public link; the email (logged
to console locally, no `RESEND_API_KEY` set — see Environment) carries
the right subject/body/link; `GET /api/quotes/public/:token` returns
the right fields for a valid token and a clean 404 for a bogus one; a
plain DIY account (no org) gets a real 403 attempting to send a quote;
a non-admin member gets a 403 editing business contact info; and, after
both fixes above, the "Send Quote" dialog correctly stays open showing
the real copyable link after a successful send, with a working
copy-to-clipboard button and a "Done" that closes cleanly. All four
test accounts, their properties, and the test organization were
deleted afterward; `npm run build` re-confirmed clean.

**Still deferred, per the plan**: the accept button/timestamp (this
session's own explicit scope cut), any sent/viewed/accepted status
view, and everything already flagged as out-of-scope for the whole
plan (scheduling, invoicing, payments, cross-company property history,
DIY→business handoff, a business directory/marketplace).

## Business accounts — Phase 2: team features (2026-09-10)

**Built ahead of the plan's own stated gate** — Phase 2 was explicitly
sequenced as "only once a pilot business asks" (see the plan doc), and
no pilot exists yet. Direct instruction from the user to build it
anyway, acknowledged before starting. Covers the plan's four Phase 2
line items: roster self-service (invite/remove/promote/demote), the
10-seat cap, logo upload, and a quotes rollup — the last one honestly
scoped down, see below.

**No new business-facing UI existed anywhere before this** — Phase 0
was deliberately API/DB-only (platform-Staff-run), and Phase 1 only
ever added a read/edit CARD for business contact info
(`Account.tsx`'s `BusinessCard`), never a roster view. New
`client/src/pages/Business.tsx` at `/business` is the first roster-
management screen in the app, self-enforcing its own auth + "not in a
business yet" empty state the same way `Account.tsx`/`Admin.tsx` do.
Reachable via a new "My Business" item in `Layout.tsx`'s account
dropdown, shown only when `useMyOrganization()` returns non-null (the
same cached query `Account.tsx`'s `BusinessCard` and `Editor.tsx`'s
`SendQuoteTrigger` already read — this is its third call site, still
one fetch). Business.tsx deliberately does NOT duplicate contact-info
editing (name/phone/email) — that stays exactly where Phase 1 put it,
on `Account.tsx`; this page is scoped to what's actually NEW.

**Roster self-service** (`server/routes.ts`'s new
`api.myOrganization.{listMembers,addMember,updateMemberRole,
removeMember}`, `shared/routes.ts`): mirrors `api.admin.*
OrganizationMember` (Phase 0) 1:1 in shape and reuses the exact same
storage methods (`addOrganizationMember`/`removeOrganizationMember`/
`updateOrganizationMemberRole`, including `LastAdminError`/
`DuplicateMemberError`) — the only real difference is HOW the target
org is resolved: the caller's own membership
(`getUserOrganizations(userId)[0]`) instead of a raw `:id` a platform
Staff account supplies. A plain member (or a member of a different
business) can never reach another org's roster through these routes.
Add/remove/role-change are admin-gated (403 for a plain member); the
new **`ORG_SEAT_LIMIT = 10`** constant (`shared/routes.ts`, same
shared-constant-server-enforced pattern as `FREE_PROPERTY_LIMIT`) is
checked before every add, matching the plan's stated v1 cap.

**Logo upload** (`organizations.logoData`, `quotes.businessLogoData`,
both new nullable `text` columns via the usual additive-column raw-SQL
escape hatch, `script/migrations/2026-09-10-phase2-logo.ts`): stored as
a base64 data URI directly in Postgres, not a real object-storage
service. Explicit, documented tradeoff — this app has no file-upload
subsystem anywhere else (satellite imagery is FETCHED from Esri, never
uploaded) and no S3/Cloudinary account exists; adding one just for a
small logo would be a new external dependency for a nice-to-have,
inconsistent with this app's habit of calling external services
directly rather than accumulating client libraries/accounts. A new
`ORG_LOGO_MAX_CHARS = 375_000` constant caps it well under Postgres's
comfort zone; the actual size discipline happens CLIENT-SIDE first
(`Business.tsx`'s `resizeImageToDataUrl` — a canvas-based resize to
200×200 before upload), so the server cap is a backstop, not the
primary control. `quotes.businessLogoData` is a SEPARATE snapshot,
same "freeze what was actually sent" reasoning as `businessName`/
`businessPhone`/`businessEmail` from Phase 1 — a business later
changing or removing its logo shouldn't retroactively alter an
already-sent quote. `QuoteView.tsx` (the public, no-login page) now
shows it next to the business name/contact block when present.

**A real bug caught live, not assumed correct**: the first version of
`storage.getUserOrganizations` — the method EVERYTHING business-facing
reads from (`GET /api/my-organization`, quote creation, the new roster
routes) — used an explicit column-list `.select({...})` that predated
`logoData` existing and was never updated when the column was added.
Verified live: `PUT /api/my-organization` correctly saved a real logo
(confirmed in its own response), but the very next quote sent from the
same org came back with `businessLogoData: null` — the write worked,
the READ path that route depends on for snapshotting was silently
dropping the column. Fixed by adding `logoData: organizations.logoData`
to that select list; re-verified the next quote's snapshot picked it up
correctly. Worth remembering as a category: this app's storage layer
has several explicit-column-list selects (not `select()` with no
args) specifically to shape a joined response — any of them is a
candidate for this exact "added a column, forgot to add it to every
existing explicit select" gap the next time a table gains a field.

**The quotes rollup is honestly scoped down from what the plan
describes.** The plan's Phase 2 line item is "sent/viewed/accepted
rollup across a team" — but viewed/accepted tracking doesn't exist at
all (that data hangs off the accept button, which Phase 1 explicitly
cut). `api.myOrganization.listQuotes` / `storage.getOrganizationQuotes`
and `Business.tsx`'s "Sent Quotes" section are deliberately just
**sent** — customer, project, amount, sender, date — with the section's
own subtitle saying so directly ("Just 'sent' for now — viewed/accepted
tracking isn't built yet") rather than presenting a partial rollup as
the full thing. `getOrganizationQuotes` LEFT JOINs `users` for the
sender's email (not INNER) — `quotes.createdByUserId` is deliberately
unconstrained (see quotes' own schema comment), so a quote from a
since-deleted account must still show up in its business's own rollup,
just with a blank sender.

Verified live end-to-end: registered two throwaway accounts (an org
admin + a second member) plus nine more to genuinely fill every seat,
confirmed the self-service add/promote/demote/remove routes behave
identically to Phase 0's admin-only versions (including the
last-admin invariant blocking a demote/remove that would leave zero
admins, and permitting it once a second admin exists) and that the
seat cap genuinely blocks an 11th add with a clear message; uploaded a
real small PNG as a logo through the actual UI flow (not just the API)
and confirmed it rendered on `Business.tsx`, and — after the bug fix
above — on a freshly-sent quote's snapshot AND on that quote's real
public `QuoteView.tsx` page; sent three quotes and confirmed the "Sent
Quotes" table showed the right customer/project/amount/sender/date for
each; removed a team member through the real `AlertDialog` confirm
flow (not just the API) and watched the seat count and roster update
live. All twelve test accounts, their properties/quotes, and the test
organization were deleted afterward; `npm run build` re-confirmed
clean.

**Deferred past this pass, not part of the plan's own Phase 2 either**:
the accept button/status tracking (still Phase 1's own cut, which is
WHY the quotes rollup can't be the full three-state view yet), and
everything the plan already marks out of scope entirely (scheduling,
invoicing, payments, cross-company property history, DIY→business
handoff, a business directory/marketplace).

## Business accounts — Phase 3: the business sets its own price (2026-09-10)

**Not in the original plan doc at all — a new feature request, direct
from the user, that turned out to be a real pricing-model correction
more than an addition.** Through Phase 1/2, a sent quote's bottom-line
price was the real Lowe's/Home Depot material cost
(`calculateEstimate`'s output), just relabeled as a linear-foot rate —
literally PostPlotter's own computed retail cost, handed to the
customer as if it were the contractor's price. The user's ask ("the
business owner sets it by material... pine gets xx per foot... teardown
adds xx per foot") is what the plan's own original framing ("a
contractor can't hand a customer an itemized Lowe's receipt") always
should have meant: the business's OWN sell rate, not this app's
material-cost calculation reformatted. Two scoping questions asked and
answered before building, since both genuinely changed the schema:
rates vary by height as well as material (a 3×2 grid, not 3 numbers),
and the business rate REPLACES the real material cost as the quote
total rather than adding to it as a markup.

**Schema**: `organizationRates` — one row per (organization, material,
height), `ratePerFoot`. A real table, not 6 flat columns on
`organizations` — this app's own fence-material values have already
grown once before (pine / cedar / pine-post-cedar-picket, added
2026-09-03), and a table survives that kind of growth with zero schema
migration, the same reasoning `products` itself already uses
(type/store/material/forHeight as row dimensions). `organizations`
gained a separate `teardownRatePerFoot` (flat, not material/height-
specific — removing an existing fence doesn't depend on what the new
one is made of) and `quotes` gained `includesTeardown` (a boolean
snapshot of whether that flag was applied to THIS quote, since
`totalCost` already has it baked in and the sent-quotes rollup /
customer view both need to say what was actually included, not
recompute it). All three added via the usual raw-SQL-via-`pool`
escape hatch (`script/migrations/2026-09-10-phase3-rates.ts`, RLS
enabled on the new table). Missing = "this business doesn't quote this
material/height yet," never treated as $0 — a project needing an
unset (material, height) combination blocks quote creation with a
specific, actionable message ("Set your rate for Pine at 6 ft on your
Business page...") rather than silently pricing it free or falling
back to material cost the way the DIY estimate's legacy-value handling
does. Deliberately NOT the same fallback behavior — guessing at what a
contractor would charge is a real risk to their money in a way
guessing at DIY material substitution isn't.

**`calculateEstimate` and the real material cost are UNCHANGED and
still used** — just no longer for quote creation. `Editor.tsx`'s
`MaterialEstimates`/`ShoppingList.tsx` (the DIYer's own itemized view)
still show the real Lowe's/Home Depot numbers exactly as before; only
`POST /api/projects/:id/quotes`'s pricing source changed.

**Server** (`server/routes.ts`, `shared/routes.ts`'s new
`api.myOrganization.{getRates,setRates}`): `setRates` is a bulk
upsert-or-delete (`storage.setOrganizationRates`) — the rate editor UI
always submits its whole 3×2 grid at once, and a `null` `ratePerFoot`
for a cell deletes that row rather than storing a zero, matching
"blank = not set" from the schema comment. `POST /api/projects/:id/
quotes` now looks up each fence line's `(material, height)` rate,
sums `rate × length` across all lines, adds
`teardownRatePerFoot × totalLinearFeet` only when the request opts in
AND the business has actually set a teardown rate (`includeTeardown`
is otherwise silently ignored rather than erroring — a stray `true`
from a stale form shouldn't block a send). `getRates` is open to any
member; `setRates` is admin-gated, same pattern as every other
business-profile write.

**A repeat of the exact bug class Phase 2 already found once**:
`storage.getUserOrganizations`'s explicit column-list select needed
`teardownRatePerFoot` added the SAME way `logoData` was forgotten and
then fixed in Phase 2 — caught and fixed proactively this time (with a
comment pointing at the Phase 2 incident) rather than shipping the same
gap a third time. Worth remembering as a standing checklist item any
time `organizations` gains a new column: `getUserOrganizations`'s
select is the one place it has to be added a SECOND time or it never
reaches anything that reads via it.

**Client**: `Business.tsx` gained a `PricingSection` — a 3×2 table
(Pine/Cedar/Pine-Cedar-Picket × 6ft/8ft) of rate inputs plus one
teardown field, admin-editable, read-only display for a plain member,
reusing `MATERIAL_LABELS` from `client/src/lib/estimates.ts` (the same
labels the DIYer-facing badges already use) so this reads as the same
vocabulary, not a second naming scheme. `Editor.tsx`'s `SendQuoteDialog`
gained a "Include teardown of the existing fence ($X/ft)" checkbox,
rendered only when the business has actually set a teardown rate,
unchecked by default (most quotes are a new build). `QuoteView.tsx`
(the public page) shows an "Includes teardown of the existing fence"
line when applicable, and its disclaimer text was corrected from
"Materials cost only — doesn't include labor..." (accurate under the
old Lowe's-cost model, actively WRONG now that the number is the
business's own price, which may already include labor/margin/whatever
they chose) to a generic "this is {business}'s own price, ask them what
it includes."

Verified live end-to-end through the real UI, not just curl: set a
real $28.50/ft Pine-6ft rate and a $5.00/ft teardown rate through
`Business.tsx`'s actual form (confirmed via a direct API read after
saving, not just trusting the UI), sent a real quote with the teardown
checkbox checked through `Editor.tsx`'s actual dialog, and confirmed
the resulting public `QuoteView.tsx` page showed the exact expected
math — 100 ft × $28.50 + 100 ft × $5.00 teardown = $3,350.00 — with the
"Includes teardown" line present. Separately confirmed (before setting
any rate) that sending a quote for an unrated material/height combo
returns the specific blocking message, that clearing a rate back to
blank actually deletes the row (re-blocks a subsequent send, not just
hides it in the UI), that updating an existing rate updates the same
row rather than duplicating it, and that a non-admin member gets a
real 403 from `PUT /api/my-organization/rates`. Test accounts, the
test organization, and its rates were deleted afterward; `npm run
build` re-confirmed clean.

## Business accounts — Phase 4: quote-first editor view + a real letterhead logo (2026-09-10)

Two direct pieces of feedback after using Phase 3's rate sheet for
real: the logo on a sent quote was small (32px) and tucked into the
bottom contact block instead of reading as a letterhead, and the
editor's sidebar only ever showed the DIY materials list — an org
member planning a customer quote had no way to see what they'd
actually be charging without leaving the editor and opening the Send
Quote dialog.

**Logo: large and centered, not small and low.** `QuoteView.tsx`
(the public quote page) moves the logo out of the bottom contact block
and renders it centered at the TOP of the card, capped at
`max-w-[200px] max-h-[200px]` — matching, not exceeding, the real
resolution `Business.tsx`'s upload already resizes to client-side
(`resizeImageToDataUrl`'s `maxDim=200`) before it's ever stored, so
this shows the logo at up to its real stored size rather than
stretching a smaller one past its actual resolution. The old inline
32px copy next to the business name in the contact block is gone —
one prominent placement, not two competing ones.

**Editor sidebar: a real "Customer Quote" view, not just materials.**
`Editor.tsx`'s `MaterialEstimates` gains a toggle — but ONLY for an
org member (`useMyOrganization()`, the same cached query
`SendQuoteTrigger`/`Account.tsx`'s `BusinessCard` already read): a free
or personally-Pro-but-not-in-a-business account still sees exactly the
materials list it always has, no toggle at all. This is a deliberate
narrowing of "if pro" from the literal request — a personally-approved
Pro account with no business has no rate sheet (`organizationRates`
lives on an org, not a user), so a "quote view" for that account would
have nothing to show; gating on real org membership is what "pro"
actually needs to mean here for the toggle to do anything useful.

For an org member, the "Customer Quote" view is the default (set the
FIRST time org membership loads, via a ref-guarded effect — not on
every render — so a manual switch back to "Materials List" sticks
rather than getting silently reset). It shows this business's own
rate-based price (`useQuotePreview`, a new **read-only** query hitting
`GET /api/projects/:id/quote-preview`) — the exact same number sending
a real quote would charge, computed by the exact same function.
Deliberately excludes teardown from the preview total (teardown is
opted into per-quote only inside `SendQuoteDialog`'s own checkbox at
send time — showing it baked into a preview would imply a charge the
business hasn't actually decided to add yet), though the rate is
still surfaced as a note ("+ $X/ft if teardown is included..."). A
project with an unrated (material, height) combination shows the same
honest blocking message a real send would return ("Set your rate for
Cedar at 8 ft..." + a link to `/business`), never a silently-wrong
partial total.

**Real de-duplication, not a second copy of the pricing logic.** The
missing-rate/total-cost math that used to live inline inside
`POST /api/projects/:id/quotes` moved into a new
`server/quotePricing.ts` (`calculateQuotePricing`), used by BOTH that
route and the new preview route — the number a member sees in their
sidebar can never drift from what a real send actually charges, since
both paths call the identical function. `MATERIAL_LABELS` (for naming
a missing material in plain English) moved into that same file for the
same reason, out of `server/routes.ts`.

Verified live end-to-end: confirmed via `GET .../quote-preview` and
then the real rendered sidebar that a rated project shows the exact
right customer price and $/ft; added a second fence line in an
UNrated material/height and confirmed the sidebar correctly switched to
the blocking "Set your rate..." message (not a wrong partial total,
even though the raw API response's own `totalCost` field is a partial
sum under the hood — the client keys off `missingRates.length`, never
displays that field when any are missing); toggled between "Customer
Quote" and "Materials List" both directions and confirmed each showed
its own genuinely different, correct numbers (a rate-based $3,900 vs.
Lowe's real $1,933.94 for the same line); confirmed the letterhead logo
renders at its real stored resolution, centered, on a real sent
quote's public page. Test data deleted afterward; `npm run build`
re-confirmed clean.

## Business accounts — Phase 5: a plan diagram on the quote (2026-09-10)

Direct request: reuse "the same diagram from the property page list"
(`PlanThumbnail`/`buildPlanPreview`, already shared by `Properties.tsx`
and `PropertyOverview.tsx`) on a sent quote, linking to a bigger,
still no-login "view only version." One real scoping question settled
before building: does that view-only page show a bigger version of
the SAME abstract diagram, or the real interactive satellite map
read-only? Went with the former — a bigger render of the identical
diagram, not a new capability (a stripped-down public
`MapEditorComponent` was the meaningfully bigger alternative,
explicitly deferred).

**The real gap**: `GET /api/quotes/public/:token` never returned any
geometry at all — deliberately minimal through Phase 1–4 (just
branding + totals). It now also returns each fence line's
`coordinates`/`gates`, exactly the shape `PlanThumbnail` already
expects — no new transformation needed client-side. Reads the
project's **current** fence lines via `storage.getProjectWithLines
(quote.projectId)`, not a per-quote snapshot the way price/branding
are — a real, deliberate tradeoff: snapshotting geometry too would
mean a new schema shape (a coordinates array or a whole quote-scoped
fence-line table) for a diagram that essentially never changes once a
customer's actually been quoted. If a business genuinely redraws a
project after sending, the diagram simply reflects that — same
"derive, don't duplicate" spirit gate rendering already uses
elsewhere, just applied one level up. Verified live: deleted the fence
line behind an already-sent quote and confirmed the quote page
degrades cleanly (the "View fence plan" link disappears entirely,
price/branding still correct) rather than crashing or showing a
broken diagram.

**One fetch, shared.** `usePublicQuote` (moved out of `QuoteView.tsx`
and into `use-projects.ts` so a second page could use it) keeps the
same query key for a given token — navigating from the quote to its
plan page is a cache hit, not a second network round trip for
identical data.

**New `QuotePlanView.tsx`** at `/quotes/:token/plan` — same token, same
`AuthLayout` shell as `QuoteView.tsx`, a bigger frame around the exact
same `PlanThumbnail`, total length and gate count alongside it (data
already on hand, not derived from the diagram itself), a "Back to
quote" link, and an honest disclaimer that this is a rough shape
diagram, not the real satellite view it was actually planned on —
matching this app's established discipline of never letting a
simplified illustration be mistaken for the real, to-scale thing.

Verified live end-to-end: confirmed the public API response actually
carries real fence-line coordinates for a sent quote; the inline
diagram on `QuoteView.tsx` renders the real drawn shape (a real 3-point
L-shaped test line, not a placeholder); clicking through to
`/quotes/:token/plan` shows a correctly bigger version of the same
diagram with the right total length and gate count; and the
already-tested empty-geometry case above. Test data deleted
afterward; `npm run build` re-confirmed clean.

**Follow-up, same day: `/quotes/:token/plan` upgraded from a bigger
diagram to the REAL interactive map.** Direct follow-up ask — the
abstract diagram above wasn't enough; the customer should land on the
actual satellite view with their actual fence line drawn on it,
read-only. Same route, same link from `QuoteView.tsx`, only the
destination changed.

**No stripped-down clone of `MapEditorComponent` was needed.** Every
real edit affordance in it (dragging a point, the hover delete-point/
square-corner buttons, gate placement) is already gated behind
`isEditing`/`editingLine` matching a specific line — see `FenceLine`'s
own render logic. Passing `editingLine={null}` and leaving every
mutation callback at its default no-op means NOTHING in there ever
turns on; what's left is exactly a real, pannable/zoomable, non-
editable map with the actual line/gates rendered via `existingLines`
(the same `{id, coordinates, gates}` shape Phase 5's diagram version
already fetched — the server route just needed `gates[].type` added,
which `GateMarker` needs to size a single vs. double gate's span, plus
`name`/`length` for display).

**The one thing that DIDN'T become correct for free**: the map's
persistent bottom status bar has a hardcoded fallback message,
`"Select a line to edit or create a new one"` — written for an editing
context (a sidebar to select a line into, a drawing flow to start)
that genuinely doesn't exist on this page. Fixed with a new, narrowly-
scoped `readOnly?: boolean` prop on `MapEditorComponent` that changes
ONLY that one string (to `"Viewing only — pan and zoom to look
around"`) — not a broader read-only mode, since nothing else needed
one. Existing call sites (`Editor.tsx`) are unaffected — the prop
defaults to `false`.

**Two more deliberate choices, stated explicitly rather than left
implicit**: `isPro` is hardcoded `false` for this view regardless of
the sending business's real plan — this is the one page in the entire
app a stranger can open with no login and no rate limit of its own, so
it never requests Mapbox tiles, only the free Esri stack, keeping an
anonymous public page from being able to run up a business's (or the
platform's) paid Mapbox usage. And a small "View only" badge card
(business name, total length, gate count) floats over the map — the
one thing this page adds beyond a bare `MapEditorComponent`, so a
customer arriving with zero context doesn't wonder whether they can
click around and change something.

Verified live: registered a fresh test business, drew a real 3-point
fence line and placed a real gate on it, sent a quote, and confirmed
`/quotes/:token/plan` renders the actual satellite imagery with the
real line, point markers, real per-segment distance tooltips, and the
gate marker all present — and, critically, that
`.leaflet-marker-draggable` matches zero elements on the page,
confirming dragging is genuinely disabled, not just visually
suggested to be. Test data deleted afterward; `npm run build`
re-confirmed clean.

**Second follow-up, 2026-09-11: the "View only" badge card overlapped
Leaflet's own zoom control.** Reported with a screenshot — the card
sat `top-4 left-4`, the exact corner Leaflet renders its default `+`/
`-` zoom buttons in by default, so the two collided. One-line fix:
moved the card to `top-4 right-4`, leaving the zoom control the only
thing in the top-left corner. Verified live with a real quote/plan
page: the card now sits fully clear of the zoom control at any
viewport width tested.

**Third follow-up, 2026-09-14: that same badge now collided with the
map's OWN status pill instead.** Reported with a screenshot — this
page's `readOnly` mode gives `MapEditorComponent`'s top-center status
pill (`absolute top-4 left-1/2 -translate-x-1/2 z-40`) its own long
message, "Viewing only — pan and zoom to look around," which wraps to
two lines and, at plenty of ordinary viewport widths, reaches far
enough right to overlap the badge's `top-4 right-4` spot from the fix
above — and the pill's `z-40` beats the badge's `z-30` outright, so it
visually cut straight through the badge's text instead of sitting
beside it. Moved the badge to `bottom-4 left-4` instead of nudging
z-index or width — the one corner nothing else on this specific
read-only page ever claims: zoom controls are top-left, the pill is
top-center, and `MapEditorComponent`'s own "Show property line" button
(for a Mississippi property) is bottom-RIGHT. Verified live with a
real sent quote (a real 3-point line, two segments) at both a narrow
and a 1280px-wide viewport: the pill and badge no longer touch at
either width. `npm run check` and `npm run build` both clean; test
account/org/property deleted afterward.

## Scheduling MVP — slice 1: accept a quote, then pick up the phone (2026-09-16)

First piece of a real scheduling feature, worked out in conversation
before any code changed. The actual product question was how to avoid
building a shared-calendar-availability tool (real, ongoing maintenance
burden — timezone-aware slots, calendar sync, conflict detection) for
something that hasn't been validated as wanted yet. Landed on the
smallest version that's still a real mechanism, not a placeholder:
**accept a quote, then the business calls the customer** — no in-app
date proposal, no calendar, no availability model. That bigger
"business proposes dates, customer picks one, business confirms" flow
was discussed and deliberately deferred — worth building once it's
clear businesses actually want scheduling in-app rather than just
texting the customer once they have a phone number in hand.

**Two new nullable columns on the existing `quotes` table** (additive
raw-SQL escape hatch, `script/migrations/2026-09-16-quote-accept.ts`):
`customerPhone` (optional, unlike the existing required `customerEmail`
— a quote can still be sent and accepted with nothing to dial) and
`acceptedAt` (set once, by the customer; doubles as both the yes/no
flag and the "when," so no separate boolean was needed). `projects.status`
gained a third value, `"scheduled"` — `text`'s `enum` option is
TS-only (see "Database migrations"), so this needed no ALTER TABLE.
Same manual-only honesty caveat as the `in-progress`/`completed` values
this app already dropped once (see "Project status: simplified" right
below this section): the app has no way to observe that a business
actually called the customer and agreed a date, so `scheduled` is set
by a human clicking "Mark as Scheduled," never inferred.

**The accept route is the second no-login endpoint in this app**
(`POST /api/quotes/public/:token/accept`, alongside the existing
`getPublic`) — same token-is-the-access-control shape, and deliberately
idempotent: accepting an already-accepted quote just returns the
existing `acceptedAt` rather than erroring, since there's no real harm
in a double-click or a reloaded page. The actual point of the route
isn't the timestamp — it's the email fired on the real transition
(guarded so a repeat/idempotent call sends nothing twice), reusing the
existing Resend `sendEmail` plumbing to notify every member of the
business's org with the customer's name/email/phone and a nudge to
mark it scheduled once they've called. New `quote_accepted` event type,
logged with no `userId` (there's no account on the customer's side of
this request) — same convention as any other guest-triggered event.

**A real interaction bug caught live while testing this, not
hypothetical**: `POST /api/projects/:id/quotes` has set a project's
status to `"quoting"` unconditionally since the 2026-09-13 status
simplification — harmless when `"quoting"` was the only thing sending
a quote could ever trigger (a second quote just re-set the same value).
Adding `"scheduled"` broke that assumption silently: sending a SECOND
quote off an already-`scheduled` project (a real case — re-quoting
after a change) reverted its status straight back to `"quoting"`,
clobbering real progress the business had already marked by hand.
Reproduced live (marked a project scheduled, sent another quote off the
same project, watched its status flip back), then fixed by guarding the
auto-set to only fire when the project's CURRENT status is
`"planning"` — it can move a project out of planning, but never
un-schedule one.

**Client side**: `Editor.tsx`'s `SendQuoteDialog` gained a "Customer
phone (optional)" field alongside the existing name/email inputs, with
a one-line explanation of what it's actually for ("we'll email you this
so you can call to schedule"). `QuoteView.tsx` (the public, no-login
page) gained the literal "Accept This Quote" button — the whole
feature, from a customer's perspective — which flips to a confirmation
card ("You accepted this quote... will reach out to schedule the
work") once `acceptedAt` is set; that field comes back from the server
on every load, not just local mutation state, so reopening the link
later still shows the accepted state correctly. `Business.tsx`'s Sent
Quotes table gained a Status column (Awaiting response / Accepted +
"Mark as Scheduled" / Scheduled) and the customer's phone as a `tel:`
link next to their email — the CardDescription's stale "just 'sent' for
now" language was updated since accepted-tracking is real now (viewed-
tracking still isn't). `projectStatus.ts`'s label/color maps gained
`scheduled` alongside the existing two values, same "display label,
not the stored value" pattern as `MATERIAL_LABELS`.

Verified live end-to-end via a real curl sequence plus the actual UI
(not just typechecking): registered a throwaway business owner + admin,
created a real org, drew a real fence line, set a real per-foot rate,
and sent a quote with a customer phone attached — confirmed the phone
snapshotted onto the quote correctly; opened the real public quote
page in the browser and clicked "Accept This Quote," confirming the
UI swapped to the accepted confirmation and the server logged exactly
one notification email (a second `accept` call produced zero
additional emails, confirming the idempotency guard); marked the
project "Scheduled" from `Business.tsx`'s real UI and confirmed the
badge updated; reproduced the quoting-downgrade bug above, fixed it,
and confirmed a third quote sent off the same project left it at
"Scheduled" rather than reverting it. `npm run check` and `npm run
build` both clean; test accounts, org, and property deleted afterward.

**Deliberately not part of this slice**: any in-app date proposal or
picker, a shared calendar or availability model of any kind, and
tracking whether the business actually followed through on the call
(there's no "did you call them yet" state — only "accepted" and the
manual "scheduled" the business sets themselves). All explicitly
deferred pending real signal that businesses want scheduling to live
inside the app at all, not on the phone.

**Where the phone number actually comes from — corrected same day,
before this ever reached a real user.** The version above put the
phone field on the BUSINESS's Send Quote form and had the customer's
accept action pre-fill from it. Direct pushback caught two real
problems with that: the business isn't guaranteed to know the
customer's number at send time (all the send form actually requires is
an email, since that's the one channel guaranteed to exist), and
pre-filling it on the accept page would mean the public, no-login
`getPublic` response has to return the number — exposing it to
anyone holding the link, not just the actual customer, which is a
real PII leak this app doesn't take on anywhere else (a quote's price
and business branding are meant to be link-shareable; a phone number
isn't).

Fixed by moving the real capture to the accept action itself:
`QuoteView.tsx` now has its own phone input (always blank, never
pre-filled from anything), required before "Accept This Quote"
enables — same disabled-until-valid pattern `SendQuoteDialog` already
uses for its own email field. `POST /api/quotes/public/:token/accept`
takes `customerPhone` as required input and `storage.markQuoteAccepted`
overwrites `quotes.customerPhone` with whatever the customer just
typed — the customer-confirmed number always wins over whatever the
business may have guessed. The business's own Send Quote form KEEPS
its optional phone field, but it's no longer claimed to do anything
automated (the old copy — "we'll email you this so you can call to
schedule" — was simply wrong once this changed) — it's now honestly
just a convenience for the business's own Sent Quotes list if they
already happen to know the number (e.g. the customer called their
office first), never shown to the customer and never read back out
through the public route in either direction.

Verified live: `POST .../accept` with an empty or missing
`customerPhone` correctly 400s ("Phone number is required"); the
public `GET .../public/:token` response carries no phone field at all,
before OR after acceptance; a real accept through the actual UI (typed
a number into the new input, clicked the now-enabled button) produced
a notification email containing exactly the number just typed, not
whatever the business may have entered at send time. `npm run check`
and `npm run build` both clean; test accounts/org/property deleted
afterward.

## Project status: simplified, and finally wired up for real (2026-09-13)

Direct feedback prompted a real finding, not just a request: every
project has shown a "planning" status badge since the Property/Project
restructure (`planning | quoting | in-progress | completed`,
`shared/schema.ts`), and `PropertyOverview.tsx`/`Properties.tsx` had
color-coded badge styling ready for all four — but **nothing anywhere
ever set a project past `"planning"`**. It was hardcoded at creation
(`server/routes.ts`) with no route or UI to change it afterward, so
every project in the database was stuck at "planning" forever, by
omission, not by design.

**The real design question wasn't "add a status picker" — it was which
transitions the app can actually know about vs. which only a human
could ever tell it.** `in-progress`/`completed` describe PHYSICAL
construction progress this app has no way to observe (no "I started
building" signal exists anywhere), so a manual picker for those would
just be a second, unenforced honor-system field — not worth the UI. By
contrast, "quoting" describes something the app already knows the
instant it happens: a quote got sent. Direct user decision, matching
that reasoning: drop `in-progress`/`completed` entirely (enum narrowed
to `["planning", "quoting"]` — `text`'s `enum` option is TS-only, see
"Database migrations" below, so narrowing needed no `ALTER TABLE`; a
stray old value can't exist since nothing ever wrote one), and stop
showing status to DIY accounts at all — it's only ever meaningful for a
real business project, since only an org member can ever send a quote
(`routes.ts`'s "Sending a quote requires being part of a business..."
check) and a DIY project can now never be anything but "planning."

**`quoting` is now set automatically, not by hand.**
`POST /api/projects/:id/quotes` calls `storage.updateProject(projectId,
{ status: "quoting" })` right after the quote itself is created — a
project can never drift out of sync with "did we actually quote this,"
since it's a side effect of the one real event that means that, not a
field someone has to remember to update. No route exists to set status
any other way; there's nothing left for a human to manually pick.

**Client-side, status only renders for a real org member** — the same
`useMyOrganization()` gate `Editor.tsx`'s "Customer Quote" toggle
already uses (see Phase 4 above), not the broader `isPro` flag, since a
personally-approved Pro account with no business membership can never
send a quote either and would otherwise be shown a status stuck at
"Planning" forever, same dead-end as before. `Properties.tsx`'s card
badge and `PropertyOverview.tsx`'s two project-row components
(`FenceProjectRow`/`LawnCareProjectRow`) all gained this gate; a
multi-project property's project-COUNT badge is unaffected (unlike a
status, a count is real structural information regardless of account
type). New `client/src/lib/projectStatus.ts` holds the shared
`STATUS_LABELS` (raw `"quoting"` → shown "Quote Sent" — a display-label
map, not a stored-value rename, same pattern as `MATERIAL_LABELS`, so
no data migration for a wording change) and two color-class maps (flat,
for `PropertyOverview.tsx`'s badges; translucent, for `Properties.tsx`'s
cards floating over a photo) — pulled out of each page's own local
`STATUS_BADGE` constant, which had already drifted inconsistent between
the two files (amber vs. blue for the same "quoting" status) before
this pass unified them. Admin's own views
(`AdminUserDetail.tsx`/`Admin.tsx`) still show the raw status
regardless of org membership — an internal diagnostic view, not
DIYer-facing messaging, so it wasn't in scope for the "remove it for
DIYers" ask.

Verified live end-to-end: a fresh DIY account's property/project rows
render with zero status text anywhere (checked via `innerText`, not
just eyeballing); granted the same account a real test org and a rate,
drew a fence line, and confirmed sending a real quote flipped the
project's status to `"quoting"` server-side *and* the UI immediately
showed "Quote Sent" on both `Properties.tsx`'s card and
`PropertyOverview.tsx`'s row, in the correct blue. `npm run check` and
`npm run build` both clean; test account/org deleted afterward.

## Editor sidebar: the "Property Details" tab is gone (2026-09-13)

Direct feedback: the "Fence Lines" / "Property Details" toggle atop
`Editor.tsx`'s docked sidebar was putting too much emphasis on
information that's rarely useful mid-edit — the property's own
name/address (already visible right above, in the sidebar's own
header) plus the current project's name and status. Removed the toggle
and the "Property Details" tab's content entirely, not just hidden —
"Fence Lines" is now the sidebar's only view, so the `Tabs`/`TabsList`/
`TabsTrigger`/`TabsContent` wrapper came out too (that import is now
unused and was dropped). Nothing else about the sidebar changed; the
Fence Lines content renders exactly as it did before, just without a
tab bar sitting above it doing nothing once there's only one option.

Verified live: a real project with a drawn line renders the docked
sidebar with "N Lines Defined" directly at the top — no tab row, and
`document.body.innerText` confirms "Property Details" doesn't appear
anywhere on the page. `npm run check` and `npm run build` both clean.

## Map editor discoverability, part one — hover, the status pill, and a real drag handle (2026-09-13)

A four-part discussion (existing-line selection isn't obvious, dragging
a point isn't obvious, the "Editing Line" card doesn't fill its column,
and a wanted "click an endpoint to add a post" feature) — the last two
deliberately deferred. This is the first two, done together since both
are "teach a standard-feeling gesture" problems, the same category this
app already has a real pattern for (cursor change + status-pill text +
a one-time visual cue — see "First-fence-line onboarding clarity"
above), as opposed to "non-standard action" problems (gate placement,
square-corner) which get an explicit button + map-mode treatment
instead. Both changes are in `MapEditorComponent.tsx`.

**1. An unselected line now highlights on hover.** Previously a plain
blue `Polyline` had zero affordance beyond a click handler — nothing
signaled it was interactive until you happened to click it.
`FenceLine` gained one `isHovered` boolean (not per-segment — hovering
ANY segment highlights the whole line, since the several segments
read as one clickable fence, not independent pieces), applied as a
`weight + 3` bump on `mouseover`/`mouseout`, gated to `!isEditing` so
it never touches the already-unambiguous orange editing render.
Deliberately just a weight bump, not a color change — Leaflet
Polylines have no built-in glow/halo, and a second, wider "shadow"
polyline per segment was judged more complexity than this needed.

**2. The status pill moved from a small bottom-left corner to a larger
top-center one, sharing a stack with the geocode-failure banner.**
Direct feedback that the instructions ("Select a line to edit...",
"Drag points to edit the line...") were easy to lose track of tucked
in a corner. The geocode banner already lived at top-center
(`absolute top-4 left-1/2 -translate-x-1/2`) — rather than
hand-tuning a second, independently-positioned element to not overlap
it (fragile the moment either one's height changes), both now share
ONE wrapper (`flex flex-col items-center gap-3`) so they stack
correctly regardless of message length, with zero pixel math. The
wrapper deliberately has no fixed/full width (sized to its widest
child, itself capped at `max-w-md`) — a naive `inset-x-0` span would
have blocked map clicks across the whole horizontal band it occupied,
requiring a `pointer-events-none`/`-auto` dance this avoids entirely.
The pill itself grew (`px-5 py-3 text-sm`, up from `px-3 py-1.5
text-xs`) and switched from `bg-background/80` to the same
`bg-panel/95` treatment every other floating card in this file
already uses, for visual consistency now that it sits in the same
stack as one of them.

**3. A real drag-handle marker, replacing a CSS filter on the same
pin image.** The "editing" marker used to be `defaultIcon` with a
`.leaflet-edit-marker { filter: hue-rotate(120deg) }` rule — a
recolor, not a reshape, so nothing about it actually read as
"draggable" beyond a slightly different blue. New `dragHandleIcon`: a
small navy circle (`hsl(var(--primary))`) with Lucide's exact `Move`
glyph in white — same "confirmed exact glyph" discipline as
`deletePointIcon`/`squareCornerIcon` — plus a real `cursor: grab`
(`grabbing` mid-drag), needing `!important` for the same reason the
crosshair-while-drawing cursor does (Leaflet sets cursor directly on
interactive/draggable elements). Deliberately kept the SAME
`iconSize`/`iconAnchor` as `defaultIcon` (25×41, tip at `[12,41]`) —
the circle sits at the bottom of that same box rather than being
centered in a smaller one, so `deletePointIcon`/`squareCornerIcon`'s
own offsets and the shared point-number `Tooltip`'s offset, all tuned
relative to that exact tip position, needed zero recalculation.

**A real, pre-existing bug found while verifying this, not caused by
it — though the new icon is what made it visible.** The line currently
being edited was rendering TWICE: the plain, non-draggable blue copy
from `existingLines.map()` (previously only its gates were suppressed,
via `gates={line.id === editingLine?.id ? [] : ...}`) sat fully
underneath the separate orange `isEditing` `FenceLine` at the exact
same coordinates. The old `defaultIcon`/`editIcon` were similar-enough
blue pins that this z-fighting was invisible; Leaflet assigns marker
z-index by screen Y position, not render order, so which of the two
identical-position copies actually ended up on top — and therefore
which one actually received clicks and drags — was arbitrary per
point, confirmed live (one point visibly showed the OLD plain pin
while its siblings showed the new circle). Fixed at the root:
`existingLines.filter(line => line.id !== editingLine?.id).map(...)`
skips the currently-editing line entirely instead of only hiding its
gates — the orange overlay already renders that exact line in full,
so the underlying copy was always fully redundant, just not visibly
so until now.

**A real verification gotcha, worth recording**: scripting a Leaflet
marker drag via synthetic `MouseEvent`s or the browser tool's own
`left_click_drag` proved unreliable in this environment — several
careful attempts (correct button/which/buttons properties, precise
coordinate-scale math) either did nothing or, worse, silently grabbed
the MAP background instead of the small marker (confirmed by ALL
markers shifting by an identical delta — a pan, not a point move).
The fix wasn't a different event recipe: it was getting a big enough,
well-centered target to begin with. Reaching into the page for the
live Leaflet map instance (walking the React fiber tree from
`.leaflet-container` for an object exposing `setView`/`getCenter`) and
calling `map.setView([exact lat, exact lng], 20)` to center hard on
the specific point turned a ~14px screenshot-space target into one
covering a large fraction of the map — after that, both the scripted
`MouseEvent` sequence and a plain `left_click_drag` worked
immediately, confirmed by the segment length recomputing, a "Fence
line updated" toast, and (checked separately) a real `PUT` request.
Worth remembering: a failed automated drag in this environment is not
proof the app is broken — check whether the target was actually big
enough to reliably hit first.

Verified live end-to-end: hovering a segment increases every segment's
`stroke-width` from 3 to 6 (checked directly via the SVG attribute,
not just eyeballed); the pill renders large and top-center with zero
overlap against a real geocode-failure banner triggered at the same
time; the drag-handle circle renders correctly (navy, white glyph,
`cursor: grab` confirmed via computed style) once the duplicate-render
bug above was fixed, and a real drag (via the `setView`-assisted
technique) moved a point, recomputed its segment's length, and saved
via the normal auto-save-on-drag path. Zero console errors on a fresh
tab (a same-tab stale-console replay of an unrelated old error was
reproduced and dismissed per this file's own documented gotcha, then
confirmed absent on a fresh tab). `npm run check` and `npm run build`
both clean; test account/property deleted afterward.

Still open, by design: item 3 (the "Editing Line" card doesn't fill
its docked column — the fix is known, just deferred) and item 4 (an
explicit "+ Extend from Start/End" button pair in `EditFenceLineCard`,
replacing the current bare, ambiguous click-an-endpoint trigger).

## Map editor discoverability, part two — a wider click target, and staying in edit mode across a drag (2026-09-14)

Two more direct pieces of feedback, both in the same "make the map
editor's real behavior match what it looks like it should do" vein as
part one above.

**1. Selecting a line required an unreasonably precise click.** A
Leaflet SVG `Polyline`'s click target is exactly as wide as its
rendered stroke — 3px here — so clicking a line to select it meant
landing within about 1.5px of the actual path. Fixed with a standard
Leaflet technique rather than just thickening the visible line (which
would've changed how it looks at rest, not just how forgiving it is to
click): each segment now renders an INVISIBLE second `Polyline` at the
same position with `weight: 20, opacity: 0`, carrying every event
handler (click, hover, and the placing-a-gate segment click), while
the visible line (now `interactive={false}`) is purely decorative.
`opacity: 0` still receives pointer events — Leaflet doesn't set
`pointer-events: none` on interactive layers — so this is a real ~20px
hit band, invisible but fully clickable. Verified live: a click 9px
from the actual rendered line (six times the old ~1.5px tolerance)
correctly selects it.

**2. Moving a point exited edit mode, every time.** Reported as "it
resets the line and goes back to being uneditable" — real and
reproducible: `handleUpdateLine` (`Editor.tsx`) is the ONE function
both the auto-save-on-every-tweak call sites (drag a point, delete a
point, square a corner — none of which have a separate "save" step)
AND the explicit "Save Changes" button call, and it unconditionally
exited editing (`setSelectedLineId(null)`, `setUiState("SIDEBAR")`,
a toast) on every successful save regardless of which kind it was.
Dragging one point meant getting kicked back to the line list and
having to re-click the line to adjust another point.

Fixed with one new parameter: `handleUpdateLine(line, exitAfterSave =
false)`. Every auto-save call site (`MapEditorComponent`'s
`onPointDragEnd`/`onSquareCorner`, `handleDeletePoint`) already calls
it with just one argument, so they now default to staying in edit
mode — persisting the change, but never leaving. Only
`EditFenceLineCard`'s "Save Changes" button passes `true`, since
that's the one moment that's actually supposed to mean "I'm done."
The success toast is now conditional on `exitAfterSave` too — firing
one on every single drag would've read as noise once the line stays
open for more edits; staying in edit mode is itself the signal that
nothing's final yet.

**A real verification lesson, worth recording alongside part one's**:
scripting a Leaflet marker drag through to a full commit stayed
inconsistent in this environment even with the `setView`-centering
technique part one found — sometimes the visual drag tracked correctly
but the server commit never fired, seemingly at random. Rather than
keep chasing that specific flakiness, verification split into two
reliable, independent checks instead: (a) `exitAfterSave` defaulting
`false` was confirmed directly by reading every auto-save call site
(none pass a second argument), and by observing editing stay open
across several drag attempts regardless of whether that particular
drag's commit actually landed; (b) the "Save Changes" button path was
verified with a plain click (far more reliable to simulate than a
drag) — confirmed a real `PUT /api/fence-lines/:id → 200 OK`, then a
direct read of the panel's rendered text confirming it swapped back to
the sidebar view. Between the two, both branches of the new
conditional are independently confirmed even though a single, clean
drag-to-commit-while-staying-open run couldn't be reproduced on
demand. Also re-encountered this file's own documented stale-console-
replay gotcha TWICE while chasing what first looked like a real crash
(`Cannot read properties of undefined (reading 'baseVal')`, complete
with a component stack trace) — both times a genuinely fresh tab
showed zero errors, confirming it was replayed old noise, not a
regression.

`npm run check` and `npm run build` both clean; test account/property
deleted afterward.

## Map editor discoverability, part three — badge spacing, select instead of hover, plain-language copy (2026-09-14)

Direct follow-up, same day as part two, after actually using the new
drag handle: the delete/square-corner badges sometimes overlapped it,
and a real concept of "selecting a point" was requested — hover should
reveal a drag target, not a delete button.

**1. Badge anchors widened to clear the drag handle's real
footprint.** `deletePointIcon`/`squareCornerIcon`'s offsets
(`[-4,38]`/`[30,38]`) were tuned against the OLD teardrop pin's shape
and never revisited when `dragHandleIcon` (part one, above) replaced
it with a wider, differently-anchored circle — the two genuinely
overlapped in a real corner region, confirmed by working out both
icons' actual pixel footprints relative to the point rather than
eyeballing it. New anchors (`[-18,52]`/`[42,52]`) push each badge
further out along both axes, leaving a real multi-pixel gap instead of
sitting flush.

**2. Delete/square-corner badges now appear on a CLICK selection, not
a hover.** Hover fought the drag handle directly: reaching for the
handle meant the cursor passed over the point first, which could
flicker the badges in and out right as you were trying to grab
something else. New `selectedIdx` state (replacing `hoveredIdx`
entirely — grep confirms nothing else referenced it) is set by
clicking a point; it stays selected (badges showing) until you click
that same point again (toggle off) or a different point (moves
selection) — no more disappearing the instant the cursor drifts.
Deleting a point also clears the selection afterward (the point it
referred to no longer exists); squaring a corner leaves it selected,
since the point itself is unchanged.

**A real visual gap this surfaced**: with badges appearing on a
deliberate click rather than a transient hover, there was no visual
answer to "which point is currently selected" beyond the badges
themselves floating nearby. New `dragHandleIconSelected` — the same
circle, with a `hsl(var(--accent))` ring added via `box-shadow` (no
anchor recalculation needed; box-shadow doesn't affect layout) —
swapped in via `icon={isEditing ? (selectedIdx === idx ?
dragHandleIconSelected : dragHandleIcon) : defaultIcon}`. Confirmed
live via computed style that the ring resolves to a real accent color,
not a bare `var()` silently dropping to transparent (this file's own
recurring token-usage bug class — see the Brand section).

**A real, minor rough edge this change surfaced on its own, fixed in
the same pass**: clicking an ENDPOINT still fires the existing (and
already-flagged, deferred — see part one's "still open" item 4)
`onEndpointClick` → extend-mode trigger, unchanged. Selecting that same
endpoint on the same click meant a delete badge could sit right on a
point while the whole map had switched into "click anywhere to extend
the line" mode — a real point of clutter, not a hypothetical one
(reproduced live: `Finish Extending` showing at the same time as a
delete badge on the endpoint that triggered it). Fixed by threading a
new `isExtending` prop into the editingLine's own `FenceLine` render
only, suppressing both badges whenever it's true — confirmed live that
triggering extend on an endpoint now shows zero stray badges, and that
a normal interior-point selection elsewhere is unaffected.

**3. Plain-language instruction copy.** Two status-pill rewrites,
both naming the actual action instead of an abstract verb:
"Select a line to edit or create a new one" → "Click a fence line to
select and edit it, or draw a new one" (says HOW, not just what);
"Drag points to edit the line or click an endpoint to extend" →
"Drag a point to move it, click one for more options, or click an
endpoint to extend the line" (now also names the new click-to-select
behavior, not just drag and extend).

Verified live end-to-end: hovering a point no longer reveals either
badge (checked directly — marker count stays at just the line's own
drag handles); clicking one brings the count up by exactly the right
number (1 for an endpoint — delete only; 2 for an interior point —
delete and square-corner) and applies the accent-ringed selected icon;
clicking a different point moves the selection cleanly; both rewritten
pill messages render correctly. Zero console errors on a fresh tab —
re-hit this file's own stale-console-replay gotcha (a full React
component-stack error, `Cannot read properties of undefined (reading
'baseVal')`) a third time this week chasing what first looked like a
real regression, confirmed absent on a genuinely fresh tab both times.
`npm run check` and `npm run build` both clean; test account/property
deleted afterward.

## Map editor discoverability, part four — the "Editing Line" card finally fills its column (2026-09-14)

Closes the last item from the original four-part discussion (parts
one through three, above) — deliberately deferred until now.
`EditFenceLineCard`'s outer `Card` was `w-full max-w-md` (448px cap,
no centering), but this card is ONLY ever rendered inside `Editor.tsx`'s
docked panel (`isPanelDocked` is always true whenever `uiState` is
`"EDITING"` — the floating/undocked branch can't reach this state at
all), which is 480px/560px wide. At the wider breakpoint this left a
real, uneven, uncentered gap on the right — the cap never served an
actual purpose here since there was never a second, narrower context
for it to apply to. Fix: dropped `max-w-md` entirely, so the card
fills its column exactly like `EditorSidebar`'s own fence-line list
cards already do (which never had this constraint in the first place).

**A real, self-inflicted crash caught immediately, not shipped**:
the first attempt at this fix left a bare `{/* comment */}` as the
literal first thing inside `return (...)`, outside any enclosing JSX
element — valid-*looking* but actually invalid syntax (a JSX comment
only parses as a child of a surrounding element, not as a standalone
expression). This didn't just fail to compile — it took the whole
local dev server process down (`exited with code 1`), confirmed via
`preview_logs` showing a real Babel parse error at the exact line.
Moved the explanation to a plain `//` comment above `return (`
instead (safe anywhere), restarted the dev server, and re-verified
clean from there.

Verified live: entering edit mode on a real line and measuring the
card's actual rendered width against its container confirms it now
fills the column (527px inside a 560px panel, the ~33px gap being
exactly the panel's own padding) instead of stopping short at 448px;
confirmed visually via screenshot that both edges now sit flush with
even padding, matching the rest of the docked sidebar's own cards.
Zero console errors on a fresh tab. `npm run check` and `npm run
build` both clean; test account/property deleted afterward.

With this, all four items from the original map-editor-discoverability
discussion are resolved except the one explicitly skipped by the user
(extending a line via an ambiguous endpoint click, still using its
original, unredesigned trigger — see part three's own note on this).

## Map editor discoverability, part five — the real gap behind "hidden on mobile" (2026-09-14)

Direct report, worded as a copy complaint but pointing at a real
structural gap underneath: "the text says 'click a fence line... or
draw a new one' but you can't click on the map until you click
'create a fence [line],' which is hidden on the mobile screen."

**The real bug: the one button that starts drawing at all was never
visible on the map itself, on any device.** `NewProjectInstructions`
("Create a Fence Line") only ever rendered through Editor.tsx's
desktop-only floating wrapper (`hidden md:block`) or, after the
mobile-Sheet fix earlier this same day, inside the "Open project
menu" Sheet — reachable on mobile, but still not something a
first-time user sees without already knowing to tap the hamburger
first. `MapEditorComponent` already has an established, working
pattern for exactly this shape of prompt — its own `isDrawing` card
("New Fence Line," total length, Save/Cancel) has rendered directly
on the map, cross-platform, since the very first pass on this feature.
INSTRUCTIONS state just never got the same treatment.

Fixed by giving `MapEditorComponent` a new optional `onStartDrawing`
prop and its own "Create your first fence line" card — same
position/sizing/mobile treatment as the `isDrawing` card immediately
above it in the file, gated on `existingLines.length === 0 &&
!isDrawing && !editingLine && !readOnly && onStartDrawing` (a new
`showingStartPrompt` const, reused by both this card and the pill fix
below). It's now visible on the map itself on EVERY device, not just
reachable via a menu. Editor.tsx's desktop-only wrapper now skips
rendering for `uiState === "INSTRUCTIONS"` specifically — leaving it
active there too would have stacked an identical, fully-obscured
duplicate underneath the new card at the same `right-4` spot (confirmed
by inspecting both elements' positioning before deciding this, not
assumed) — while the mobile Sheet still routes through the same
`RightPanel` as before, now just a secondary, no-longer-only way to
reach the same action.

**A real overlap this introduced, caught live before shipping — not
after.** On mobile, the new card is full-width (`left-4 right-4`) at
`top-4`, directly under the ALSO-`top-4`, horizontally-centered status
pill — first attempt showed the pill painting straight over the
card's own title, cutting "Create your first fence line" down to
"Crea" (same z-40, later in the DOM, so it always won the paint
order). Fixed by suppressing the pill specifically when
`isMobile && showingStartPrompt` — the card's own text already says
everything the pill would, so nothing is lost, and on desktop the two
never touch anyway since the card sits in a side corner instead of
centered. (The `isDrawing` card the pattern was copied from has this
exact same latent mobile overlap — confirmed live, not fixed here,
since it wasn't part of this report; worth closing the same way if it
ever gets its own complaint.)

**The copy fix, addressing the literal words reported.** The status
pill's fallback text — "Click a fence line to select and edit it, or
draw a new one" — showed unconditionally regardless of whether any
line existed, telling a brand-new project's user to interact with the
map before the map would actually respond to a click there. Now reads
`Click "Create a Fence Line" to get started` whenever
`existingLines.length === 0`, naming the real first action instead of
implying the map itself is already interactive.

Verified live end-to-end: a fresh project's map now shows "Create your
first fence line" directly, with zero pill overlap, on both a real
375px mobile viewport (pill fully suppressed, card's button confirmed
clickable and correctly entering drawing mode) and a 1280px desktop
viewport (`getBoundingClientRect()` confirmed an 85px gap between the
pill and the card, not just a visual impression); the existing
`isDrawing` flow immediately afterward was unaffected. `npm run check`
and `npm run build` both clean; test account/property deleted
afterward.

**Same-day follow-up, prompted by a real iPhone screenshot: part
five's own fix wasn't enough — the toast this file had already been
fixing all week was still the actual problem on a genuinely new
property.** The screenshot showed a green toast sitting fixed across
the ENTIRE top of the screen — header, "My Properties" nav, and the
top of the "Create your first fence line" card all covered at once —
for as long as it stayed up. Direct instruction, three parts:

1. **No success toast for property creation at all.** Landing on the
   brand-new property's own editor page is already unmistakable
   confirmation — `useCreateProperty`'s `onSuccess` toast
   ("Property created successfully") added nothing a user needed, and
   on mobile it was actively in the way. Removed outright, not
   replaced with a shorter one.
2. **The separate "Create your first fence line" card is gone
   entirely, on both desktop and mobile** — not just repositioned or
   restyled. Part five's own on-map card (added earlier the same day)
   and the original Editor.tsx `NewProjectInstructions` component it
   was built to make mobile-visible are BOTH removed; the latter is
   deleted outright (`client/src/components/NewProjectInstructions.tsx`)
   since nothing renders it anymore — `RightPanel()`'s `INSTRUCTIONS`
   case falls through to `default: return null`.
3. **The "Create a Fence Line" button now lives inside the status
   pill itself**, not a second element beside it. The pill's own
   fallback text ("Click a fence line to select and edit it, or draw a
   new one") was ALSO the wrong message for this exact state (there's
   nothing to click yet) — both problems shared one fix: when
   `showingStartPrompt` is true, the pill renders as a slightly larger
   `rounded-2xl` column (instead of the plain `rounded-full` one-liner)
   holding "To get started, create a new fence line on the map." above
   a real "Create a Fence Line" button. One element, doing what two
   used to.

This also retired the whole reason part five's mobile-vs-desktop pill-
suppression logic existed (a separate card and a centered pill
fighting for the same `top-4` space on mobile) — there's only one
element now, so that conditional came out along with the card itself.

Verified live end-to-end: registered a fresh account, created a
property, and confirmed — via a tick-by-tick DOM poll spanning the
entire create-to-editor transition — that zero toasts fire at any
point; the resulting editor page shows exactly one element (the
merged pill+button), no separate card, on both a real 375px mobile
viewport and a 1280px desktop viewport; clicking the button still
correctly enters drawing mode, unchanged. `npm run check` and
`npm run build` both clean; test accounts/properties deleted
afterward.

**The exact same overlap, one step later in the flow — reported live
from a real iPhone (2026-09-14), same day.** Clicking "Create a Fence
Line" moves from `INSTRUCTIONS` into `DRAWING`, which had its own
separate "New Fence Line" card (Total Length, Undo, Delete, Save
Line) — on mobile, full-width at the same `top-4` the centered status
pill sits at, so the pill's own progressive instruction text ("Click
on the map to place your first fence post") painted right over the
card's title. This is the exact latent bug part five's own writeup
already flagged and deliberately left alone ("The `isDrawing` card the
pattern was copied from has this exact same latent mobile overlap...
worth closing the same way if it ever gets its own complaint") — it
did, the same day, and got the same fix.

Direct instruction, matching the just-shipped `showingStartPrompt`
pattern exactly: fold "Save Line" into the pill's own message, the
same way "Create a Fence Line" was just folded in. **Scoped to mobile
only, unlike that fix** — desktop's version of this card is
side-anchored (`left-4`/`right-4` via `controlsPosition`, never the
centered pill's spot) and was never reported broken, so it's untouched;
a new `showingDrawingPrompt` const (`isDrawing && !editingLine &&
isMobile`) gates the merge specifically where the problem exists.
Mobile's merged block reuses `MobileContent` (the exact same Total
Length/Undo/Delete/Save Line component the old card rendered) unchanged
apart from dropping its own now-redundant `p-4 pt-0` padding, which
compensated for a card header that no longer exists above it in this
context — the new wrapper supplies its own padding instead. The
progressive instruction text moved from the plain pill into this
merged block's own `<p>`, so it still updates live as points are added.

Verified live: entered drawing mode on a real 375px mobile viewport
and confirmed exactly one element renders (no separate card, per a DOM
check for stray `h3` tags), the merged block's text updates correctly
after placing a real point (dispatched a real click on the Leaflet
container, not simulated at the React level), and Total Length/Undo/
Delete/Save Line all render inside it; separately confirmed desktop is
completely unaffected — the original side-anchored card still renders
exactly as before, alongside the centered pill, no overlap, no
duplicate card. `npm run check` and `npm run build` both clean; test
account/property deleted afterward.

**Trimmed further, right after shipping, direct feedback:** the merge
above kept ALL of `MobileContent`'s original pieces — Total Length,
Undo, Clear-all, Save Line — inside the pill. Asked to go further:
"the pill shaped message takes up so much less space on mobile, we
don't need to show the total length or delete button." Dropped the
Total Length stat and the Clear-all/trash button entirely (not folded
in — just removed from mobile's drawing prompt), keeping Undo (a real,
still-relevant action while placing points) and Save Line — the one
this whole request has been about moving in. `MobileContent` itself is
now unused (its old caller was this exact block) and was deleted;
mobile's trimmed row is written inline instead. Desktop's
`DesktopContent`/side-anchored card is a separate component, untouched
— still shows Total Length and Clear-all exactly as before, since nothing
about desktop was reported as cramped.

Verified live: a real 2-point line placed on mobile shows the pill with
NO "Total Length" text and no "Clear all"-titled button anywhere in the
DOM, while "Undo last point" and "Save Line" are both present and
Save Line correctly persists the line (confirmed via a direct API
read afterward); separately confirmed desktop's card still shows all
four original pieces, unchanged. `npm run check` and `npm run build`
both clean; test accounts/properties deleted afterward.

**The plain-text pill itself sized down, same day.** Direct feedback,
independent of the merges above: "that pill shaped notification...
needs to take a little less vertical space. Drop the font size by 2px
and make the pill a little wider without overlapping the map controls
or the side panel controller." Two changes to the plain `rounded-full`
pill (the one carrying `editingLine`'s and `readOnly`'s text, and
desktop's own `isDrawing`/default-fallback text — the two merged
`rounded-2xl` prompts above already had their own, already-adequate
widths and untouched-here `text-sm`, since their content is a single
short line, not the multi-line messages this was actually about):
`text-sm` (14px) → `text-xs` (12px), and a REAL forced width, not a cap.

**A real CSS gotcha caught live, not assumed**: the first attempt just
added `max-w-[260px]` — confirmed via `getBoundingClientRect()` that
this did precisely nothing, still rendering at the exact same ~187.5px
as before. Root cause: this pill is absolutely positioned via
`left-1/2` with no `right` set, so its shrink-to-fit width was already
landing well under 260px on its own — a `max-width` can only LOWER an
already-larger natural width, it can't force something wider than what
shrink-to-fit already chose. Fixed with a real fixed `w-[224px]`
instead, a measured value: at a real 375px mobile viewport, Leaflet's
own zoom control (top-left) ends at x=44 and the mobile menu trigger
(top-right) starts at x=319 — both read via `getBoundingClientRect()`,
not estimated — leaving a 275px gap; 224px centered in that gap lands
with ~31px clearance on the left and ~20px on the right, comfortably
inside both edges. Confirmed the same fixed width also centers
correctly within the map's own (narrower) area on desktop once the
right panel is docked, since the pill's positioning ancestor is the
map wrapper itself, not the full browser viewport — it isn't
vw-relative, so it can't be thrown off by how much width the docked
panel is currently eating.

Verified live: the longest real message (`editingLine`'s) dropped from
126px tall (3 lines) to 74px tall (2 lines) — both font-size and width
contributed — with zero horizontal overlap against either the zoom
control or the mobile menu trigger, confirmed via the same
`getBoundingClientRect()` measurements on both a real 375px mobile
viewport and a 1280px desktop viewport with the panel docked. `npm run
check` and `npm run build` both clean; test account/property deleted
afterward.

**Continuing the guided-mobile pattern, same day: "Finish Extending"
folded in too, and the sidebar now auto-opens after a save.** Direct
instruction: "when a user is done drawing a line, they have to know to
click the side drawer icon to save it... continue the pattern of
mobile having a guided process... for that matter, let's also move the
'finish extending line' button there too... when a user has saved the
fence line, we should automatically open that side drawer." (Save Line
itself was already in the pill per the merges above — this extended
the same idea to the one remaining standalone action and closed the
"now what?" gap right after saving.)

- New `showingExtendPrompt` (`isExtending && isMobile`), mirroring
  `showingDrawingPrompt` exactly: the standalone `bottom-16 left-4`
  "Finish Extending" button (untouched on desktop — never had an
  overlap problem, not part of this ask) is now ALSO folded into the
  pill on mobile, next to "Click on the map to extend the line." Each
  map click while extending already saves immediately
  (`handleMapClick` calls `onLineUpdate` per point, the same
  auto-save-on-edit plumbing dragging a point uses) — this button only
  ever exits extend mode, never triggers a save itself.
- `Editor.tsx`'s `handleSaveLine` now calls `setMobileSidebarOpen(true)`
  (gated on `isMobile`) right alongside the existing
  `setUiState("SIDEBAR")` — the one moment in this whole file that's a
  genuine state TRANSITION (DRAWING → SIDEBAR) rather than an in-place
  auto-save that stays put (drag, square-corner, delete-point, and now
  extending's own "Finish" all remain in EDITING with nothing to
  react to). Desktop needs no equivalent — its docked panel already
  shows SIDEBAR content unconditionally the instant `uiState` changes,
  with no separate "open" state to drive.

Verified live end-to-end on a real 375px mobile viewport: drew and
saved a real line — the mobile sheet opened automatically showing the
just-saved line and material estimates, no manual hamburger tap
needed; separately selected an existing line, clicked an endpoint, and
confirmed the pill showed "Click on the map to extend the line" with a
"Finish Extending" button inside it (exactly one instance in the DOM,
no leftover standalone button), and that clicking it correctly
returned to the normal editing pill text. Re-confirmed desktop is
completely unaffected — the standalone bottom-left button still
renders there (the merged block does not), matching the established
per-platform split from the earlier merges. `npm run check` and
`npm run build` both clean; test account/property deleted afterward.

## Drawing feedback: post markers and a live preview line (2026-10-16)

User feedback: a placed point showed a stock Leaflet map pin (reads as "a
location," not "a fence post"), and nothing happened between clicks.

- **`cornerPostIcon`** (`MapEditorComponent.tsx`) replaces the stock pin
  (`defaultIcon`, now deleted) for every non-editing point: a 14px navy
  square with a white border, centered on the click. Editing still uses
  `dragHandleIcon`. Point numbers now sit on a small white chip; plain
  navy text was close to invisible on dark imagery.
- **`DrawingPreview`**: desktop only (no hover on touch). While drawing
  or extending, a dashed white line with a dark casing follows the cursor
  from the last post, with the same 8-ft intermediate post dots a saved
  run gets (`getIntermediatePoints`) and a live "X ft · Y ft total"
  badge. Dots are hidden once they'd be under 10px apart on screen. Every
  layer is `interactive={false}` so it never eats the placing click.
- **Found and fixed in passing**: the in-progress line was colored a bare
  `var(--primary)` (invalid without `hsl()`, the same token bug class as
  elsewhere in this file), so the line between placed posts had never
  rendered while drawing, only the post dots. It's now white with a dark
  casing (`FenceLine`'s new `casing` prop): white alone vanishes on
  light roofs, navy alone on dark ground.
- **Not built yet**: mobile center-crosshair drawing. And the status
  pill's "click your first post again to finish" doesn't actually do
  anything; clicking a placed post during drawing is a no-op.

Verified live against a stubbed project (the local dev DB was unreachable,
IPv6 `ENETUNREACH`): placed posts render as squares, the preview line,
dots, and badge track the cursor, and dots drop out when zoomed out.
Saving a line was not exercised because it needs the DB.

## Address search: Esri geocoding, address bar, Mississippi parcel match (2026-12-01)

User report: "422 Carol Ann Cove, Southaven" put the map on 406, with
nothing marking which house was the property. Checked against the state's
parcel records: Nominatim's point (and the Census geocoder's) fell on the
**7158 Greenbriar Dr** lot, a different street. Both estimate a house's
position from the street's number range. Esri's point fell inside the
real 422 lot. Three changes:

**1. Address bar above the map.** `Editor.tsx`'s map column is now a
flex column: a 40px bar with the property's address (`MapPin` icon,
truncated, full text on hover), then the map. It's a row of its own,
not an overlay, so it never covers the map or a fence line; every
absolute overlay (status pill, mobile menu trigger, 811 banner) stays
positioned against the map box below it. Same bar for a new property
and an existing one. This replaced a first pass the same day that put a
navy pin plus a permanent label on the map: the label showed the
property's *name*, not its address, and sat on the imagery, so the user
asked for it to go (pin, label, `propertyLabel` prop and its CSS all
deleted). `AdminProjectMapView.tsx` already shows the address in its own
badge card, so it got no bar.

**2. Esri replaces Nominatim for address search, everywhere**
(`esriGeocode`, client-side `findAddressCandidates`, `countryCode=USA`).
Nominatim is kept only as the fallback when Esri can't be reached
(`nominatimGeocode`, with the old `looksSpecificEnoughToTrust` rule).
Esri returns real confidence: candidates under score 80 or of a
non-address type are dropped ("asdf" comes back as a 75 POI); the map
goes straight there only when the top match is a precise type
(PointAddress/StreetAddress…) scoring 97+ with no runner-up within 1
point, otherwise the existing confirm/pick card shows. Checked live: the
Southaven address (no state) now goes straight to the right lot;
"12141 N Shady Tree Ln", which Nominatim sent to Idaho, resolves to the
real Arlington, TN address. "Use my location"'s reverse lookup is still
Nominatim. CSP `connect-src` (`server/index.ts` + `index.html`) allows
`geocode.arcgis.com`; the Privacy Policy says searches go to Esri.

- **Terms not confirmed.** Esri answers without a key, but Esri's docs
  couldn't be read to confirm keyless use from a third-party app is
  allowed. Set `VITE_ARCGIS_API_KEY` (a free ArcGIS developer key;
  build-time ARG in the `Dockerfile` + GitHub Actions secret of that
  name, wired like the Mapbox token) and it's sent as `token`. Esri bills
  separately for *storing* geocode results: today a searched point is
  never saved (only "use my location" saves coordinates). If that
  changes, check the storage terms first.
- The Nominatim fallback path wasn't exercised live this pass.

**3. Mississippi: parcel match, auto property line, neighbor house
numbers.** After a search lands in Mississippi (`isLikelyInMississippi`),
the client calls `GET /api/parcels/locate` (`api.parcels.locate`,
`useParcelLocate`, server `locateMsAddress` in `server/parcels.ts`). It
finds the parcel within ~2 km whose `SITEADD` matches the typed house
number and first street-name word (suffixes vary: "Cove" vs "CV" vs
none), recenters the map on that lot, shows its outline as the
property line (same `parcel` state as the "Show property line" button),
and returns the neighboring lots (~65 m box) for house-number labels
(`.neighbor-address-label`, zoom 18+ only, number only since full
addresses overlapped). With no address (a saved "use my location"
point), it uses the lot under the point. No match → the geocoded view
stays and the `geocodeIssue` banner says it may be off. The bottom-right
button now shows only Hide *or* Show, never both (they overflowed on
mobile).

- **The property line is on by default for a Mississippi property**, with
  no click: opening a new property (no lines yet) runs the address search,
  then this match, and reopening it does the same. A property that
  already has lines skips the address search, so its line stays off until
  "Show property line". Verified live on the Southaven address (new and
  reopened, desktop and a narrow pane). On the first open the state
  server timed out once and the retry took ~25 s in all, so the outline
  can show up well after the map does.

- The state server takes ~2.5–6 s per call and the first call sometimes
  hits the 10 s timeout, so `useParcelLocate` retries once. Running the
  match and neighbor queries in parallel didn't speed it up.
- `locateParcel` uses `mutateAsync` plus a sequence ref, not `mutate()`'s
  per-call `onSuccess`: TanStack dropped those callbacks intermittently
  (two requests fired, the right lot came back, nothing was applied).

## "Use my location" when adding a property (2026-10-16)

User feedback: people kept failing to find their address (Nominatim often
lacks house-level US data). Rather than only rescuing a failed search,
this lets someone standing in their yard skip the search entirely.

- **Schema**: `properties.latitude`/`longitude` (nullable double), added
  via `script/migrations/2026-10-16-property-location.ts`, **already run
  against the real DB**. Deploy order matters for columns like these:
  Drizzle's `select()` names every schema column, so code that reads a
  column must never ship before the column exists.
- **`AddPropertyDialog.tsx`**: an "I'm at the property — use my location"
  button just above the address field, using the browser's own
  Geolocation API (no vendor, no key). It's the full-width primary style
  on mobile (phones have GPS) and an outline button on desktop (Wi-Fi
  estimates can be off by a block). On success it shows a confirmation,
  with an "approximate, you may need to drag the map" note when accuracy
  is worse than 100 m, and pre-fills the address via Nominatim's free
  `/reverse` endpoint, formatted as a normal one-line US address, only
  if the field is empty. A denied or failed request shows an inline
  message pointing at the address field.
- **Editor / AdminProjectMapView** pass the saved point as `initialCenter`;
  `MapEditorComponent` then opens at close zoom there and skips the
  address geocode entirely. `PropertySatelliteImage` uses the saved point
  too. Properties without coordinates behave exactly as before.
- **Privacy Policy** gained a line: one point, saved with permission,
  never tracked over time, and the reverse lookup sent to Nominatim.
- **Local dev DB access**: the local `.env` still uses the direct
  connection (`db.<ref>.supabase.co`, IPv6-only, `ENETUNREACH` from this
  network). The Session Pooler at `aws-1-us-east-2.pooler.supabase.com:5432`
  (user `postgres.<ref>`, same password) works; that's how this
  migration was run. Note `aws-0` returns "tenant not found."

Verified: storage round-trip against the real DB through the pooler
(coordinates save and read back, nulls without them, out-of-range values
rejected, test rows deleted). In the browser, with the server response
and geolocation stubbed: confirmation and real reverse-geocoded address
pre-fill, coordinates posted with the property, the editor opened on the
point with no address search, the mobile primary styling, and the
permission-denied message.

## Mobile drawer: wrong slide direction, and a real Radix width bug (2026-09-14)

Two more direct reports, same day, both about the mobile Sheet itself
rather than what's inside it.

**1. The drawer slid in from the wrong side.** The mobile menu trigger
moved from top-left to top-right earlier this same day (see "Mobile
menu trigger" above), but the Sheet it opens was never updated to
match — it still had `side="left"` and the trigger's icon was still
`PanelLeftOpen`, both now describing the OPPOSITE of where the button
actually sits. Flipped both: `SheetContent side="right"`, and the icon
to `PanelRightOpen` — the drawer now grows out from under the button
that opens it instead of sliding in from the far side of the screen.

**2. A real, previously-undiscovered Radix `ScrollArea` bug, found
chasing "the drawer's content gets cut off, the width isn't fully
responsive here."** Confirmed live, not assumed: the Sheet's own box
was correctly sized (318px at a real 375px viewport, matching
`w-[85vw]`), and its outer `overflow: hidden` wrapper was ALSO
correctly 318px wide — but a flex row inside `EditorSidebar`'s
`ScrollArea` (the "N Lines Defined" / "Total: X ft" header) rendered at
**381px**, and its `Total: 243 ft` badge measured `left: 331, right:
422` — genuinely positioned 47px past the visible 375px viewport,
silently clipped with no scrollbar, matching the report exactly.

Root cause, traced by walking the actual DOM chain from that row up to
the Sheet (`getComputedStyle` + `getBoundingClientRect` at every level,
not guessed): `ScrollAreaPrimitive.Viewport` (`scroll-area.tsx`) is
correctly styled `h-full w-full` and DOES measure at the right 318px —
but Radix renders its OWN, unstyled wrapper `<div>` directly inside
that viewport with an inline `display: table`, used internally for
scroll measurement. A `display: table` box with non-table children
sizes itself to fit its CONTENT (shrink-to-fit, the same way a
table with no explicit width does), not to its parent — so when the
row's own two children (a label + a badge, 107px + 91px, comfortably
fittable on their own) couldn't fit AND had nothing forcing them to
shrink, that inner Radix wrapper just grew to 381px to accommodate
them, and `justify-between` faithfully spread the badge all the way to
the far right edge of that oversized box — well past the real,
correctly-sized viewport around it.

Not fixable from `scroll-area.tsx` itself — that inner wrapper is
Radix's own implementation detail, never exposed as a prop. Fixed with
a global override in `index.css` instead (the same remedy recommended
in Radix's own GitHub issues for this exact behavior):
```css
[data-radix-scroll-area-viewport] > div {
  display: block !important;
}
```
Forcing it back to a normal block box makes it size to its parent like
any ordinary div, without touching Radix's actual scroll/measurement
logic (which lives in the Viewport's `overflow` property, not this
wrapper's `display` value) — every `ScrollArea` in the app (this one,
and the desktop docked panel, which uses the identical component)
benefits from the same fix, not just the one row that happened to
surface it.

Verified live end-to-end on a real 375px mobile viewport: the same row
that measured 381px wide with a badge 47px off-screen now measures
318px (matching the Sheet exactly), with the badge's right edge at
359px — comfortably inside the 375px viewport; re-checked the full
material-estimates list below it (multiple dollar amounts that were
ALSO getting silently clipped in the original report) and confirmed
every line renders completely, wrapping normally instead of cutting
off; separately confirmed the desktop docked panel — which renders the
exact same `EditorSidebar` through the exact same `ScrollArea` — still
looks correct, no regression from the global CSS override. `npm run
check` and `npm run build` both clean; test account/property deleted
afterward.

## Property page redesign, round two — "Property Dossier" (2026-08-30)

The round-one redesign above (card grid + sidebar) got a follow-up
pass, prompted by direct feedback wanting "more info, maybe geo
location... more visual interest and a stronger page structure." Six
lightly-sketched directions were explored in a design-canvas artifact
(Map-First Hero, Property Dossier, Timeline, Bento Grid, Story Scroll,
Split Workspace — the last one flagged up front as impossible to show
faithfully in a static mockup, since its whole pitch is live
interactivity), two built out in full for comparison (Map-First Hero,
using a real fetched Esri satellite tile for the property's actual
coordinates; Property Dossier, using this app's existing abstract
illustration style instead). User narrowed to two finalists (Dossier,
Bento — both built in full in the same artifact), then picked
**Dossier** as the final direction, with one explicit amendment: **keep
the existing abstract dashed-line SVG illustration** (`buildPlanPreview`
et al., unchanged) rather than adopting the mockup's satellite-tile
treatment, **and move it from once-per-property to once-per-project** —
correctly identified as a data-model fix, not just a style choice: a
property can hold multiple projects, each with its own fence lines, so
a single property-level illustration was already showing the wrong
thing (only the "primary" project's shape, silently ignoring any
others) even before this redesign.

**What changed in `PropertyOverview.tsx`**: the round-one two-column
"project-card grid + property sidebar" layout is replaced by a fixed
two-column DOSSIER shell — a `288px` left rail (property IDENTITY and
facts only: name, Edit Property button, address/notes/added-date, a
single project-count stat) beside a flexible main column listing every
project as a dense row, not a grid tile. No property-level "At a
glance" stats and no property-level plan preview exist anymore — both
were the wrong level of the data model (see above) and are gone, not
just relocated.

- **Each project row now fetches and renders its OWN
  `buildPlanPreview` illustration** — `PlanThumbnail`, a small
  (160×116 viewBox) version of the same dashed-path/dot-vertex/gate-dot
  SVG rendering, inline in a `112×80` frame to the left of that
  project's name/status/stats. A `fence` project with no lines yet
  renders a real "Nothing drawn" placeholder in the same frame (the
  function already handled the empty case; this is the first UI to
  actually render that path, previously invisible since the property-
  level illustration always had at least the primary project's data).
- **`lawn_care` project rows** get a plain dashed-border placeholder
  with a Sprout icon instead of the illustration — there's no fence
  line to draw and no lawn-care drawing UI exists yet.
- Same underlying data/hooks as round one: each `FenceProjectRow` still
  does its own `useProject` + `useEstimates` fetch (unchanged N+1-at-
  small-scale tradeoff, see round one's note) — the illustration is
  free once that fetch already exists, since `buildPlanPreview` only
  needs the same `fenceLines`/`coordinates`/`gates` the stats already
  read.
- Grid-collapse care from round one's CSS bug applied here too:
  `grid-cols-1 lg:grid-cols-[288px_1fr]`, explicit unprefixed base,
  rail stacks above the project list on mobile.

Verified live: the real "Gate Test Yard" test property (one fence
project, a real drawn line + gate) renders the rail correctly and the
project row shows the actual dashed line with its gate marker,
matching the real 221 ft / $5,628 / 1 gate stats; three other real test
properties with an empty auto-created fence project each correctly
show the "Nothing drawn" placeholder alongside `—`/`—`/`0` stats and
"No address provided"/"No notes added" fallbacks in the rail; checked
375px mobile width directly (`body.scrollWidth === clientWidth ===
375`, no clipped overflow) on both a populated and an empty property.

**Follow-up, same day: bigger project rows, and a real satellite image
in the rail.** Direct feedback after using the Dossier layout above —
two changes, same file:

- **Project-row thumbnails are 3x** (112×80 → 336×240 on sm+, full-width
  with the same aspect on mobile) and the whole row grew to match
  (larger name/status/stat type sizes, more vertical padding, `flex-col`
  on mobile so a 336px-wide frame doesn't fight a 375px viewport for
  room). `PlanThumbnail`'s SVG itself didn't need any changes — it
  already fills its container via `viewBox` + `w-full h-full`, so
  resizing the frame was purely a container-class change.
- **A real satellite image, in the rail, above "Edit Property."** Not
  the mockup's approach (a pre-fetched, base64-embedded tile — an
  Artifact-only constraint) — the real app already allows
  `server.arcgisonline.com` in `server/index.ts`'s CSP `img-src` (for
  `MapEditorComponent`'s tile layer), so `PropertySatelliteImage`
  geocodes the property's own address client-side (Nominatim, the same
  `countrycodes=us`-scoped call `MapEditorComponent.handleSearch` already
  uses, for the same US-fuzzy-match reason documented above) and points
  a plain `<img>` at Esri's World_Imagery `MapServer/export` REST
  operation — a single static image for a lat/lng bounding box, no key,
  no Leaflet/tile-grid needed for a non-interactive thumbnail. Correctly
  applies the same `cos(latitude)` longitude correction this app's real
  distance math already uses elsewhere, so the image isn't stretched
  east-west.
  - **A real, non-obvious limit found and fixed while wiring this up**:
    Esri's `export` endpoint 500s with an opaque "Error: bytes" response
    on a bounding box tighter than roughly 100m in its shorter
    dimension — confirmed live with a real curl span-sweep against a
    real address (0.0005° failed, 0.001° succeeded), not assumed from
    docs. An initial ~80m-wide attempt hit this and silently rendered a
    broken image (`naturalWidth: 0`) with no console error, no failed
    network entry visible to the usual checks — only caught by directly
    probing `img.complete`/`naturalWidth` and then curling the exact
    failing URL by hand. Fixed by widening the shown span to 200m real-
    world width, comfortably clearing the floor.
  - Deliberately independent of any project's fence-line coordinates —
    geocodes the PROPERTY's own address, so it renders even before any
    project has a drawn line, and isn't tied to whichever project
    happens to be "primary."
  - Handles all three real states: loading (`Skeleton`), no address
    ("Add an address to see a satellite view"), geocode failure
    ("Couldn't locate this address") — same category of honest,
    non-silent failure handling as `MapEditorComponent`'s own
    `geocodeIssue` banner.

Verified live: "Gate Test Yard"'s real address rendered a real,
correctly-framed satellite image of that address; a no-address test
property correctly showed the "Add an address" placeholder instead of
a broken image; confirmed the enlarged thumbnail's actual rendered box
is genuinely 336×240 (not just visually similar at a scaled-down
screenshot size) via `getBoundingClientRect()`; checked 375px mobile
width on both the satellite image and an enlarged row — rail image and
row both reflow to full width with zero horizontal overflow
(`body.scrollWidth === clientWidth === 375`).

**Second follow-up, same day: thumbnails 25% smaller, fence lines
zoomed out within them.** Direct feedback right after the 3x-size pass
above — the bigger frame was right, but the fence line itself still
filled it edge-to-edge (`buildPlanPreview` always normalized a line's
own bounding box to the full padded inset, so the shape touched the
frame no matter how big the frame was). Two independent changes:
- **Frame size**: 336×240 → 252×180 (a 25% cut), same `sm:`/mobile
  responsive pattern as before.
- **Zoom**: `buildPlanPreview`'s `project()` now shrinks the normalized
  0..1 coordinate toward the frame's center (`0.5 + (frac - 0.5) *
  ZOOM`, `ZOOM = 0.6`) before mapping to pixels, so the fence's own
  bounding box only spans 60% of the padded inset instead of 100% —
  real empty margin around the shape, reading as "a shape on a map"
  rather than "a shape stretched to fill a card." Independent of frame
  size — either can change later without touching the other.

Verified live: the real "Gate Test Yard" line now renders with visible
margin inside the grid image instead of touching its edges, an empty
"Nothing drawn" placeholder still centers correctly at the new size,
and the thumbnail's actual rendered box measures 252×180 via
`getBoundingClientRect()` — confirming the frame really shrank and
wasn't just visually smaller from an unrelated layout shift.

**Third follow-up, same day: rail/main surface tones flipped.** Direct
feedback: "the left rail is slightly lighter than the right section,
I'd like to flip that." The rail was `bg-panel` (the app's lighter
surface token, `--panel` L98%) inside an outer wrapper that was
`bg-card` (`--card` L96%, slightly darker) — main inherited that
`bg-card` since it never set its own background. Flipped by swapping
which token each side uses rather than inventing a new one: the outer
wrapper is now `bg-panel` (so main, still unset, inherits the lighter
tone) and the rail explicitly overrides to `bg-card text-card-foreground`
(darker). The two thumbnail-frame backgrounds inside each project row
(`FenceProjectRow`, `LawnCareProjectRow`) also moved `bg-panel` →
`bg-card` — they need to contrast against whatever's now behind them
(the lighter `bg-panel` main column), not the old one; left as `bg-panel`
they'd have gone flat/invisible against the new main background. The
satellite image's own frame (`PropertySatelliteImage`) deliberately
stayed `bg-panel` — it sits in the rail, which is now the darker
`bg-card`, so `bg-panel` still reads as a lighter inset frame there,
same visual relationship as before, just now on the other side.

Verified live via computed `backgroundColor`, not just eyeballing (the
two tokens are only 2 lightness points apart, easy to misjudge from a
screenshot alone): rail resolved to `rgb(249,246,241)`, main/outer to
`rgb(251,250,248)` — main is now the lighter of the two, confirming the
flip actually took effect; also confirmed a project thumbnail's frame
picked up the same `rgb(249,246,241)` as the rail, so it still contrasts
against the lighter main background. Checked 375px mobile — no
regressions, still stacks with zero horizontal overflow.

**Fourth follow-up, same day: "Add a project" moved out of the toolbar,
into the list itself.** Was a small `text-primary` text link in the
main column's top-right header row — direct feedback wanted it below
the last project row instead, "more like an empty project you can
click on than a small button." `AddProjectDialog` renamed
`AddProjectRow` and restyled from an inline text link to a full-width
dashed tile (`border-2 border-dashed`, centered `Plus` icon + "Add a
project" label, `hover:border-primary/50 hover:bg-primary/5`) sized
with the same vertical rhythm as a real project row so it reads as the
next item in the list, not a toolbar action bolted above it. The
header row above the list now just shows the "Projects (N)" label,
nothing trailing. The old `property.projects.length === 0` branch (a
separate "No projects yet — add one to get started" placeholder box)
is gone — `AddProjectRow` always renders after whatever project rows
exist (zero or more), and its own dashed empty-tile styling already
communicates "nothing here yet, click to add" without a second message
saying the same thing. Same dialog/mutation logic underneath,
untouched — only the trigger and its position moved.

Verified live: the tile renders correctly below the one existing
project row on a populated property, and as the sole element (no
separate empty-state box above it) on a property with no address/no
lines yet; clicked it and confirmed the same "What are you planning?"
Fence/Lawn Care dialog still opens. (Console briefly showed a stale
`AddProjectDialog is not defined` error after the rename, from an
already-loaded HMR module referencing the old name — the documented
"stale dev-tab console" gotcha elsewhere in this file; a fresh tab
loaded with zero errors, confirming the rename itself was clean.)

**A real project-row overflow bug, reported live via a screenshot
(2026-09-10) — the Dossier's right column could render wider than its
own container, silently clipped rather than wrapped.** Two independent
causes, both real, both needed:

1. `FenceProjectRow`/`LawnCareProjectRow` (`PropertyOverview.tsx`) each
   wrap their row in a bare `<Link>` with no `className` at all — an
   unstyled `<Link>` renders as a plain `<a>`, which defaults to
   `display: inline`. An inline element doesn't take its 100% share of
   an ordinary block-level parent's available width the way a block
   element does; it shrink-wraps to its own content's natural width
   instead, regardless of `min-w-0` on a flex child further inside it.
   Confirmed live via computed style (`display: inline`) before fixing.
   Fixed with `className="block"` on both Links. **Not needed on
   `Properties.tsx`'s equivalent card Link** — checked before assuming
   it needed the same fix: that Link's parent is itself a flex
   container, and CSS flexbox "blockification" already forces a flex
   ITEM to block-level layout automatically, confirmed live
   (`display: block` there already, with no explicit class needed).
2. Even after that fix, the row was STILL overflowing — checked live,
   not assumed fixed. The actual remaining cause: the Dossier's outer
   grid (`grid-cols-[288px_1fr]`) has a `1fr` track, which is really
   `minmax(auto, 1fr)` — its minimum width defaults to the min-content
   width of whatever occupies it. The MAIN column's own direct grid
   child (`<div className="p-5 md:p-6">`) had no `min-w-0`, so a wide
   project row (a long name, three stat columns, a status badge, none
   of which wrap) pushed the grid TRACK itself wider than the space the
   grid container actually had — confirmed live via
   `dossier.scrollWidth` (1186px) exceeding its own rendered width
   (1088px) — and since the outer dossier wrapper has `overflow-hidden`
   (see the Property Dossier section above), that excess was silently
   clipped, never a scrollbar, matching exactly what the reported
   screenshot showed. Fixed by adding `min-w-0` to that grid-track
   child. Same underlying "grid/flex content dictates container size
   unless told otherwise" failure mode this file's CSS-bug history
   already documents twice (the round-one card-grid bug, the missing
   unprefixed `grid-cols-1` base) — same root cause shape, one level
   deeper in the tree each time, which is exactly why both real causes
   here needed independent, live-confirmed fixes rather than stopping
   at the first plausible one.

Verified live end-to-end on the actual reported case (a real property
with a long project name and a gate, at a real 1920px viewport matching
the report): before the fix, `dossier.scrollWidth` (1186) exceeded its
own box (1088); after both fixes, `scrollWidth` (1086) no longer
exceeds it, the status badge renders fully on-screen instead of cut
off, and the long project name truncates instead of pushing content
off — checked again at 375px mobile with zero horizontal overflow.

## Properties.tsx ("My Properties" grid) — real content for a blank card (2026-08-30)

Prompted directly: think through a brand-new user's first property with
nothing drawn yet, and bring content over from the Dossier page to fix
it. Worth being explicit about which page this actually is — asked the
user directly rather than guessing, since the described scenario (a
brand-new, one-property user landing on "a blank property page") could
plausibly mean either `PropertyOverview.tsx` (the single-property
Dossier, which the property-count-aware nav/redirect sends a 1-property
user straight to) or `Properties.tsx` (the literal "My Properties" grid,
normally skipped by that same redirect for a 1-property user — but
still reachable any time via the Dossier page's own "← Back to
Properties" link, which is unconditional). The user picked
`Properties.tsx`: a real card there, for a property with no address
geocoded and no fence line drawn, used to render almost nothing —  a
generic `MapPin` icon, a name, an address (or "No address provided"),
a bare "planning" badge, and a "Created {date} / View Details →"
footer. No visual context, no guidance.

**Shared two pieces out of `PropertyOverview.tsx` first**, since both
pages now need them — one source of truth, same reasoning as pulling
`STORE_LABELS`/`consolidateMaterials` into `lib/estimates.ts`:
- `client/src/lib/planPreview.tsx` — `buildPlanPreview()` +
  `PlanThumbnail` (the abstract dashed-line illustration).
- `client/src/components/PropertySatelliteImage.tsx` — the real Esri
  satellite-image component (geocode + `MapServer/export` URL builder).
  Gained a new `flush?: boolean` prop: the Dossier rail shows it inset
  (its own rounded corners + border, sitting inside the rail's padding);
  a property CARD wants it flush against the card's own top edge, where
  the card's own `overflow-hidden rounded-2xl` already handles rounding
  — a second inner border/radius right at that edge would have looked
  like a nested double-frame. `flush` drops the image's own
  rounding/border for that usage; every other behavior (geocode, states,
  URL) is identical.

`PropertyOverview.tsx` now imports both instead of defining them
locally — verified live afterward that the Dossier page still renders
byte-identical to before the extraction (same satellite image, same
per-project illustrations, zero console errors).

**What actually changed on the grid page**: each card became its own
`PropertyCard` component (previously the grid just mapped inline, no
per-item hooks) so it can do its own `useProject`/`useEstimates` fetch
for a single-fence-project property — same N+1-at-small-scale pattern
already accepted on the Dossier page for the identical reason.
- **Real satellite image at the top of every card** (`flush`), not a
  generic `MapPin` icon — this is the actual fix for "very little
  context": even a property with nothing drawn yet now shows a real
  photo of the actual yard, since the image is geocoded from the
  property's OWN address and has nothing to do with whether a fence
  line exists. The status/project-count badge and the delete control
  moved to float over the image with their own translucent backdrop
  (`bg-*-100/90 backdrop-blur-sm`) so they stay legible over a photo
  instead of a flat card background.
- **Real per-project stats** (length / est. cost / gates) when a
  single fence project has something drawn — identical numbers to what
  the Dossier page shows for that same project, not a re-derived
  approximation.
- **Honest guidance text in place of stats when nothing's drawn yet**:
  "Nothing drawn yet — click to start mapping your fence." instead of
  three dashes or blank space — this is the actual "content that makes
  the page usable with no content" the request asked for, not just a
  bigger image.
- **Context-aware footer CTA**: "Start drawing →" replaces the generic
  "View Details →" specifically when a single fence project has zero
  length — a small nudge toward the actual next action instead of a
  neutral label.
- Multi-project and lawn-care properties are deliberately left alone
  (no stats-fetch, generic "View Details →") — there's no single
  project's numbers to show, same reasoning `FenceProjectRow` vs.
  `LawnCareProjectRow` already draws on the Dossier page.

Verified live: the real "Gate Test Yard" card shows its real satellite
photo and real 221 ft / $5,628 / 1 gate stats with "View Details →";
two real test properties with no address and no lines each correctly
show the "Add an address to see a satellite view" placeholder, the
"Nothing drawn yet" guidance line, and "Start drawing →"; confirmed via
`getBoundingClientRect()` that the badge and delete-button overlays
don't collide (12px gap between them) now that they float over the
image instead of a plain card background; checked 375px mobile width —
single-column stack, zero horizontal overflow; re-checked
`PropertyOverview.tsx` after the extraction — identical render, zero
console errors in a fresh tab.

**Follow-up, same day: the TRUE zero-properties state was still
broken.** The redesign above fixed a near-empty CARD; a real screenshot
from the user caught a worse, more fundamental gap one level up — a
brand-new account with *zero* properties at all rendered "No properties
found / Try adjusting your search or add a new property to get
started," the exact same copy the page shows when a search just happens
to match nothing. Wrong message for a fresh signup: they never
searched anything, they have nothing yet. Worth being clear this
scenario is real and common, not an edge case — `Dashboard.tsx` redirects
an authenticated user to `/properties` (this page) whenever their
property count isn't exactly 1, and it's exactly 0 for every brand-new
account, so this broken message was the literal first screen a new
signup could land on.

Fixed by actually splitting the two cases, which the code had silently
conflated into one `filteredProperties.length === 0` branch:
`hasAnyProperties = propertyCount > 0` now gates a completely different
render — a real `FirstPropertyOnboarding` component instead of the
generic "no results" box, only for a genuinely empty account. The
search-input itself is hidden entirely in that state too (nothing to
search yet), and the standalone "Add a Property" button that normally
sits below the grid is suppressed there as well, since the onboarding
block already carries its own prominent CTA — three separate
"add a property" affordances stacked on one empty page would have been
worse, not better.

`FirstPropertyOnboarding` (`Properties.tsx`): a `LandPlot` icon in the
same rounded-square/primary-color badge treatment as the nav logo, "Let's
map your first yard," a plain-language sentence about what happens next,
one large `Add Your First Property` button (the existing
`AddPropertyDialog`, triggered via its `children`-as-trigger prop, same
pattern `EditPropertyDialog`/`AddProjectRow` already use), and a
three-column `STEP_01`/`STEP_02`/`STEP_03` strip reusing the exact
`FENCING · HOW IT WORKS` mono-label language from the guest homepage's
own three-step section (`Dashboard.tsx`) — same voice, not new copy
invented for this one page.

Verified live end-to-end: registered a genuinely fresh test account
(`emptytest+1@example.com`) — landed on this exact broken state
reproducing the user's screenshot first, then on the fix confirmed the
real onboarding block renders instead, the search bar is gone, clicking
"Add Your First Property" opens the real `AddPropertyDialog` (not a
dead button), and checked 375px mobile (steps stack to one column, zero
overflow). Separately confirmed the OTHER case — an account with a real
property, searched for text matching nothing — still shows the original
"No properties found / Try adjusting your search" box with the search
input present and the standalone "Add a Property" button back below the
grid, proving the split didn't regress the actual search-empty case.

**Search removed, same day, right after the fix above shipped.**
Direct instruction: "let's remove search for now." Pulled the whole
filter UI (`Search` icon input, `search`/`setSearch` state,
`filteredProperties`) rather than just hiding it — a dead input with no
way to trigger it isn't a real feature to keep half-wired. That also
made the "no results match your search" empty-state branch genuinely
unreachable (nothing sets `search` anymore), so it was deleted too, not
left as dead code; `hasAnyProperties` alone now decides grid vs.
`FirstPropertyOnboarding`, with a comment on the removal explaining how
to restore the two-way split (search-matched-nothing vs. genuinely-
zero-properties) if search comes back later, so a future re-add doesn't
re-introduce the original conflated-copy bug by accident. `Search` and
`Input` imports dropped along with it since nothing else in the file
used them.

Verified live: a fresh zero-property account still renders the exact
same onboarding block (search was never present there to begin with);
created a real property via a direct API call and confirmed the grid
renders it with no search box above it and the standalone "Add a
Property" button back below the grid, matching pre-search behavior;
`npm run check` clean, zero console errors.

## Dashboard — collapsed into Projects for logged-in users

`Dashboard.tsx` used to render two completely different things depending
on auth state: for a logged-out visitor, the real marketing landing page
(hero, value props, steps, final CTA — genuinely distinct, kept as-is);
for a logged-in user, its own "mini Projects page" — 2 stat cards (one,
"total footage," was **hardcoded mock data**, `totalFootage = 1250`,
computed but never actually displayed anywhere — dead code left over
from an earlier version) plus the 3 most recent projects, which was just
a subset of what `/projects` already shows in full with search.

Per direct user direction ("is there really a need for a dashboard and a
projects page, they seem so similar") — there wasn't, for the logged-in
case. `Dashboard.tsx` now redirects (`<Redirect to="/projects" />`, from
`wouter`) straight to `/projects` once authenticated, instead of showing
that redundant, partly-fake summary. Removed the entire authenticated
render branch, the now-unused `StatCard` component, and the dead mock
stat along with it. A *real* stats dashboard (actual aggregate footage/
cost across all of a user's projects) is a legitimate future feature,
but needs a real aggregation query that doesn't exist yet — not worth
faking again just to have a distinct page. Verified live: registering a
new account lands on `/projects`, not a stats page.

## Privacy Policy

`client/src/pages/Privacy.tsx` at `/privacy` — added as part of the same
MVP-beta-readiness pass as the security/auth work above. Plain, honest
description of what this app ACTUALLY does, written from directly
auditing the codebase rather than generic privacy-policy boilerplate:
real data collected (email, hashed password, project/fence-line data,
the local-only `events` log), an explicit "what we don't do" section
(no third-party analytics/ads/tracking — verified by grepping the whole
client for analytics/tracking script patterns and finding none; no
marketing cookies — the only cookie this app sets at all is the
`connect.sid` session cookie), and who else sees data through the app
(Lowe's/Home Depot product links, Esri/Nominatim for maps/geocoding).
**This is a beta-stage disclosure a PM/engineer wrote from the actual
code, not a document reviewed by an attorney** — treat it as a real
starting point, not a finished legal document, before any wider public
launch. Linked from `Register.tsx` ("by signing up, you agree to...")
and the guest landing page's hero — deliberately NOT added as a global
footer in `Layout.tsx`, since `Layout` is `h-screen flex flex-col` with
`main` as `flex-1 overflow-y-auto`; a footer there would eat real
vertical space from the full-height map editor on every single page,
not just this one.

**Google Analytics 4 added (2026-09-20), and this policy updated to
match.** Everything in the paragraph above about "no analytics/ad/
tracking scripts" was true when written and is now superseded for
analytics specifically: `client/src/lib/analytics.ts` loads GA4 only
when `VITE_GA_MEASUREMENT_ID` is set at build time (a build ARG in the
`Dockerfile` + GitHub Actions secret of the same name, wired exactly
like `VITE_MAPBOX_TOKEN`; unset = analytics never loads, which is also
how local dev stays out of the real data). `Privacy.tsx` now discloses
GA (what it sees, its `_ga`/`_ga_*` cookies, advertising features
off, an opt-out link) and its "last updated" date is now a static
string — it was `new Date()`, i.e. always "today," which is wrong for
a legal document.

Deliberate privacy handling in the loader, all verified live against a
fake ID with the GA script stubbed out (inspecting what would be
sent): (1) **quote links carry a secret access token in the path and
password-reset links carry one in the query string** — sending real
URLs would hand working credentials to Google, so `sanitizePath`
masks `/quotes/<token>` → `/quotes/[token]`, never sends query
strings (wouter's location is path-only anyway), and generalizes
numeric ids (`/editor/:id`); (2) `/admin` pages are never tracked;
(3) `allow_google_signals`/`allow_ad_personalization_signals` are off
(analytics only, no ads); (4) `page_location` is `gtag('set')` on every
route change so even GA's auto-collected events (scroll, clicks) can't
fall back to the raw URL. **One thing code can't do and must be done in
the GA admin UI: turn OFF "Page changes based on browser history
events" in the web stream's Enhanced measurement settings** — GA emits
its own page_views for pushState navigations using the real URL
(e.g. quote page → its /plan sub-page carries the token), bypassing
the sanitizing above. Funnel events sent (no PII in any param):
`sign_up`, `property_created`, `fence_line_saved`, `quote_sent`,
`quote_accepted`. CSP (`server/index.ts` + `client/index.html` mirror)
now allows googletagmanager/google-analytics in script/img/connect-src.

**Not fixed, flagged**: the policy still doesn't mention business-tier
data (customer names/emails/phone numbers on quotes), Resend for
email, or Mapbox imagery for Pro — all real, all newer than the
policy's original audit.

**Cookie-consent banner: still deliberately not built (revisited
2026-09-20 with GA added).** Originally: the only cookie this app sets is the strictly-necessary session cookie
covered above, and strictly-necessary cookies don't require opt-in
consent under GDPR/ePrivacy or CCPA. No analytics/ad/tracking scripts
exist anywhere in the codebase to require one for. If that ever changes
(a real analytics tool gets added later), revisit this — a consent
banner would become genuinely necessary at that point, not before.

## /pros demo landing page (2026-11-23, rebuilt as a sales page 2026-11-24)

`client/src/pages/Pros.tsx` at `/pros`: the page linked from cold
outreach emails to fence contractors. v1 (2026-11-23) was the cold email
on a web page; v2 (2026-11-24, Notion item "/pros landing page v2:
restructure as a sales page") restructures it so the payoff, the video,
the button and the offer all come before any scrolling on a phone.

**Layout (v2).** Order: a "THE BETA OFFER" banner (with its own "Create
your free account →" link), the `FOR FENCE PROS · BETA` eyebrow, the
hook ("Measure from the satellite photo. Send the quote the same day."),
the video, the two ways in (below), "No credit card. Nothing to
install.", a three-cell steps strip (the homepage "How it works" grid,
titles only, `grid-cols-3` even on mobile) with a line under it setting
expectations ("Draw a fence and get the footage and materials right
away. Sending customer quotes turns on once your business profile is set
up."), and a closing section with the two ways in again and "Questions?
Email john@postplotter.com".

**Two ways in (John, 2026-11-24).** v1 and early v2 had one "Try it free"
button straight to `/register`, a bigger ask than the label promised.
Now:
- **Main button: "Start a fence — no account needed"** opens the same
  `AddPropertyDialog` the homepage uses. A guest lands in the editor,
  draws, and hits the existing "sign up to save" prompt when saving, so
  this path still ends in a sign-up, after they've seen it work. Signed
  in, the label is "Start a fence project" and the property goes on their
  account. Fires `pros_start_fence` (no params) on click.
- **Second option: "Or create your free account, needed for the free Pro
  offer."**, a text link to `/register?from=pros`. The banner's link goes
  here too, since it sits beside the offer. Signed in, both become "Go to
  your properties" → `/`.
- **Expectation line, deliberately:** a guest sees the homeowner editor
  (Lowe's/Home Depot materials and estimate), not the video's "Customer
  Quote" with the pro's own $/ft and Send Quote, which needs an account,
  a business profile and rates John sets up by hand. The line under the
  steps says so rather than letting the page overpromise.
- At 375×812 the main button, the note and the account line all fit the
  first screen (the account line ends at ~777px).

Earlier changes from the spec, also John's (2026-11-24, from reviewing
the local preview):
- The offer moved from an orange box below the steps to the top, so it's
  the first thing read. It's a rounded banner that fills the same column
  as the hero (on desktop its edges line up with the headline and the
  video), not an edge-to-edge band. Inside it, the "THE BETA OFFER"
  label, the copy and the link always stack top to bottom, at every
  screen size: never a side-by-side row. It's light blue, not the orange
  `--accent`, which read as an error there: a new `--primary-soft` token
  (`218 62% 93%`, `bg-primary-soft`), a high-lightness tint of the navy.
  `bg-primary/5` was tried first and reads gray over the blue-gray paper.
  On phones it's compact (`text-sm`), which keeps the first button on the
  first screen: the note ends at ~725px of 812.
- The closing line names the address instead of "Just reply to my
  email", because not every visitor arrives from John's email. It's a
  `mailto:` link so a phone can tap it.
- Links are now the logo, the banner's account link, the two "create your
  free account" links and the mailto; the two main buttons open the Add a
  Property dialog. **AuthLayout was dropped**: its gray `bg-secondary/30` and centered
login-card layout are what made v1 read as an auth page. v2 renders the
shared `PageHeader` with the same logo link AuthLayout uses (keeping
"every page has a header and a way home") on plain `bg-background`, then
a `max-w-2xl mx-auto px-4 md:px-8 py-6 md:py-12` column on phones and
tablets. **From `lg` (1024px) up the page widens to the app's "wide"
`max-w-6xl` and the hero goes two-column** (John, 2026-11-24, after
reviewing the single centered column on a big screen; this overrides
the spec's design decision 7): eyebrow, hook, button and note on the
left (5fr), the video on the right (7fr). The DOM order stays
hook, video, button so mobile is untouched; grid placement
(`lg:col-start`/`row-start`, video `row-span-2`) does the rearranging.
The hook uses `text-balance` so it breaks at the sentence instead of
orphaning "day." in the narrower column. The steps strip spans the full
width. At 375×812 the
first button and its note end at ~725px, inside the first screen;
if the hook ever grows past four lines at 375px, shrink it to
`text-[28px]` rather than let the button drop below the fold. The
`<video>` starts with no controls and no autoplay; a 72px
`bg-accent text-primary border border-primary` play button over the
poster calls `video.play()`, hides itself and turns native controls on.
The copy never states the video's length, how long free Pro lasts or
what it costs later. (The native controls, once on, show the running
time; that's the browser's, not page copy.)

**Poster card.** `client/public/video/postplotter-demo-poster.jpg` is a
designed 1280×800 card, not a video frame (no frame reads at 343px wide):
navy `#16294B`, `286 FT · CUSTOMER QUOTE` in JetBrains Mono, `$8,161.46`
in Archivo 800 (160px; ~42px tall at 343px), `→ QUOTE SENT` in the
accent tint. The numbers are real, from the demo recording. The price
sits low enough to stay clear of the play button at phone size (~9px
gap at 343px wide; check this if the card changes). Source is
`marketing/demo-video/poster.html`; regenerate with
`cd marketing/demo-video && node poster.js`.

**Burned-in captions.** Sound-off phone viewers rarely turn on a caption
track (and iOS often ignores `default` on one), so the captions are
burned into the video. `marketing/demo-video/captions.js` groups
whisper's word timings (`vo/transcript.json`, gitignored) into phrases
of at most two ~32-character lines, breaking at sentence ends, pauses
and commas, and preferring balanced lines that don't end on a word like
"your" or "the". It writes `marketing/demo-video/captions.ass`
(committed, the source of truth: Public Sans SemiBold 46px, cream on a
navy 85% bar, bottom center; fix a word by hand-editing it) and fixes
whisper's "post-plotter" to "PostPlotter". `node captions.js --burn`
then rebuilds `client/public/video/postplotter-demo.mp4` from the
full-quality inputs: `output/seg/*.mp4` (CRF 18 segments from
`record-synced.js`) plus `vo/elevenlabs.mp3`, not the compressed web
file. Homebrew's ffmpeg has no libass (no `subtitles`/`drawtext`
filter), so `--burn` renders each caption with Playwright in the real
web font and overlays the PNGs with ffmpeg; a libass-enabled ffmpeg
could burn the `.ass` directly. To regenerate: `node captions.js` (only
if the narration changed), then `node captions.js --burn`. The native
player controls cover the captions while paused or just after a tap,
and auto-hide during playback.

**Why the source travels as `?from=pros` instead of a GA query param.**
The original ask was `?src=email` on email links. That can't work:
`analytics.ts` never sends query strings to Google (password-reset links
carry a secret token there; see Privacy Policy above), and loosening
`sanitizePath` for one param is a privacy-sensitive change that would
deserve its own review. Instead the `/pros` path itself is the source
(only cold emails link to it), the button carries `?from=pros` to
sign-up, and `Register.tsx` adds `source: "pros"` to the existing
`sign_up` event only when `from` is exactly `"pros"`; everything else
still sends `{ method: "email" }`. The first play also sends
`demo_video_play` (no params, once per page load). Nothing about the
source is stored server-side.

**The try-first path needed a second carrier (2026-11-24).** A guest who
starts a fence from /pros signs up from the editor's "sign up to save"
prompt (`/register?propertyId=…&returnTo=…`), which has no `?from=pros`,
so `sign_up` would have shown no source for the most engaged visitors.
`client/src/lib/signupSource.ts` fixes it: /pros sets a
`sessionStorage` marker on mount, `Register.tsx` treats `?from=pros` OR
that marker as the pros source, and clears the marker once `sign_up` is
sent. It's per tab and dies with it, every access is try/catch'd (storage
can throw), and it's only ever read as that one event param. Caveat: a
visitor who opens /pros and later signs up some other way in the same
tab also counts as pros; for "did this sign-up see the outreach page",
that's the intended reading. All of this records nothing until
`VITE_GA_MEASUREMENT_ID` is set in production.

**The video lives in `client/public/video/`** and is served by the site
itself (CSP `default-src 'self'` already covers it; YouTube/Vimeo would
have needed `frame-src` opened and added their own links).
`postplotter-demo.mp4` is H.264 high, CRF 23, AAC 128k, `+faststart`,
1280×800, ~3.4 MB with captions (v2; built by `captions.js --burn`, see
above); the poster is the designed card above. The uncompressed
recording is deliberately not committed. To replace the video, encode
the same way and keep it under 10 MB.

Verified (v1 and again for v2) with `VITE_GA_MEASUREMENT_ID` set to a
fake ID and `window.gtag` stubbed: one `demo_video_play` per page load;
`sign_up` carried `source: "pros"` from `/register?from=pros` and not
from `/register` or `?from=email` (with `/api/register` stubbed, so no
accounts were made). 375px: zero overflow. v2 was also checked in
Playwright's WebKit engine with its iPhone 13 profile (inline play, not
fullscreen); that build logs four "Button failed to load …-placard"
errors from WebKit's own media controls, which a bare `<video controls>`
page with no app code reproduces, so they aren't this page's. Real iOS
Safari on a device is still the one unverified case (no Xcode here for
the Simulator).

## Page width/padding consistency pass (2026-08-30)

Prompted by direct feedback that every page's total width/padding felt
inconsistent — true, and worse in one dimension than "inconsistent
numbers": four pages had **no header at all**. Two separate fixes:

**Every "content page" now uses one of exactly two width/padding
combinations**, not whatever each page happened to pick:
- **Wide** (`max-w-6xl mx-auto p-4 md:p-8`) — browsing/dashboard pages
  with a real grid: `Properties.tsx` (was `max-w-7xl p-6 md:p-8` — a
  genuinely different width AND a different mobile padding value than
  every other page) and `PropertyOverview.tsx` (already this value —
  the standard was set to match it rather than the other way, less
  churn).
- **Narrow** (`max-w-2xl mx-auto p-4 md:p-8`) — reading/form/checklist
  pages: `Account.tsx`, `Privacy.tsx`, `BeforeYouDig.tsx`,
  `ShoppingList.tsx`. These were already identical to each other —
  confirmed live (same computed `className` on all four), not assumed.
- **Deliberately NOT forced into this mold**: `Editor.tsx` (full-bleed
  map + docked panel — a real, reviewed different layout, see "Editor
  panel layout" below) and `Dashboard.tsx`'s guest landing page
  (a marketing page with its own intentional per-section rhythm — hero,
  value props, verticals, steps, CTA — forcing one width across
  sections built to different visual weights would hurt it, not help).

**Login/Register/ForgotPassword/ResetPassword had literally no
header** — each was its own bare `flex items-center justify-center
min-h-screen` with a centered Card and nothing else: no logo, no way
back to `/` except the browser's own back button. Every other page
goes through `Layout.tsx` and gets the real header; these were a
silent, easy-to-not-notice exception (nothing crashes, it just quietly
never had one). Full `Layout` doesn't actually fit here though — its
nav (Add a Property, a Login button that would open ANOTHER login
form, the account menu) is either redundant or nonsensical mid-auth-
flow. New `client/src/components/AuthLayout.tsx` reuses Layout's exact
header markup/classes (logo mark, wordmark, height, border, blur) with
the nav/action content stripped, so switching between "logged out on
an auth page" and "logged out on any other page" reads as the same
app. All four pages now wrap in it.

**`not-found.tsx` got the same treatment, but needed more care** — it's
used TWO different ways across the app: as `App.tsx`'s catch-all route
(rendered completely bare, no Layout anywhere in the tree above it) and
as the "resource not found" branch inside several pages' own `*Content`
components (`PropertyOverviewContent`, `ShoppingListContent`,
`BeforeYouDigContent`, `Editor`'s own body), which are ALREADY nested
inside that page's own `<Layout>`. Making `NotFound` wrap its own
`<Layout>` would have fixed the first case and DOUBLE-HEADERED the
second — caught by actually grepping every `<NotFound />` call site
before changing anything, not assumed. Fixed the right way instead:
`NotFound` stays a lean, unwrapped component, and the handful of call
sites that truly had no `Layout` above them at all — `App.tsx`'s
catch-all route, and each page's OTHER early return for an invalid
route param (checked before that page's own `<Layout>` even renders) —
each add `<Layout>` at that specific call site. Verified live: a bad
URL and a valid-route/nonexistent-resource URL (`/properties/999999`)
both render exactly one header, not zero or two.

**Follow-up, same day: the header itself wasn't part of the column.**
The pass above standardized every PAGE's own content width, but missed
`Layout.tsx`'s header — its inner content row was `w-full` with no cap
at all, so on any screen wider than 1152px the logo/nav sat further out
than the "wide" content column below it, and their edges never lined
up (a real, visible misalignment on a normal desktop window, not an
edge case). Fixed by capping the header's inner row at the same
`max-w-6xl mx-auto` as the wide-page standard, with the same
`px-4 md:px-8` horizontal padding (was its own three-step `px-4 md:px-6
lg:px-8`, now two steps matching every page). The header's own
`border-b` still spans the full browser width on purpose — only the
content ROW is capped, same as a divider should. Narrow pages (the
`max-w-2xl` standard) now read as a centered, deliberately narrower
column INSET within that same header-defined column, rather than an
unrelated width — both share one `mx-auto` center line. Verified live
at 1600px: header and main content row report byte-identical
`getBoundingClientRect()` left/right/width (1152px, same edges) on a
wide page; a narrow page's content visibly nests inside the header's
column instead of just looking arbitrarily narrower.

## iOS Safari's own chrome overlapping the app's header (2026-09-14)

Reported with a real iPhone screenshot: on a fresh property's map
page, Safari's own translucent address-bar/toolbar sat directly on top
of the app's header (the "Add a Property" button, zoom controls) and
the top of the status pill — not a z-index fight between two pieces of
this app's own UI, but the OS browser's chrome rendering over content
that should have been positioned below it.

**Root cause: `100vh` in iOS Safari doesn't shrink when the browser's
own chrome is actually showing.** `Layout.tsx`'s outer shell (and
`AuthLayout.tsx`'s, and `QuotePlanView.tsx`'s three return paths) used
Tailwind's `h-screen`/`min-h-screen` — plain `height: 100vh`. iOS
Safari has always computed `100vh` against the LARGEST possible
viewport, as if its own address bar and toolbar were permanently
hidden, regardless of whether they're actually on screen. That makes a
`100vh`-tall layout taller than the space Safari is actually leaving
visible whenever its chrome IS showing, so content anchored to the top
of that oversized column — this app's own header — ends up positioned
in the same physical screen region the chrome is currently occupying.
Long-documented Safari behavior, not new, and not something any
z-index or positioning change on this app's side could fix, since it's
the browser's own UI compositing on top of the page.

**The real fix: `100dvh` instead of `100vh`.** The "dynamic viewport
height" unit — Safari 15.4+, and available in Tailwind 3.4+ (this
project's version) as `h-dvh`/`min-h-dvh` with no arbitrary-value
syntax needed — tracks the CURRENT actual visible viewport, shrinking
when chrome is showing and growing when it collapses, instead of
always assuming the largest case. Swapped in everywhere a full-page
`h-screen`/`min-h-screen` container existed: `Layout.tsx` (the one
from the report), `AuthLayout.tsx` (same shape of container, not
independently reported but the identical bug class), and all three of
`QuotePlanView.tsx`'s return paths (loading, error, and the real
map view). `toast.tsx`'s own `max-h-screen` on `ToastViewport` was
deliberately left alone — a ceiling on how tall the toast STACK can
grow before needing its own scroll, not a full-page layout container,
so it doesn't share this exact failure mode.

**Verification is honestly limited here, worth saying plainly**: this
project's browser-automation tooling runs a Chromium-based engine, not
real Safari, so the actual address-bar-collapsing behavior this bug
depends on can't be reproduced or screenshotted from this environment
— confirmed instead that `h-dvh`/`min-h-dvh` compile to real
`height/min-height: 100dvh` rules in the built CSS (not silently
dropped by an older Tailwind config), and that the layout still
renders correctly with zero regression at a normal mobile viewport
(`window.innerHeight` and the container's own computed height matching
exactly, no horizontal overflow). The underlying fix — `dvh` over
`vh` for exactly this class of bug — is the standard, widely-documented
one; a real before/after on an actual iPhone is the one confirmation
this session couldn't produce itself.

**A second, related iOS Safari chrome bug, same day, different
mechanism.** Reported with another real iPhone screenshot: "anytime a
green toast message appears, it stays for a few seconds and goes away,
but this green background stays" — Safari's own address-bar/toolbar
area itself was staying tinted green long after the actual toast had
disappeared. Not the same `100vh` bug as above (that one was about the
app's OWN layout rendering behind Safari's chrome); this is Safari
tinting its OWN UI. Root cause: with no `<meta name="theme-color">` set
at all (confirmed — none existed anywhere in `client/index.html`), iOS
Safari 15+ falls back to dynamically SAMPLING whatever color currently
sits at the top of the page and tints its own chrome to match. Since
`ToastViewport` is `fixed top-0 w-full` below the `sm:` breakpoint (see
the earlier duplicate-toast writeup above), a green success toast
briefly IS the color at the top of the page — and Safari's sampling
doesn't reliably re-trigger when that toast is removed from the DOM,
so the chrome stays tinted green from a page element that's already
gone.

**Fixed by giving Safari a fixed color instead of something to
sample**: added `<meta name="theme-color" content="#FFFFFF">` to
`client/index.html`, matching `--card` (index.css) — the app header's
own real background color, the thing actually sitting at the very top
of every page at rest, not `--background` (the muted page body, which
the header sits ON TOP of and is what a naive sampler would otherwise
occasionally catch during scroll/repaint). With an explicit
`theme-color` present, Safari uses that fixed value instead of
sampling page content at all, so this bug class doesn't have a
mechanism to occur through anymore, independent of what any toast (or
anything else transiently rendered at the top of the page) does.

Same honest verification limit as the `dvh` fix above: this session's
browser automation is Chromium-based, so Safari's own chrome-tinting
behavior can't be observed or screenshotted here. Confirmed instead
that the meta tag is present with the correct value in both the dev
server's live HTML and the production build's output (survives
minification), and that adding it introduced no other change to page
behavior. No PWA manifest exists in this project to conflict with it.
`npm run check` and `npm run build` both clean.

**The `theme-color` fix wasn't enough on its own — reported again, live,
with another real iPhone screenshot, same day.** `theme-color` fixes
Safari's DEFAULT/idle chrome color, but Safari's chrome ALSO does live
blur-behind-content compositing at the very top of the viewport — a
genuinely different mechanism that doesn't respect `theme-color` the
same way, and can still pick up whatever's really rendered there. Since
`ToastViewport` (`toast.tsx`) was `fixed top-0 w-full`, a green
success toast sat exactly in that sampled strip, and no amount of
"tell Safari the right default color" fixes a LIVE compositing read of
real content.

**The actual, reliable fix: never let a solid-colored toast touch the
true top edge at all.** Changed `ToastViewport`'s mobile position from
`top-0` to `top-20` — clears this app's own `h-16` header with a real
16px gap, so a toast now slides in just below the header instead of at
the physical screen edge. This doesn't depend on understanding or
trusting any Safari-specific heuristic — there's simply nothing left
for it to sample at the true edge, regardless of mechanism. Desktop
(`sm:bottom-0 sm:top-auto`) was never anchored to `top-0` and is
unaffected.

**A second, real, independent bug fixed in the same pass, found while
in this code, not confirmed as the cause but worth closing regardless**:
`use-toast.ts`'s `TOAST_REMOVE_DELAY` was `1000000` (16+ minutes) — a
well-known shadcn/ui scaffold default this app's history never
revisited. Radix's own Toast `Presence` unmounts the real DOM node once
its exit animation finishes (a few hundred ms), so this delay mainly
controlled how long a DISMISSED toast kept occupying this hook's own
`TOAST_LIMIT = 1` state slot — up to 16 minutes during which a second,
real toast firing would have nowhere to go. Dropped to `1000`.

Verified live: a real "Save Changes" click's success toast now measures
at `top: 80` (matching `top-20`'s 80px, confirmed via
`getBoundingClientRect()` on the actual `ToastPrimitives.Viewport`
element, not assumed from the class name alone) on a real 375px mobile
viewport — clearing the header with room to spare. Same honest
limitation as both fixes above: this session's browser automation is
Chromium, so Safari's own blur-compositing can't be directly observed
here; this fix is reasoned from first principles (nothing solid-colored
at the true edge = nothing to sample) rather than confirmed against
real Safari internals. `npm run check` and `npm run build` both clean;
test account/property deleted afterward.

## Editor panel layout — docked vs. floating

`Editor.tsx`'s right-hand panel (`RightPanel`) has two presentations,
chosen by `isPanelDocked = uiState === "SIDEBAR" || uiState === "EDITING"`.
Before a line exists (`INSTRUCTIONS`, `DRAWING`) it's a compact floating
card over the map — that's deliberate, focus belongs on the map while
there's nothing to review yet. Once there's a line to review (the line
list + material estimates, or a single line's edit detail) it docks as a
real flex sibling (`w-[480px] lg:w-[560px]`) and the map's flex-1
container actually shrinks to make room, instead of an unbounded card
floating over the map and spilling past its edge. This state — not
`EDITING` alone — is deliberately the one that gets the room, since it's
the one that grows as more is built (more lines, richer estimates).
Desktop only; mobile still uses the sidebar `Sheet`, untouched.

`MapEditorComponent.tsx` has a `ResizeObserver` on the Leaflet map's own
container that calls `invalidateSize()` on any resize — added because
Leaflet sizes its tile grid at mount time and doesn't notice a
CSS-driven resize on its own. This is what makes the dock/undock
transition (and the mobile sidebar sheet, and plain window resizes)
redraw cleanly instead of leaving stale/blank tile strips; it's
self-contained, so no explicit coordination is needed from `Editor.tsx`
when the layout changes.

Two other layout directions were explored and set aside for now: a
user-resizable split (drag the divider, remembered per device) and a
map/review mode toggle (map shrinks to a strip in review mode). The
docked approach was picked as the simplest to build and reason about;
revisit resizable specifically if a fixed width keeps needing to grow
again as more gets added to the panel.

## Map layers

`MapEditorComponent.tsx` stacks three free, no-key tile layers on the
Leaflet map, in this order: Esri satellite imagery (`TILE_NATIVE_ZOOM = 19`
is its real resolution ceiling — confirmed by fetching actual tiles; past
that Esri silently serves a placeholder image, not a 404), a transparent
Esri `Reference/World_Transportation` overlay for street name labels (not
`Reference/World_Boundaries_and_Places`, which looks like the obvious
choice by name but is only country/state/county boundaries — verified by
fetching real tiles before picking one), and `MAP_MAX_ZOOM = 22` as the
UI's actual zoom ceiling, deliberately set past the imagery's real
resolution so people can still zoom in for precise point placement — the
resulting blur past z19 is a conscious tradeoff, not a bug.

Before adding or swapping any tile source: fetch real tiles at real
coordinates and look at them before trusting a service's name or
LOD-list metadata — this file's git history has two cases (a tile
provider, a labels layer) where the obvious-sounding choice was wrong
and only fetching actual tiles caught it.

## Parcel boundaries — Mississippi only

`server/parcels.ts` (`lookupParcel(lat, lng)`) queries Mississippi's free,
public, live ArcGIS MapServer (`gis.mississippi.edu`, MARIS/MDEQ Cadastral
Framework — no key, no account) for the parcel polygon at a point, tried
against both its West and East layers since coverage isn't known ahead of
time. Wired to `GET /api/parcels/lookup?lat=&lng=`
(`api.parcels.lookup` in `shared/routes.ts`) and a "Show property line"
button in `MapEditorComponent.tsx` that looks up the current map center
and renders the boundary as a `<GeoJSON>` overlay.

**Only Mississippi is wired up.** Tennessee and Arkansas were evaluated
and explicitly not built yet:
- **Tennessee — re-evaluated 2026-09-10, a real live option now exists,
  deliberately skipped anyway.** A genuinely different, newer service
  than what the original pass found: `Tennessee_Property_Boundaries_
  Public_Use`, a public ArcGIS Online FeatureServer —
  `https://services1.arcgis.com/YuVBSS7Y1of2Qud1/arcgis/rest/services/
  Tennessee_Property_Boundaries_Public_Use/FeatureServer/0` — is a real,
  live, queryable-by-point service, the same shape as Mississippi's, NOT
  the vector-tile-only dataset the original research found (that
  assessment may be stale, or this may be a newer offering — either
  way, confirmed live, not assumed): tested against a real address in
  Madison County (Jackson, TN) and got back a correct parcel (owner,
  parcel ID, exact boundary) on a clean point-in-polygon hit.
  - **Same coverage gap as originally documented, now confirmed by
    name**: excludes Chester, Davidson (Nashville), Hamilton
    (Chattanooga), Hickman, Knox (Knoxville), Montgomery, Rutherford,
    Shelby (Memphis), and Williamson counties — 86 of 95 counties, but
    the 9 excluded ones are the state's four largest metro areas.
  - **The actual reason this wasn't built despite working**: the
    service's own license states "This service is not intended for
    commercial use" — a real legal question for a real product (even
    a free-beta one), not something to quietly build on top of. Given
    the coverage gap alone (excludes Nashville and Memphis, this app's
    other test region) plus the licensing question, explicitly decided
    to skip it for now rather than resolve the licensing question
    just to ship a feature that still wouldn't cover this app's own
    usual test city. Revisit if either changes — a real commercial-use-
    cleared source gets evaluated, or Memphis/Nashville-specific access
    opens up (see Shelby County note below, unchanged).
- **Shelby County (Memphis) specifically**: checked directly, not just
  assumed — `gis.shelbycountytn.gov` is behind Cloudflare bot protection
  (confirmed: a real request gets Cloudflare's challenge page, not data),
  and `maps.memphistn.gov`'s parcel layers require an auth token. Neither
  is free/programmatic today. Real path forward is emailing Shelby
  County's ReGIS admin about API access, not something to route around.
- **Arkansas**: only a bulk-download FTP shapefile source found
  (`ftp://ftp.geostor.arkansas.gov/`) — no live query API. Using it would
  mean importing the whole state into this app's own PostGIS-enabled DB
  and maintaining that import, not a quick add.

If extending this later, Mississippi's `server/parcels.ts` shape (query a
live ArcGIS MapServer by point, normalize to GeoJSON) is the template for
any other state that turns out to have the same kind of live, free,
queryable service — check for that shape specifically before assuming a
state's "open GIS data" is usable the same way.

**`gis.mississippi.edu` is down (found 2026-09-10, reported as "the
feature just stopped working")** — a real, external outage, not
something any code change caused. Confirmed directly: the domain
resolves in DNS, and a TLS handshake completes, but the connection
resets immediately after on every attempt (both `curl` and a real
browser engine) — not a 403/challenge page the way the retailer
bot-blocking elsewhere in this file looks, a genuine dead origin.
`maris.mississippi.edu`, a second host on the same infrastructure,
fails identically. The one alternate URL a search turned up
(`www.maris.state.ms.us`) doesn't even resolve in DNS anymore — a
retired domain, not a live fallback. Nothing to fix on this app's side
to bring it back; this is Mississippi's infrastructure, out of this
app's control.

**What WAS a real, fixable bug this surfaced**: `lookupParcel` used
`Promise.allSettled` on both layers and only ever checked the
FULFILLED results — when both layers rejected outright (this exact
outage), it silently fell through to `{ found: false }`, identical to
a genuine "checked, no parcel at this point." A real outage was
indistinguishable from "you're just not on a parcel," which is
backwards for an app with a stated policy elsewhere (see Before You
Dig) of never silently guessing without saying so. Fixed: `queryMsLayer`
now throws on a non-OK response instead of resolving `found: false`,
and `lookupParcel` throws a new `ParcelServiceUnavailableError` when
EVERY layer rejects — mapped to a real `503` in `server/routes.ts`
(distinct from both the `200 {found:false}` genuine-no-parcel case and
generic `500`s), with `useParcelLookup` (`use-projects.ts`) now
surfacing that specific message in its error toast instead of a
hardcoded generic one. Verified live: hit the endpoint directly during
the real live outage and confirmed a `503` with the honest message,
not a `200` — this fix is real and testable independent of whether/when
Mississippi's service ever comes back.

**The outage is still ongoing, days later (confirmed live 2026-09-14,
not assumed from the earlier note) — re-verified with a fresh `curl -v`:
TLS handshake completes and the certificate verifies clean, then the
actual request gets `Recv failure: Connection reset by peer`, byte-for-
byte the same failure mode as the original 2026-09-10 finding. Nothing
in this app changed or can change about that; it's still Mississippi's
own infrastructure.**

**"Show property line" used to render on every project's map,
everywhere — direct feedback fixed this (2026-09-14).** Three real
problems, reported together: the feature is effectively down right now
(the outage above), its one "not found" message named Mississippi and
told the user to "pan the map" even when they were in Tennessee (where
no amount of panning would ever find anything, since the state isn't
covered at all), and — independent of both — offering the button
unconditionally on every map was always going to be a bad experience
for the large majority of users outside the one state this ever
helps.

Fixed by actually gating the button on location, not just narrating the
limitation in a tooltip nobody reads. New `isLikelyInMississippi(lat,
lng)` (`MapEditorComponent.tsx`) — a plain, padded lat/lng bounding-box
check (real state-edge coordinates, padded outward so a property
genuinely near the border isn't wrongly hidden), deliberately NOT a
real state-line polygon lookup — that's a rectangle approximation, same
"close enough at the relevant scale" spirit as `squareCorner`'s local-
planar geometry elsewhere in this file. A new `MapCenterTracker`
(mounted unconditionally inside the map, using `useMapEvents({moveend})`
plus a mount-time read for the initial center) keeps a live `mapCenter`
in state; "Show property line" only renders when that center is
plausibly within Mississippi. Starts at `null` (unknown) rather than
defaulting to visible, so there's no flash-then-hide the instant a real
center comes in. "Hide property line" stays reachable via `|| parcel`
even if a result is already showing and the map gets panned just
outside the box afterward — dismissing what's already on screen should
always be possible.

The remaining "not found" toast (a genuine 200, checked successfully,
no parcel at this exact point) no longer mentions Mississippi or
suggests panning as if state coverage were still in question — since
the button itself now only appears when the center is already judged
to be in Mississippi, reaching this toast means the state was never the
problem. Reworded to name the two things that ARE still true: the exact
point isn't centered on a parcel, or this specific spot is a genuine
gap in the underlying data.

Verified live: a real Mississippi property (Jackson) shows the button;
a real Tennessee property (Memphis, MS_BOUNDS padding tested — Memphis
sits close enough to the state line to be a meaningful edge case, and
correctly falls just outside the padded box) shows neither button at
all; the live outage's own 503 message still fires correctly and still
accurately names Mississippi, since that's genuinely whose service is
down. Zero console errors. `npm run check` and `npm run build` both
clean; test account/properties deleted afterward.

## Deployment

**Canonical target: the Hostinger VPS** (`srv1070754.hstgr.cloud`), run as a
single Node process serving both API and static client:

```bash
npm run build   # tsx script/build.ts — vite build + esbuild-bundles server to dist/index.cjs
npm run start   # NODE_ENV=production node dist/index.cjs
```

`server/static.ts` serves `dist/public` and falls back to `index.html` for
client-side routing. `PORT` env var controls the listen port (default 5051
in dev per `server/index.ts`; check what's actually set on the VPS for prod).

**Removed.** The `.replit` file, the three `@replit/vite-plugin-*` dev
dependencies (`vite.config.ts` used to conditionally load two of them
behind a `REPL_ID` check, and unconditionally loaded the third —
`runtime-error-modal` — in every environment), and the unused `@assets`
alias (`vite.config.ts` pointed it at an `attached_assets/` directory
that didn't exist and nothing imported from it) were all confirmed
unused outside Replit's environment and deleted. The site's favicon
was also still Replit's literal logo (the orange checkerboard icon) —
replaced with the actual brand mark (the same folded-map icon + deep
green used in the nav, `client/src/components/Layout.tsx`).

`script/build.ts`'s esbuild `allowlist` still references packages this
project doesn't use (`stripe`, `openai`, `multer`, `nanoid`, `cors`, etc.) —
leftover from whatever template generated the script. Harmless but should be
trimmed to what's actually a dependency here.

**Docker deployment via Hostinger's Docker Manager (2026-08-30/31): added,
alongside the non-Docker path above (not a replacement).** User wanted the
app visible/manageable from Hostinger's own dashboard rather than a plain
SSH-and-`npm run start` process. `Dockerfile` is a two-stage build — stage
one runs the existing `npm run build` with the full dependency tree, stage
two copies just `dist/` plus a `npm prune --omit=dev`'d `node_modules`
(the esbuild bundle only inlines a small allowlist of server deps, see
above — everything else needs to actually exist at runtime). Verified
without a local Docker daemon (none installed here) by replicating the
exact sequence — `npm ci` → `npm run build` → `npm prune --omit=dev` →
`node dist/index.cjs` — in an isolated copy; booted cleanly, served a
real `200`.

Hostinger's Docker Manager can only *pull* an already-built, publicly
hosted image — it can't build from source (a `docker-compose.yml` with
`build: .` gets rejected there, confirmed live by Hostinger's own error
message). `.github/workflows/docker-publish.yml` builds the same
Dockerfile and pushes it to `ghcr.io/johnslloyd/mapmyfence:latest` on
every push to main — no Docker Hub account, uses the repo's own
`GITHUB_TOKEN`. One manual one-time step this can't automate: the ghcr.io
package starts *private*, and Hostinger can't authenticate to pull a
private one — has to be flipped to Public once, in GitHub's Packages UI.
`docker-compose.yml` points at that image; Hostinger's Docker Manager
consumes it via **the raw GitHub URL**, not the repo page.

**One build ARG, unlike every runtime env var above (2026-09-10)**:
`VITE_MAPBOX_TOKEN` (see Account tiers' Mapbox writeup) has to be a
GitHub Actions repo secret of that exact name, NOT a Docker Manager
runtime env var — Vite bakes it into the compiled JS during `npm run
build`, which happens inside this workflow's Docker build step, long
before Hostinger ever runs the resulting image. `docker-publish.yml`
passes it through as a `build-args` entry; the Dockerfile declares it
as `ARG VITE_MAPBOX_TOKEN` right before the build stage's `npm run
build`. Leaving the secret unset is safe — every account just gets the
existing free Esri map, confirmed live.

**Temporary sharing subdomain — `myyardmanager.johnlloyd.cloud`, via
Traefik (Hostinger's reverse proxy) — added so testers don't need the
VPS's raw IP.** Real gotcha, not obvious from Hostinger's own support
chat: pointing a Traefik-managed subdomain at a container needs explicit
`traefik.*` Docker labels on the service — without them, Traefik falls
back to its default self-signed cert (a browser privacy warning) and a
404, which is genuinely confusing since it looks like the app itself is
broken rather than "no route exists yet." `docker-compose.yml`'s
`labels:` block: `entrypoints=websecure` and `certresolver=letsencrypt`
confirmed correct by Hostinger support for Docker Manager specifically
(not guessable from generic Traefik docs — these are Hostinger's own
static config names). Router/service name in the labels is `mapmyfence`
— matching Hostinger's own example AND the actual Docker Manager
**project** name for this app, which is still literally "MapMyFence"
on Hostinger's side (the in-app product rename never touched Hostinger's
own project naming) — used deliberately instead of this repo's current
`myyardmanager` image name, in case Docker Manager expects the router
label prefix to match its project name internally.

**A real, separate bug this surfaced: raw Postgres/Drizzle errors —
including literal SQL, bound parameters, and a user's email — were
leaking straight to the browser's Network tab on any unexpected server
error.** `server/index.ts`'s catch-all error middleware was sending
`err.message` to the client verbatim for every error, with no
production/dev distinction. Confirmed live: the actual production outage
(new-user registration and login both failing) turned out to be a
`ENETUNREACH` — Supabase's *direct* database connection now resolves to
an IPv6 address in this region, and the VPS/Docker networking has no
real IPv6 route, so every connection attempt failed before the query
ever ran. Real fix for THAT is infra-only (swap `DATABASE_URL` to
Supabase's Session Pooler connection string, which is IPv4-compatible —
no code change, `.env` only) — but diagnosing it live meant that raw
error message really did leak to a real user's browser first, which is
its own genuine problem independent of whatever the underlying error
happens to be. Fixed: in production, any error reaching this catch-all
with a 5xx now gets a generic "Something went wrong on our end" message
client-side — every INTENTIONAL, user-facing error (wrong password, an
expired reset link, hitting the free-plan property limit, ...) is
already sent directly via its own route handler's own
`res.status(...).json(...)` call, never through this generic path, so
nothing legitimate got quieter. The full original error (real cause
included) still reaches `console.error` server-side, unchanged —
that's what actually diagnosed the `ENETUNREACH` in the first place, and
stays available to whoever has server/container log access.

## Database migrations — expect an interactive prompt

`npm run db:push` needs a real terminal: `connect-pg-simple`'s `session`
table exists in the database but is intentionally **not** declared in
`shared/schema.ts` (Drizzle doesn't manage it). Every time you add or remove
a table, `drizzle-kit push` sees the undeclared `session` table and asks
whether your new/removed table is actually a rename of it. It never is —
always pick **"+ `<table>` create table"** (or the equivalent plain
create/drop), never a `session › ...` rename option. This can't be
automated away without either declaring `session` in the schema (then
Drizzle would try to manage a table it doesn't own) or switching session
stores — not worth it for a prompt you answer once per migration.

**Workaround for a non-interactive session (Claude Code, CI, etc.):**
`text(name, { enum: [...] })` columns (`products.type`, `.store`, the new
`.material`) are NOT native Postgres enums — Drizzle's `enum` option is
TypeScript-only, so adding a new allowed string value (e.g. `"fasteners"`
to `products.type`) needs no migration at all, just update the type and
insert rows. A genuinely new *column* still needs a real `ALTER TABLE`,
which can be run directly against `pool` (`server/db.ts`) with a
one-off script — safe for a simple additive, nullable column (see how
`products.material` was added) since it can't collide with the
`session`-table ambiguity above, which is specific to `drizzle-kit push`'s
own diffing. This is NOT a substitute for `db:push` in general — it's a
narrow escape hatch for exactly "add one nullable column, need it now,
no interactive terminal available." A destructive or renaming change
still genuinely needs a human at `db:push`.

**Extended to a brand new table (2026-08-28, `yardBoundaries` /
`yardBoundaryPoints` — see "Lawn-care vertical" above):** the same
reasoning covers a genuinely new, non-destructive table too, not just a
new column — a `CREATE TABLE IF NOT EXISTS` run directly against `pool`.
A table that didn't exist before this can't possibly be the rename
candidate `db:push`'s `session`-ambiguity prompt is asking about (that
prompt is specifically "does this new table's column signature match an
existing table I might have renamed" — there's no existing signature to
match), so it's arguably even safer than the additive-column case. Still
NOT a substitute for `db:push` for anything destructive, renaming, or
touching an *existing* table's shape.

## Admin panel

Read-only, server-side gated on `users.isAdmin` (added alongside Pro
account tiers — see that section for `users.plan`/`isAdmin` schema
history). Every route lives under `/api/admin/*`, protected by an
`isAdmin` Express middleware (`server/routes.ts`) checked on the
server on every request — never just a hidden nav link, since a
client-side-only gate isn't real access control. A non-admin gets a
403, not a 404 — this app has no reason to hide that admin routes
exist, only to enforce who can use them. Every view is audit-logged
through the same `logEvent` funnel-logging mechanism as everything
else (`admin_viewed_users`, `admin_viewed_user`, `admin_viewed_project`
event types), not a separate audit system.

`Admin.tsx` (`/admin`): a searchable user table (email, plan,
property/project counts, joined date) and an Activity tab listing
recent events across the whole app. `AdminUserDetail.tsx`
(`/admin/users/:id`): drill-down into one user's properties and
projects, same shape a user sees on their own `/properties`. Both
self-enforce their own auth+isAdmin redirect directly in the component
(same pattern as `Account.tsx`), registered in `App.tsx` as plain
routes rather than `ProtectedRoute` — the real gate is server-side.

**Open a fence project's diagram, line detail, and materials cost
(2026-09-01).** Direct ask: view the actual fence line a user drew and
what it's estimated to cost, from the admin side — `AdminUserDetail.tsx`
previously only listed a user's projects by name/status/type icon, no
way to see what was actually inside one. Every FENCE project row (not
`lawn_care` — no fence lines to show there yet) is now a button that
opens a dialog with:

- The real plan diagram — `PlanThumbnail` (`client/src/lib/
  planPreview.tsx`), the same component the Dossier page and the
  Properties grid already share, reused rather than rebuilt a third
  time.
- Total length / est. cost / gate count, and each fence line's own
  name/length/material/height (a project can hold more than one line).
- The full materials breakdown and total — `calculateEstimate`'s real
  output, grouped and consolidated with the exact same
  `STORE_LABELS`/`MATERIAL_TYPE_LABELS`/`MATERIAL_TYPE_ORDER`/
  `consolidateMaterials` helpers (`client/src/lib/estimates.ts`) the
  editor sidebar and shopping list use — a store picker appears when
  more than one store prices everything the project needs, identical
  "Best price" logic.

**New admin-only endpoint, not a reuse of the regular one**: the
existing `/api/projects/:id/estimates` route calls
`storage.getProject(id, userId)`, which is ownership-gated to the
REQUESTING user — exactly wrong for viewing someone else's project.
`storage.getProjectWithLines(id)` (the private helper every project
mutation already used internally to return fresh data) has no such
check at all, so it was made a public `IStorage` method and given its
own route, `GET /api/admin/projects/:id` (`api.admin.getProject`,
`shared/routes.ts`) — gated by the `isAdmin` middleware instead of a
userId match, computing the same `calculateEstimate` call inline and
returning `{ project, estimate }` together in one response. `events.type`
gained `"admin_viewed_project"` (a TS-only Drizzle enum value, no
migration needed — see Database migrations below) logged with the
viewing admin as `userId` and the project owner as `targetUserId`,
same convention `admin_viewed_user` already established.

**A real accessibility bug caught live, not assumed**: the dialog's
`DialogTitle` only rendered once project data loaded, leaving Radix's
required title element absent during the loading-skeleton render —
confirmed via a genuine Radix console error (`DialogContent requires a
DialogTitle`), not a hypothetical. Fixed by moving `DialogHeader`
outside the loading conditional entirely, rendering a plain "Loading
project…" title until the real one is available, so a `DialogTitle`
is present on every render, not just the loaded one.

Verified live end-to-end: registered two fresh test accounts (one as
the data owner, one granted admin via `script/_grant_admin.ts`) rather
than reusing an existing account, specifically to prove this works
cross-user, not just on data the viewing admin happens to also own;
created a real property/fence line/gate via direct API calls, opened
it from the admin side, and confirmed the diagram rendered the real
line and gate marker, the stats matched what the line/gate actually
were, and the materials list correctly showed only Lowe's (Home
Depot drops out for any project with a gate, since HD gate hardware
isn't seeded yet — see "Gates on wooden fences" — confirming the
admin route reuses the exact same store-eligibility rule, not a
simplified copy). Reproduced the Radix warning first, then confirmed
it was gone in a fresh tab after the fix (the mid-session tab still
briefly showed the old error — the documented stale-console-replay
gotcha elsewhere in this file, not a real regression).

**Delete a user's account (2026-09-04) — the one admin action that
isn't read-only.** Direct request. This is a REAL, permanent delete —
matches how the existing self-serve "Delete Account" flow
(`Account.tsx`) is already worded ("Delete Account," not "Deactivate"),
just automated here instead of "email us and we'll take care of it."

**The actual engineering question was cascade correctness, not the
button.** `properties.userId → users.id` has no `onDelete` cascade
(deliberate — an orphaned property was never meant to silently vanish
on its own), while `properties → projects → fenceLines →
{coordinates, gates}`, and `yardBoundaries → yardBoundaryPoints`, all
already cascade cleanly from `properties.id` (confirmed via a real grep
of every `.references()` in `shared/schema.ts` before writing any
delete logic, not assumed). So a direct `DELETE FROM users` would fail
outright with a foreign-key violation the moment the target owns even
one property. `storage.deleteUserAndData(id)`
(`server/storage.ts`) wraps both steps in one `db.transaction`: delete
every property the user owns first (which cascades everything under
them automatically), then the user row itself. `events.userId`/
`.targetUserId` are plain `text` columns with no FK constraint, so they
don't block this either way — left as a legitimate historical record
after a delete, same as any event already referencing a since-deleted
property/project.

**New route, `DELETE /api/admin/users/:id`** (`api.admin.deleteUser`,
`shared/routes.ts`), gated by the same `isAdmin` middleware as every
other admin route, plus one route-level guard of its own: **an admin
can't delete their own account through this panel** — a slip here would
lock them out with no self-serve way back in, a materially worse
failure mode than the same click on anyone else's row, so it's checked
server-side (400) before anything else, not just hidden client-side.
`AdminUserDetail.tsx` hides the button entirely when viewing your own
account for the same reason (belt-and-suspenders, not the actual
gate). Logged as a new `admin_deleted_user` event type — the one
`admin_*` event that's an ACTION, not a view; `targetUserId` points at
a user row that's gone the instant after the event is written, which
is fine, same no-FK-constraint reasoning as above.

**UI: `AlertDialog`, not a plain confirm click** — something this
irreversible gets a real second step, and the confirmation names
exactly what's being removed (the target's actual email, and their
real property count: "and their 1 property" / "and all 3 properties" /
"and any properties" for zero — not a generic "are you sure?"),
matching the style `shadcn`'s `AlertDialog` is built for and this app
already uses for other destructive confirms.

Verified live end-to-end, not just typechecked: created a genuinely
fresh test account with a real property → project → fence line (2
coordinates) → gate, deleted it from the admin side, then queried
`DATABASE_URL` directly (bypassing the API entirely) to confirm all six
rows — user, property, project, fence line, coordinates, gate — were
actually gone, not just unreachable through the now-401'd owner
session. Separately confirmed the self-delete guard: called the route
against the logged-in admin's own id directly and got the exact 400 +
message back, and confirmed the resulting `admin_deleted_user` event
recorded the right admin as `userId` and the deleted id as
`targetUserId` (with `targetUserEmail` correctly `null`, since that
join has nothing left to resolve).

**Approve/dismiss a Pro access request (2026-09-10) — the second and
third admin actions that aren't read-only.** See the "Pro access:
manual approval + Mapbox imagery" section (under Account tiers) for the
full writeup — `ProRequestBanner` on this same page is where an admin
actually acts on a request the notification email linked them to.

**A "Businesses" tab — create a business and manage its roster
(2026-09-10), prompted directly by the user asking "how do I sign up
for a business account?"** Real gap surfaced by that question: every
`api.admin.*Organization*` route (list/get/create a business, add/
remove/promote/demote a member) has existed since Phase 0, but NONE of
it ever got a client UI — creating a business or helping one with its
roster meant a raw `curl` call, every time, forever. This closes that
gap with zero new server routes or schema — purely `Admin.tsx` (a new
`OrganizationsTab`) and `use-admin.ts` (six new hooks) wired onto
routes that were already fully built and tested in Phase 0.

`OrganizationsTab`: every business, an expandable row per business
(click to reveal its roster inline, reusing `getOrganization`'s
`{organization, members}` shape), and a `CreateOrganizationDialog`
(business name + owner's email — the owner needs an existing free
PostPlotter account already, same "no shadow accounts" rule Phase 0
established for both the admin and self-service member-add flows).
Each expanded roster gets the SAME add/promote/demote/remove actions
`Business.tsx`'s self-service `RosterSection` already gives a
business's own admin — deliberately mirrored, not reduced, so a
platform Staff account can genuinely help a business (onboarding, or
assisting a stuck pilot) rather than only being able to create it and
walk away. The page header's stale "Read-only. Every view on this page
is logged." (already inaccurate before this — delete-user and approve/
dismiss-pro predate it) is fixed to "Every view and edit here is
logged," and the file's own top-of-file comment listing this page's
real edit actions is updated to include this as the third/fourth.

Verified live end-to-end through the real UI: created a genuine new
business via the actual dialog (not the API directly) and confirmed
its first admin's `isPro` flipped to `true` immediately via a direct
`/api/user` check on that account; the new business appeared in the
list without a manual refresh; expanding an existing business's row
showed its real roster with working invite/promote/demote/remove
controls. Test accounts and businesses created for this were deleted
afterward; `npm run build` re-confirmed clean.

**Click through an activity-feed event to the real map (2026-09-11).**
Direct ask: "when I see someone mapped a fence, let me click on a link
to get this view" — referring to the real, read-only satellite map
just built for the customer-facing quote plan page (Business accounts
Phase 5's follow-up, above), not `AdminUserDetail.tsx`'s existing
abstract `PlanThumbnail` dialog.

**Zero new server routes or schema needed** — `GET /api/admin/projects/
:id` (`useAdminProject`, already fetched by `AdminUserDetail.tsx`'s own
project dialog) already returns the full `ProjectWithLines` shape
(fence lines with real `coordinates`, `gates` including `type`, plus
the parent `property`'s `address`/`userId`), and `GET /api/admin/events`
(`useAdminEvents`) already returns each event's raw `projectId` field —
this was purely additive client-side work.

New `client/src/pages/AdminProjectMapView.tsx` at
`/admin/projects/:id/map` (registered in `App.tsx`, same self-enforced
auth+`isAdmin` redirect pattern as `Admin.tsx`/`AdminUserDetail.tsx` —
`ProtectedRoute` is a no-op passthrough, the real gate is server-side).
Same "no stripped-down clone of `MapEditorComponent` needed" reasoning
as the quote plan page: `editingLine={null}` + no mutation callbacks
already makes it correctly inert, and the existing `readOnly` prop
handles the one status-bar string that doesn't become correct for
free. `isPro` is hardcoded `false` here too, same reasoning as the
public quote page — an admin's own map view has no reason to spend a
business's/the platform's paid Mapbox usage either. Unlike the public,
no-login quote view, this page is authenticated and wrapped in the
real `Layout` (nav included, not a bare header) — an admin should be
able to get back to the rest of the admin panel normally, not land on
an isolated page with no way out but the browser's back button. A
small "Admin view only" badge card (project name/address/total length/
gate count, plus a "View account" link straight to the property
owner's `AdminUserDetail` page) floats top-right, and a "Back to Admin"
link floats top-left — deliberately not the same top-left slot the
badge card used on the quote page before its own fix above, so this
new page never had the zoom-control overlap bug to begin with.

**The link itself, added in two places**: `Admin.tsx`'s `ActivityTab`
event rows now show a "View map →" link whenever the event carries a
`projectId` — deliberately not scoped to just the literal
`fence_line_created` event the user named, since `project_created`/
`estimate_viewed`/`admin_viewed_project` events all carry the same
`projectId` and would reasonably want the same "go see the real thing"
link, at no extra cost. `AdminUserDetail.tsx`'s existing project dialog
(the one showing the abstract `PlanThumbnail`) also gained a "View real
map →" link below its diagram, pointing at the same route — a natural,
low-risk extension since the exact same page now serves that entry
point too, not something the user asked for directly.

Verified live end-to-end: created a real throwaway business/property/
fence line, confirmed the Activity tab's "Fence line drawn" event for
that account showed a working "View map →" link resolving to the
correct project id; opened it and confirmed real satellite imagery, the
actual drawn line with correct per-segment distance tooltips, the badge
card and back-link both rendering correctly positioned, and
`.leaflet-marker-draggable` matching zero elements (genuinely
non-draggable, not just visually suggested to be); separately opened
`AdminUserDetail.tsx`'s project dialog for the same account and
confirmed its new "View real map →" link resolves to the identical
route. Test data deleted afterward; `npm run build` re-confirmed clean.

## Admin: send a property to a user (2026-12-01)

For helping early users: an admin (`users.isAdmin`) creates a property
on their own account, draws the fence in the normal editor, then hands
it to an existing user by email. Design choices were made with the user
before building:

- **Transfer, not copy.** `properties.userId` moves to the recipient in
  one UPDATE (`storage.transferProperty`). Everything under a property
  (projects, fence lines, coordinates, gates, yard boundary) hangs off
  `properties.id`, so it follows with no other row touched. The property
  leaves the admin's account. No new table.
- **Only the admin's own properties.** `POST /api/admin/properties/:id/send`
  (`api.admin.sendProperty`, `isAdmin`-gated) looks the property up with
  `storage.getProperty(id, adminId)`, so it can't reassign another
  user's property. Sending to yourself is a 400.
- **No account for that email → 404 with `code: "no_account"`**, nothing
  created (no shadow accounts). The dialog shows its own screen for this:
  why it was blocked, that the property is still on the admin's account,
  and a copyable `/register` link to send them. Lookup tries the email
  as typed, then lowercased (registration doesn't normalize case).
- **Free-plan property limit does not apply** to a received property;
  the recipient's own later creates are still capped as usual.
- **The recipient gets an email** ("Your fence plan is ready in
  PostPlotter", linking `/properties/:id`), via `sendEmail`. The
  response's `emailSent` says whether it went out; the dialog tells the
  admin to contact them if not. Console-logged locally, as always.
- Logged as `admin_sent_property` (`userId` = admin, `targetUserId` =
  recipient, `propertyId`).

**UI**: a "Send to a user" button under "Edit Property" on
`PropertyOverview.tsx`, shown only when the viewer is an admin AND owns
the property. `SendPropertyDialog.tsx` has three states (email form,
no-account screen, done screen); the hook is `useAdminSendProperty`
(`use-admin.ts`), which throws `SendPropertyError` carrying `code` so
the dialog can tell "no account" from other errors. After a send,
closing the dialog leaves the page for `/properties`, since the
property isn't the admin's anymore. Nothing was added to `Admin.tsx` /
`AdminUserDetail.tsx`; the done screen links to the recipient's admin
detail page.

Verified live on a separate dev server (port 5053, another session's
server held 5051) with two throwaway accounts: a non-admin got 403;
after granting admin, drew a 3-post, 318 ft line in the editor, tried an
email with no account (the no-account screen showed, nothing moved),
then sent to the recipient. The recipient's `/properties` showed it
(the 1-property redirect landed them on it, with no Send button), the
editor opened with the line intact and estimates computed; the admin's
list was empty and a second send by them 404'd; the event row and the
console-logged email were correct. `npm run check` and `npm run build`
clean; both accounts, the property and their events deleted.

## Usage event logging

`server/events.ts` has a `logEvent(type, {projectId, userId})` — local-only
(own `events` table, no external analytics service or API key). Fire-and-
forget: failures are caught and logged to stderr, never break the request,
so it's safe to call even before the table exists. Wired at four funnel
points: `account_created`, `project_created`, `fence_line_created`,
`estimate_viewed`. Add new event types to the `type` enum in
`shared/schema.ts` rather than passing arbitrary strings.

## Environment

- `DATABASE_URL` — Supabase Postgres connection string. **This has been
  rotated once already** after an earlier version was committed to git
  history in commit `0409042`. Never commit `.env` (it's gitignored now,
  keep it that way) — check `git status` before committing if you're ever
  touching env-related files.
- `SESSION_SECRET` — **set as a real value on the VPS (2026-09-04)**,
  alongside confirming TLS and flipping `cookie.secure` — see this file's
  "Security settings" section. Still falls back to a hardcoded default
  (`"secret_key"`) in `server/index.ts` for local dev only; don't rely on
  that fallback anywhere real traffic reaches the app.
- `RESEND_API_KEY` — **set, domain verified (2026-09-08).** Used by
  `server/email.ts` for password-reset emails and (2026-09-10) the
  Pro-request admin notification. Without it, `sendEmail` logs to the
  server console instead of sending — still true for local dev, where
  no key is set on purpose (keeps both flows fully testable without
  live credentials). `EMAIL_FROM` (optional) overrides the default
  `PostPlotter <onboarding@resend.dev>` sender.
- `VITE_GA_MEASUREMENT_ID` — **not set yet** (2026-09-20). The Google
  Analytics 4 Measurement ID (`G-XXXXXXXXXX`, from GA Admin → Data
  streams). Build-time only, same as the Mapbox token: add it as a
  GitHub Actions repo secret of this exact name and the image build
  picks it up. Unset = no analytics script loads. Also turn off
  "Page changes based on browser history events" in the stream's
  Enhanced measurement (see Privacy Policy section).
- `VITE_ARCGIS_API_KEY` — **not set yet** (2026-12-01). Optional free
  ArcGIS developer key sent with Esri address searches; build-time, same
  as the Mapbox token (GitHub Actions secret of this name). Unset =
  searches go to Esri without a key. See "Address search: Esri
  geocoding..." for why it's worth setting.
- `VITE_MAPBOX_TOKEN` — **not set anywhere yet.** A client-exposed env
  var (Vite's `VITE_` prefix convention — the first one this project has
  used; no `vite.config.ts` change needed for it to work) gating the
  Pro-only Mapbox satellite imagery in `MapEditorComponent.tsx` — see
  the "Account tiers" section's Mapbox writeup. Without it, EVERY
  account (Pro included) falls back to the existing free Esri map,
  confirmed live — a Pro account never sees a broken/blank map just
  because this hasn't been set yet.

## Commands

```bash
npm run dev      # tsx server/index.ts, NODE_ENV=development — serves API + Vite dev middleware on one port
npm run check     # tsc typecheck, no emit
npm run db:push   # drizzle-kit push using .env's DATABASE_URL — needs a real terminal, see Migrations above
npm run db:seed   # tsx script/seed.ts — seeds the products table with real Lowe's listings
npm run build     # production build (see Deployment)
npm run start     # run production build
```

**`npm run dev` does NOT watch/auto-restart** — plain `tsx server/index.ts`,
no `--watch` flag, no nodemon. Vite's dev middleware hot-reloads CLIENT
changes on its own, but any edit to `server/**` or `shared/**` needs the
dev process manually stopped and restarted before it takes effect — found
the hard way while building gates (2026-08-29): new routes/schema/storage
code typechecked clean but a live request against them just fell through
to Vite's SPA `index.html` fallback, because the running process was still
serving the pre-edit server code. If a server-side change isn't taking
effect and there's no obvious reason why, restart the dev server before
debugging further.

No test suite or CI currently exists. There's no `npm test` — don't assume
one and don't invent test infra unasked; flag it if it becomes a blocker.

**Resolved**: the `events` table (see Usage event logging) is confirmed
present in the real database — checked directly, not assumed from an
older session's note.

## Known dead files

- ~~`server/db.ts.save`~~ — removed.
- `client/src/components/ui/sidebar.tsx` — a full shadcn collapsible
  app-sidebar primitive (`SidebarProvider`, `SidebarTrigger`, etc.),
  never imported anywhere. The app's real right-hand panel is the
  hand-rolled `EditorSidebar` in `Editor.tsx`. Its `--sidebar-*` tokens
  in `tailwind.config.ts` are unwired the same way `--card-border` was
  (see Brand section) — left alone since nothing renders it; wire or
  remove together if this component is ever actually adopted.
