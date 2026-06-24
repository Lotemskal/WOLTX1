import { getToken } from "./authService.js";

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

export async function getRestaurantById(id) {
  const token = getToken();
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`/api/restaurants/${id}`, { headers });
  
  if (!response.ok) {
    throw new Error(`Failed to load restaurant details (status ${response.status})`);
  }

  return response.json();
}

export async function getRestaurantProducts(id) {
  const token = getToken();
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`/api/restaurants/${id}/products`, { headers });
  
  if (!response.ok) {
    throw new Error(`Failed to load menu items (status ${response.status})`);
  }

  return response.json();
}

export async function recordProductView(restaurantId, productId) {
  const token = getToken();
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Calling this endpoint triggers view recording on C++ server
  const response = await fetch(`/api/restaurants/${restaurantId}/products/${productId}`, { headers });
  
  if (!response.ok) {
    console.error(`Failed to record product view (status ${response.status})`);
  }
  
  return response.json();
}
