import removeAccents from 'remove-accents';

const titleCase = (s) => s.replace(/\s+/g, ' ').trim()
  .toLowerCase()
  .replace(/(^|[\s-])([a-z])/g, (_, p1, p2) => p1 + p2.toUpperCase());

export function normalizeRecord(raw) {
        const cleanedName = removeAccents(raw.name)              // remove accents for matching
        .replace(/\(.*?\)/g, '')             // remove text in parentheses
        .replace(/[^a-zA-Z\s-]/g, '')        // remove unwanted chars
        .trim()
        .toLowerCase(); 

  return {
    city: cleanedName,
    pollution: raw.pollution
  };
}