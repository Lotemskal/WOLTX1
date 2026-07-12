import { Platform } from 'react-native';

export const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000/api' : 'http://localhost:3000/api';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  } catch {
    throw new Error('Cannot reach the server. Make sure Docker Compose is running.');
  }
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || 'Something went wrong. Please try again.');
  return data;
}

export const loginUser = (username, password) => request('/tokens', { method: 'POST', body: JSON.stringify({ username, password }) });
export const registerUser = (user) => request('/users', { method: 'POST', body: JSON.stringify(user) });
export const createOrder = (order, token) => request('/orders', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify(order),
});
export const getOrders = (token) => request('/orders', {
  headers: { Authorization: `Bearer ${token}` },
});
export const deleteOrder = (orderId, token) => request(`/orders/${orderId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${token}` },
});
