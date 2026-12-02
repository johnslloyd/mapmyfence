// Free, live parcel-boundary lookup. Mississippi only for now (see CLAUDE.md
// "Parcel boundaries" section for why Tennessee/Arkansas aren't wired up yet).
//
// Source: Mississippi's statewide Cadastral Framework, a public ArcGIS
// MapServer maintained by MARIS/MDEQ — no API key, no account. The state is
// split across two layers (west/east); we don't know which one covers a
// given point ahead of time, so both are queried and whichever actually
// contains the point wins.
const MS_PARCELS_BASE =
  "https://gis.mississippi.edu/server/rest/services/Cadastral/MS_Parcels_August_2024/MapServer";
const MS_LAYER_IDS = [1, 2] as const; // West, East

const FETCH_TIMEOUT_MS = 10_000;

export type ParcelLookupResult =
  | {
      found: true;
      source: "mississippi";
      parcelId: string;
      ownerName: string | null;
      siteAddress: string | null;
      geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon;
    }
  | { found: false };

// Thrown by lookupParcel when the upstream service itself couldn't be
// reached at all (both layers failed) — deliberately distinct from a
// genuine, successful "checked, no parcel here" result. Found live
// (2026-09-10): gis.mississippi.edu was completely unreachable (TLS
// handshake completes, then the connection resets — not a 404/403, a
// real outage of the whole host; a second host on the same
// infrastructure, maris.mississippi.edu, failed identically, and the
// one alternate URL that turned up in a search, www.maris.state.ms.us,
// doesn't even resolve in DNS — a dead domain, not a live fallback).
// Before this distinction existed, an outage like this silently
// returned {found: false} — indistinguishable from a real "no parcel
// at this point," which is exactly backwards for an app that already
// has a stated policy (see CLAUDE.md's Before You Dig section) of never
// silently guessing without saying so.
export class ParcelServiceUnavailableError extends Error {}

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function queryMsLayer(
  layerId: number,
  lat: number,
  lng: number,
): Promise<ParcelLookupResult> {
  const params = new URLSearchParams({
    geometry: `${lng},${lat}`,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    outFields: "PARNO,OWNNAME,SITEADD",
    returnGeometry: "true",
    f: "geojson",
  });

  const res = await fetchWithTimeout(`${MS_PARCELS_BASE}/${layerId}/query?${params}`);
  // A non-OK response from the service itself is "couldn't check," not
  // "checked, no parcel here" — throwing (instead of resolving with
  // found: false) lets lookupParcel below tell those two cases apart.
  if (!res.ok) throw new Error(`MS parcel layer ${layerId} returned ${res.status}`);

  const data = await res.json();
  const feature = data?.features?.[0];
  if (!feature?.geometry) return { found: false };

  return {
    found: true,
    source: "mississippi",
    parcelId: feature.properties?.PARNO?.trim() ?? "unknown",
    ownerName: feature.properties?.OWNNAME?.trim() || null,
    siteAddress: feature.properties?.SITEADD?.trim() || null,
    geometry: feature.geometry,
  };
}

export async function lookupParcel(lat: number, lng: number): Promise<ParcelLookupResult> {
  const results = await Promise.allSettled(
    MS_LAYER_IDS.map((id) => queryMsLayer(id, lat, lng)),
  );

  for (const result of results) {
    if (result.status === "fulfilled" && result.value.found) {
      return result.value;
    }
  }

  // At least one layer resolved successfully (even if found: false) —
  // a real, trustworthy answer: this point genuinely isn't on a parcel.
  if (results.some((r) => r.status === "fulfilled")) {
    return { found: false };
  }

  // BOTH layers rejected — the service itself couldn't be reached at
  // all, not "checked, no parcel here." See ParcelServiceUnavailableError's
  // own comment above.
  console.error(
    "MS parcel lookup: both layers failed —",
    results.map((r) => (r.status === "rejected" ? r.reason?.message ?? r.reason : null)),
  );
  throw new ParcelServiceUnavailableError(
    "Mississippi's parcel data service is currently unreachable. Try again later.",
  );
}

