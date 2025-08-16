const NOISE = new Set(['N/A', 'NA', 'NULL', 'UNKNOWN', '-', '—', '*', 'TEST', 'SAMPLE']);
const BAD_WORDS = [
  'PROVINCE','STATE','REGION','DISTRICT','COUNTY','RIVER','LAKE','BAY','OCEAN','MOUNT','MOUNTAIN','VALLEY','AIRPORT','UNIVERSITY','HARBOR','HARBOUR','SEA','ISLAND','ISLE','RESERVE'
];

export function isLikelyCity(name, country) {
  if (!name) return false;
  const s = name.trim();
  if (!s || s.length > 64) return false;
  const upper = s.toUpperCase();
  if (NOISE.has(upper)) return false;
  if (/[0-9]/.test(s)) return false;
  if ((s.match(/,/g) || []).length > 1) return false;
  if (!/[AEIOUaeiou]/.test(s)) return false; // avoid junk like "Qwrt"
  if (upper === (country || '').toUpperCase()) return false;
  if (BAD_WORDS.some(w => upper.includes(w))) return false;
  return true;
}