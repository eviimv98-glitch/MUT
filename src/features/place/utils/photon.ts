import type { CountryID } from '@/features/journey/types/journey';
import type { PlaceHit } from '@/features/place/types/place';
import { bigCities, type BigCity } from '@/features/place/utils/big-cities';

const KEEP = new Set(['city', 'town', 'village', 'hamlet', 'municipality', 'island', 'islet', 'suburb', 'borough', 'quarter']);
const NON_EU_EUROPE = ['GB', 'CH', 'NO', 'IS', 'AL', 'BA', 'ME', 'MK', 'RS', 'MD', 'UA', 'LI', 'AD', 'MC', 'SM', 'XK'];
const EU = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'GR', 'HU', 'IT', 'LV', 'LT', 'LU', 'MT', 'PL', 'PT', 'RO', 'SK', 'SI', 'SE'];
// Countries with their own path are left out of the general guide's search.
const GENERAL = new Set([...EU, ...NON_EU_EUROPE]);

interface PhotonFeature {
  geometry: { coordinates: [number, number] };
  properties: { name?: string; state?: string; county?: string; country?: string; countrycode?: string; osm_value?: string };
}

async function query(q: string, country: CountryID, signal: AbortSignal): Promise<PlaceHit[]> {
  const cc = country === 'eu' ? '' : `&countrycode=${country.toUpperCase()}`;
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=12&lang=en&osm_tag=place${cc}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`photon ${res.status}`);
  const data = (await res.json()) as { features: PhotonFeature[] };
  const seen = new Set<string>();
  const hits: PlaceHit[] = [];
  for (const f of data.features) {
    const p = f.properties;
    const code = (p.countrycode ?? '').toUpperCase();
    if (!p.name || !KEEP.has(p.osm_value ?? '')) continue;
    if (country === 'eu' && !GENERAL.has(code)) continue;
    if (country !== 'eu' && code !== country.toUpperCase()) continue;
    const region = [p.county, p.state].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', ');
    const key = `${p.name}|${region}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const [lon, lat] = f.geometry.coordinates;
    hits.push({ name: p.name, region: country === 'eu' && p.country ? [region, p.country].filter(Boolean).join(', ') : region, lat, lon });
  }
  return hits.slice(0, 6);
}

/** Towns, cities and islands matching the text, inside the chosen country. Throws when offline or slow. */
export async function searchPlaces(text: string, country: CountryID, signal: AbortSignal): Promise<PlaceHit[]> {
  const q = text.trim();
  const hits = await query(q, country, signal);
  const first = q.split(/\s+/)[0];
  if (hits.length > 0 || first === q || first.length < 3) return hits;
  // "Sellin auf Rügen" is "Sellin" on the map.
  return query(first, country, signal);
}

function km(aLat: number, aLon: number, bLat: number, bLon: number): number {
  const rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad;
  const dLon = (bLon - aLon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

function sameCity(name: string, c: BigCity): boolean {
  const n = norm(name);
  return [c.name, ...c.alts].some((x) => norm(x) === n);
}

/** A big city by its own name, so a chip or a typed "Munich" maps to the same place. */
export function findBigCity(country: CountryID, name: string): BigCity | undefined {
  return bigCities(country).find((c) => sameCity(name, c));
}

/**
 * Where the place sits among the country's big cities: `city` is the canonical name when the place is
 * itself a big city, otherwise `nearest` is the closest one.
 */
export function resolvePlace(country: CountryID, hit: PlaceHit): { city: string; nearest: string } {
  const list = bigCities(country);
  const own = list.find((c) => sameCity(hit.name, c) && (hit.lat === null || km(hit.lat, hit.lon ?? 0, c.lat, c.lon) < 30));
  if (own) return { city: own.name, nearest: '' };
  if (hit.lat === null || hit.lon === null) return { city: hit.name, nearest: '' };
  const { lat, lon } = hit;
  let best = list[0];
  let bestKm = Infinity;
  for (const c of list) {
    const d = km(lat, lon, c.lat, c.lon);
    if (d < bestKm) {
      best = c;
      bestKm = d;
    }
  }
  const hub = HUBS.find(([county]) => hit.region.includes(county))?.[1];
  const hubCity = hub ? list.find((c) => c.name === hub) : undefined;
  // Islands: the straight line can point across the water; the county town is where people actually go.
  if (hubCity && km(lat, lon, hubCity.lat, hubCity.lon) < bestKm * 1.5) return { city: hit.name, nearest: hubCity.name };
  return { city: hit.name, nearest: best.name };
}

const HUBS: [string, string][] = [
  ['Vorpommern-Rügen', 'Stralsund'],
  ['Vorpommern-Greifswald', 'Greifswald'],
];

interface NominatimPlace {
  name: string;
  lat: string;
  lon: string;
  addresstype: string;
  address: { county?: string; state?: string; country?: string; country_code?: string };
}

/**
 * One lookup in Nominatim (also OpenStreetMap), used only when Photon is down.
 * Its rules forbid search-as-you-type, so this runs on an explicit tap.
 */
export async function lookUpPlace(text: string, country: CountryID, signal: AbortSignal): Promise<PlaceHit[]> {
  const cc = country === 'eu' ? '' : `&countrycodes=${country}`;
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(text.trim())}&format=jsonv2&addressdetails=1&limit=10&featureType=settlement&accept-language=en${cc}`;
  const res = await fetch(url, { signal, headers: { 'User-Agent': 'MUT-app/1.0 (place search)' } });
  if (!res.ok) throw new Error(`nominatim ${res.status}`);
  const data = (await res.json()) as NominatimPlace[];
  const seen = new Set<string>();
  const hits: PlaceHit[] = [];
  for (const p of data) {
    const code = (p.address.country_code ?? '').toUpperCase();
    if (!p.name || !KEEP.has(p.addresstype)) continue;
    if (country === 'eu' && !GENERAL.has(code)) continue;
    const region = [p.address.county, p.address.state].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', ');
    const key = `${p.name}|${region}`;
    if (seen.has(key)) continue;
    seen.add(key);
    hits.push({
      name: p.name,
      region: country === 'eu' && p.address.country ? [region, p.address.country].filter(Boolean).join(', ') : region,
      lat: Number(p.lat),
      lon: Number(p.lon),
    });
  }
  return hits.slice(0, 6);
}
