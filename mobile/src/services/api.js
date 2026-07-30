import { Platform } from 'react-native';

const getAutoDetectedBaseUrl = () => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  try {
    // Dynamically require expo-constants if available
    const Constants = require('expo-constants')?.default || require('expo-constants');
    const hostUri = Constants?.expoConfig?.hostUri || Constants?.manifest?.debuggerHost || Constants?.manifest2?.extra?.expoGo?.debuggerHost;
    if (hostUri) {
      const ip = hostUri.split(':')[0];
      if (ip && ip !== 'localhost' && ip !== '127.0.0.1') {
        return `http://${ip}:3000`;
      }
    }
  } catch (e) {
    // Fallback for Node test environment or bare React Native
  }
  return Platform.select({
    android: 'http://10.0.2.2:3000',
    ios: 'http://localhost:3000',
    default: 'http://localhost:3000',
  });
};

export const BASE_URL = getAutoDetectedBaseUrl();


/**
 * Reusable network request helper with consistent error handling.
 * Handles server connection errors, non-2xx statuses, and JSON parsing.
 */
async function apiRequest(endpoint, method = 'GET', body = null, token = null) {
  const url = `${BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    method,
    headers,
  };
  
  if (body) {
    config.body = JSON.stringify(body);
  }
  
  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      let errorMsg = `Request failed with status ${response.status}`;
      try {
        const errorData = await response.json();
        errorMsg = errorData.error || errorMsg;
      } catch (e) {
        // Fallback if parsing fails or body is empty
      }
      throw new Error(errorMsg);
    }
    
    // Read response body as text first to handle bodyless responses (like 204 or bodyless 201)
    const text = await response.text();
    if (!text) {
      return { success: true };
    }
    
    try {
      return JSON.parse(text);
    } catch (e) {
      throw new Error('Invalid response format from server');
    }
  } catch (error) {
    // If it's already an error message we generated from status check, rethrow it
    if (
      error.message && 
      !error.message.includes('Failed to fetch') && 
      !error.message.includes('Network request failed') &&
      !error.message.includes('fetch')
    ) {
      throw error;
    }
    
    // Friendly error message for connection failure
    throw new Error('Network error: Unable to connect to the backend server. Please verify the backend is running and your base URL is correct.');
  }
}


/**
 * Log in a user.
 * @param {string} username 
 * @param {string} password 
 * @returns {Promise<object>} Returns token, userId, and user data
 */
export async function loginUser(username, password) {
  return apiRequest('/api/tokens', 'POST', { username, password });
}

/**
 * Register a new user.
 * @param {object} userData 
 * @returns {Promise<object>}
 */
export async function registerUser(userData) {
  return apiRequest('/api/users', 'POST', userData);
}

/**
 * Fetch all restaurants.
 * @param {string} token 
 * @returns {Promise<array>}
 */
export async function getRestaurants(token) {
  return apiRequest('/api/restaurants', 'GET', null, token);
}

/**
 * Fetch detailed information for a single restaurant.
 * @param {string} id 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function getRestaurantById(id, token) {
  return apiRequest(`/api/restaurants/${id}`, 'GET', null, token);
}

/**
 * Fetch all menu products for a specific restaurant.
 * @param {string} id 
 * @param {string} token 
 * @returns {Promise<array>}
 */
export async function getRestaurantProducts(id, token) {
  return apiRequest(`/api/restaurants/${id}/products`, 'GET', null, token);
}

/**
 * Submit a new order.
 * @param {object} orderData - { restaurantId, products: [{ id, quantity }] }
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function createOrder(orderData, token) {
  return apiRequest('/api/orders', 'POST', orderData, token);
}

/**
 * Retrieve previous orders for the logged-in user.
 * @param {string} token 
 * @returns {Promise<array>}
 */
export async function getOrders(token) {
  return apiRequest('/api/orders', 'GET', null, token);
}

/**
 * Search restaurants and menu products.
 * @param {string} query 
 * @param {string} token 
 * @returns {Promise<array>}
 */
export async function searchBackend(query, token) {
  if (!query || !query.trim()) return [];
  return apiRequest(`/api/search/${encodeURIComponent(query.trim())}`, 'GET', null, token);
}
/**
 * Delete an order permanently.
 * @param {string} orderId
 * @param {string} token
 * @returns {Promise<object>}
 */
export async function deleteOrder(orderId, token) {
  return apiRequest(`/api/orders/${orderId}`, 'DELETE', null, token);
}

/**
 * Create a new restaurant.
 * @param {object} restaurantData 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function createRestaurant(restaurantData, token) {
  return apiRequest('/api/restaurants', 'POST', restaurantData, token);
}

/**
 * Update restaurant details.
 * @param {string} id 
 * @param {object} restaurantData 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function updateRestaurant(id, restaurantData, token) {
  return apiRequest(`/api/restaurants/${id}`, 'PATCH', restaurantData, token);
}

/**
 * Delete a restaurant permanently.
 * @param {string} id 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function deleteRestaurant(id, token) {
  return apiRequest(`/api/restaurants/${id}`, 'DELETE', null, token);
}

/**
 * Create a new product for a restaurant.
 * @param {string} restaurantId 
 * @param {object} productData 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function createProduct(restaurantId, productData, token) {
  return apiRequest(`/api/restaurants/${restaurantId}/products`, 'POST', productData, token);
}

/**
 * Update details of a menu product.
 * @param {string} restaurantId 
 * @param {string} productId 
 * @param {object} productData 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function updateProduct(restaurantId, productId, productData, token) {
  return apiRequest(`/api/restaurants/${restaurantId}/products/${productId}`, 'PATCH', productData, token);
}

/**
 * Delete a menu product permanently.
 * @param {string} restaurantId 
 * @param {string} productId 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function deleteProduct(restaurantId, productId, token) {
  return apiRequest(`/api/restaurants/${restaurantId}/products/${productId}`, 'DELETE', null, token);
}

/**
 * Update details/products/quantities of an order.
 * @param {string} orderId 
 * @param {object} orderData 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function updateOrder(orderId, orderData, token) {
  return apiRequest(`/api/orders/${orderId}`, 'PATCH', orderData, token);
}

/**
 * Update order visibility (hide/unhide).
 * @param {string} orderId 
 * @param {boolean} isHidden 
 * @param {string} token 
 * @returns {Promise<object>}
 */
export async function setOrderHidden(orderId, isHidden, token) {
  return updateOrder(orderId, { isHidden }, token);
}