// ---------------------------------------------------------------------------
// Address → parcel matching and neighbor labels (Mississippi only).
//
// Nominatim (and the Census geocoder) place a house number by estimating
// along the street's number range, which on a cul-de-sac can land several
// lots off — confirmed live (2026-12-01): "422 Carol Ann Cove, Southaven"
// geocoded onto the 7158 Greenbriar Dr parcel. Mississippi's parcel records
// carry each lot's own site address (SITEADD), so they can act as the
// geocoder here: take Nominatim's approximate point, find the nearby parcel
// whose SITEADD matches the typed house number and street, and use that.
// The same query's neighbors give every surrounding lot's address to label.
// ---------------------------------------------------------------------------

export type ParcelSummary = {
  parcelId: string;
  ownerName: string | null;
  siteAddress: string | null;
  // [lat, lng] — a point inside-ish the lot for placing a label.
  labelPoint: [number, number];
  geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon;
};

export type LocateResult = {
  // The lot for the typed address (or, with no address, the lot under the
  // point). Null when no parcel record matched.
  match: ParcelSummary | null;
  // How `match` was found: "address" = SITEADD matched what was typed;
  // "point" = no address given, so it's the lot under the point.
  matchedBy: "address" | "point" | null;
  // Surrounding lots (excluding `match`) that have a usable address.
  neighbors: { parcelId: string; siteAddress: string; labelPoint: [number, number] }[];
};

// Search radius for the address match, in degrees (~2 km). The where
// clause filters by house number first, so even a wide box returns few rows.
const MATCH_SEARCH_DEG = 0.02;
// Neighbor box half-size in degrees (~65 m north-south) — about one or two
// lots in every direction on a typical residential street.
const NEIGHBOR_DEG = 0.0006;

const DIRECTIONALS = new Set(["N", "S", "E", "W", "NE", "NW", "SE", "SW", "NORTH", "SOUTH", "EAST", "WEST"]);

// "422 Carol Ann Cove, Southaven, MS" → { number: "422", street: "CAROL" }.
// Only the first non-directional street word is compared: suffixes differ
// between how people type them and how county records store them
// ("Cove" vs "CV", or missing entirely — "406 CAROL ANN"), but the
// distinctive name word is stable.
export function parseStreetAddress(input: string): { number: string; street: string } | null {
  const firstPart = input.split(",")[0].toUpperCase().replace(/[^A-Z0-9 ]/g, " ");
  const tokens = firstPart.split(/\s+/).filter(Boolean);
  if (tokens.length < 2 || !/^\d+$/.test(tokens[0])) return null;
  const street = tokens.slice(1).find((t) => !DIRECTIONALS.has(t));
  return street ? { number: tokens[0], street } : null;
}

// Area-weighted centroid of the largest ring — good enough to place a
// label on a residential lot (they're near-convex).
function labelPointFor(geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon): [number, number] {
  const rings = geometry.type === "Polygon" ? [geometry.coordinates[0]] : geometry.coordinates.map((p) => p[0]);
  let best = rings[0];
  let bestArea = 0;
  for (const ring of rings) {
    let a = 0;
    for (let i = 0; i < ring.length - 1; i++) a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
    if (Math.abs(a) > bestArea) { bestArea = Math.abs(a); best = ring; }
  }
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < best.length - 1; i++) {
    const [x0, y0] = best[i];
    const [x1, y1] = best[i + 1];
    const f = x0 * y1 - x1 * y0;
    a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
  }
  if (a === 0) return [best[0][1], best[0][0]];
  return [cy / (3 * a), cx / (3 * a)];
}

async function queryMsFeatures(layerId: number, params: Record<string, string>): Promise<any[]> {
  const qs = new URLSearchParams({
    inSR: "4326",
    outSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    outFields: "PARNO,OWNNAME,SITEADD",
    returnGeometry: "true",
    f: "geojson",
    ...params,
  });
  const res = await fetchWithTimeout(`${MS_PARCELS_BASE}/${layerId}/query?${qs}`);
  if (!res.ok) throw new Error(`MS parcel layer ${layerId} returned ${res.status}`);
  const data = await res.json();
  if (data?.error) throw new Error(`MS parcel layer ${layerId}: ${data.error.message}`);
  return data?.features ?? [];
}

