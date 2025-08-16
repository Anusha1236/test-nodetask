import fetch from 'node-fetch';

export async function enrichCitiesWithWiki(cities) {
  const requests = cities.map(async (city) => {
    try {
      const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city.city)}`;
      const res = await fetch(url);

      if (!res.ok) {
        console.warn(`No Wikipedia page for: ${city.city} (${res.status})`);
        return { ...city, description: null, country: null };
      }

      const json = await res.json();

      // Try to extract country name
      let country = null;
      if (json.description) {
        const match = json.description.match(/in\s+(.+)/i);
        if (match) country = match[1].trim();
      }

      return {
        city: city.city,
        country: country,
        pollution: city.pollution,
        description: json.extract || null
      };

    } catch (err) {
      console.error(`Wiki fetch failed for ${city.city}:`, err.message);
      return { ...city, description: null, country: null };
    }
  });

  return Promise.all(requests);
}


