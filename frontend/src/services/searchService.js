/**
 * SEARCH SERVICE
 * 
 * Documentation of Search Approach:
 * 1. This service connects the React frontend directly to the backend search endpoint: GET /api/search/:query
 * 2. The backend search returns a combined array of restaurants and products that match the search query.
 * 3. We decode this array in the frontend:
 *    - Items with an 'address' property are categorized as Restaurants.
 *    - Items with a 'restaurantId' property are categorized as Products/Dishes.
 * 4. If the search query is empty, we fall back to displaying the default list of all restaurants.
 */

import { getToken } from "./authService.js";

export async function searchBackend(query) {
  if (!query || !query.trim()) return [];

  const token = getToken();
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`/api/search/${encodeURIComponent(query.trim())}`, { headers });
  
  if (!response.ok) {
    throw new Error(`Search request failed (status ${response.status})`);
  }

  return response.json();
}
