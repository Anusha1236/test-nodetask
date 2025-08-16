import 'dotenv/config';
import express from 'express';
import { fetchPollutionList } from './services/mockClient.js';
import { normalizeRecord } from './lib/normalize.js';
import { enrichCitiesWithWiki } from './services/wikipedia.js';
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json" assert { type: "json" };

const app = express();
app.use(express.json());

const port = Number(process.env.PORT || 3000);

countries.registerLocale(enLocale);

function isCityName(name) {
  if (!name) return false;
  const invalidPatterns = [
  /^unknown$/i,
  /^n\/a$/i,
  /^null$/i,
  /^\d+$/,        // Only digits
  /[0-9]/,        // Contains any digit
  /county/i,
  /province/i,
  /region/i,
  /district/i,
  /territory/i,
  /unknown/i
];
  return !invalidPatterns.some(rx => rx.test(name));
}

app.get("/cities", async (req, res) => {
  try{
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const allResults = await fetchPollutionList();
  const normalized = allResults.map(normalizeRecord);

  const afterIsCityName = normalized
    .filter(Boolean)
    .filter(c => isCityName(c.city));

  const enrichedCities = await enrichCitiesWithWiki(afterIsCityName);

  const total = enrichedCities.length;

  // Apply pagination
  const startIndex = (page - 1) * limit;
  const paginatedCities = enrichedCities.slice(startIndex, startIndex + limit);

  // Final output format
  const finalResponse = {
    page,
    limit,
    total,
    cities: paginatedCities.map(c => ({
      name: c.city,
      country: c.country || "no country found",
      pollution: c.pollution,
      description: c.description
    }))
  };

  res.status(200).json(finalResponse);
}
catch (err) {
    console.error("Error fetching cities:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});



app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
