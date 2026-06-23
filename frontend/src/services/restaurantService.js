import { getToken } from "./authService";

export async function getRestaurants() {
  const token = getToken();
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch("/api/restaurants", { headers });
  
  if (!response.ok) {
    throw new Error(`Failed to load restaurants (status ${response.status})`);
  }

  return response.json();
}