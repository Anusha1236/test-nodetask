import axios from 'axios';

export async function fetchPollutionList() {
  const username = 'testuser';
  const password = 'testpass';

  // Step 1: Login to get token
  const tokenRes = await axios.post(
    'https://be-recruitment-task.onrender.com/auth/login',
    { username, password },
    { headers: { 'Content-Type': 'application/json' } }
  );

  const token = tokenRes.data?.token;
  if (!token) throw new Error('Token not received');

  const headers = { Authorization: `Bearer ${token}` };

  // Step 2: Fetch first page to get totalPages
  const firstPageRes = await axios.get(
    'https://be-recruitment-task.onrender.com/pollution?country=PL&page=1&limit=10',
    { headers }
  );

  const { results: firstResults, meta } = firstPageRes.data;
  const allResults = [...firstResults];

  // Step 3: Fetch remaining pages (if any)
  for (let page = 2; page <= meta.totalPages; page++) {
    const res = await axios.get(
      `https://be-recruitment-task.onrender.com/pollution?country=PL&page=${page}&limit=10`,
      { headers }
    );
    allResults.push(...res.data.results);
  }
  return allResults; 
}