// Runs the same query against both layers; throws ParcelServiceUnavailableError
// only if both fail (same rule as lookupParcel above).
async function queryBothLayers(params: Record<string, string>): Promise<any[]> {
  const results = await Promise.allSettled(MS_LAYER_IDS.map((id) => queryMsFeatures(id, params)));
  if (results.every((r) => r.status === "rejected")) {
    console.error("MS parcel query: both layers failed —", results.map((r) => (r as PromiseRejectedResult).reason?.message));
    throw new ParcelServiceUnavailableError("Mississippi's parcel data service is currently unreachable. Try again later.");
  }
  return results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
}

function toSummary(feature: any): ParcelSummary | null {
  if (!feature?.geometry || (feature.geometry.type !== "Polygon" && feature.geometry.type !== "MultiPolygon")) return null;
  return {
    parcelId: feature.properties?.PARNO?.trim() ?? "unknown",
    ownerName: feature.properties?.OWNNAME?.trim() || null,
    siteAddress: feature.properties?.SITEADD?.trim() || null,
    labelPoint: labelPointFor(feature.geometry),
    geometry: feature.geometry,
  };
}

function envelope(lat: number, lng: number, deg: number): string {
  // Longitude degrees are shorter by cos(lat); widen so the box is square on the ground.
  const dLng = deg / Math.cos((lat * Math.PI) / 180);
  return `${lng - dLng},${lat - deg},${lng + dLng},${lat + deg}`;
}

const sq = (a: [number, number], lat: number, lng: number) => (a[0] - lat) ** 2 + (a[1] - lng) ** 2;

export async function locateMsAddress(lat: number, lng: number, address?: string): Promise<LocateResult> {
  let match: ParcelSummary | null = null;
  let matchedBy: LocateResult["matchedBy"] = null;

  const parsed = address ? parseStreetAddress(address) : null;
  if (parsed) {
    // parsed.number is digits only (checked in parseStreetAddress), so
    // it's safe to put in the where clause.
    const candidates = (await queryBothLayers({
      geometry: envelope(lat, lng, MATCH_SEARCH_DEG),
      geometryType: "esriGeometryEnvelope",
      where: `SITEADD LIKE '${parsed.number} %'`,
    }))
      .map(toSummary)
      .filter((p): p is ParcelSummary => !!p && !!p.siteAddress)
      .filter((p) => {
        const other = parseStreetAddress(p.siteAddress!);
        return other?.number === parsed.number && other.street === parsed.street;
      })
      .sort((a, b) => sq(a.labelPoint, lat, lng) - sq(b.labelPoint, lat, lng));
    if (candidates.length) { match = candidates[0]; matchedBy = "address"; }
  } else if (!address) {
    const under = await lookupParcel(lat, lng);
    if (under.found) {
      match = { ...under, labelPoint: labelPointFor(under.geometry) } as ParcelSummary;
      matchedBy = "point";
    }
  }

  // Neighbors around the matched lot if we have one, otherwise around the
  // geocoded point (still useful: the labels show where the house really
  // is). Sequential on purpose: running this in parallel with the match
  // query didn't make the whole call faster (the state server seems to be
  // the bottleneck, ~3-4 s total either way) and centered neighbors worse.
  const [cLat, cLng] = match ? match.labelPoint : [lat, lng];
  const nearby = (await queryBothLayers({
    geometry: envelope(cLat, cLng, NEIGHBOR_DEG),
    geometryType: "esriGeometryEnvelope",
  })).map(toSummary).filter((p): p is ParcelSummary => !!p);

  const seen = new Set<string>();
  const neighbors = nearby
    .filter((p) => p.parcelId !== match?.parcelId && p.siteAddress && /^\d*[1-9]\d* \S/.test(p.siteAddress))
    .filter((p) => (seen.has(p.parcelId) ? false : (seen.add(p.parcelId), true)))
    .map((p) => ({ parcelId: p.parcelId, siteAddress: p.siteAddress!, labelPoint: p.labelPoint }));

  return { match, matchedBy, neighbors };
}
