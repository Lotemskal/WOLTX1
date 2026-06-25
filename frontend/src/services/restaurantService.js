import { getToken } from "./authService.js";

function authHeaders(json = true) {
  const token = getToken();
  const headers = {};
  if (json) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

export async function getRestaurants() {
  const response = await fetch("/api/restaurants", {
    headers: authHeaders(false),
  });
  if (!response.ok) {
    throw new Error(`Failed to load restaurants (status ${response.status})`);
  }
  return response.json();
}

export async function getRestaurantById(id) {
  const response = await fetch(`/api/restaurants/${id}`, {
    headers: authHeaders(false),
  });
  if (!response.ok) {
    throw new Error(`Failed to load restaurant details (status ${response.status})`);
  }
  return response.json();
}

export async function createRestaurant(data) {
  const response = await fetch("/api/restaurants", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    let msg = `Failed to create restaurant (${response.status})`;
    try { const d = await response.json(); msg = d.error || msg; } catch { /* ok */ }
    throw new Error(msg);
  }
}

export async function updateRestaurant(id, data) {
  const response = await fetch(`/api/restaurants/${id}`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    let msg = `Failed to update restaurant (${response.status})`;
    try { const d = await response.json(); msg = d.error || msg; } catch { /* ok */ }
    throw new Error(msg);
  }
  return response.json();
}

export async function deleteRestaurant(id) {
  const response = await fetch(`/api/restaurants/${id}`, {
    method: "DELETE",
    headers: authHeaders(false),
  });
  if (!response.ok) {
    let msg = `Failed to delete restaurant (${response.status})`;
    try { const d = await response.json(); msg = d.error || msg; } catch { /* ok */ }
    throw new Error(msg);
  }
}

export async function getRestaurantProducts(id) {
  const response = await fetch(`/api/restaurants/${id}/products`, {
    headers: authHeaders(false),
  });
  if (!response.ok) {
    throw new Error(`Failed to load menu items (status ${response.status})`);
  }
  return response.json();
}

export async function createProduct(restaurantId, data) {
  const response = await fetch(`/api/restaurants/${restaurantId}/products`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    let msg = `Failed to create product (${response.status})`;
    try { const d = await response.json(); msg = d.error || msg; } catch { /* ok */ }
    throw new Error(msg);
  }
}

export async function updateProduct(restaurantId, productId, data) {
  const response = await fetch(`/api/restaurants/${restaurantId}/products/${productId}`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    let msg = `Failed to update product (${response.status})`;
    try { const d = await response.json(); msg = d.error || msg; } catch { /* ok */ }
    throw new Error(msg);
  }
  return response.json();
}

export async function deleteProduct(restaurantId, productId) {
  const response = await fetch(`/api/restaurants/${restaurantId}/products/${productId}`, {
    method: "DELETE",
    headers: authHeaders(false),
  });
  if (!response.ok) {
    let msg = `Failed to delete product (${response.status})`;
    try { const d = await response.json(); msg = d.error || msg; } catch { /* ok */ }
    throw new Error(msg);
  }
}

export async function recordProductView(restaurantId, productId) {
  const token = getToken();
  const headers = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const response = await fetch(
    `/api/restaurants/${restaurantId}/products/${productId}`,
    { headers }
  );
  if (!response.ok) {
    console.error(`Failed to record product view (status ${response.status})`);
    return null;
  }
  return response.json();
}