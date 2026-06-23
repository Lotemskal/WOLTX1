import { getToken } from "./authService";

/**
 * Places an order with the backend EX3 Express server.
 * Expects restaurantId (string) and products (array of { id, quantity })
 */
export async function placeOrder(restaurantId, products) {
  const token = getToken();
  if (!token) {
    throw new Error("You must be logged in to place an order.");
  }

  // Format request body according to backend expectations:
  // { restaurantId: string, products: Array<{ id: string, quantity: number }> }
  const requestBody = {
    restaurantId,
    products: products.map((item) => ({
      id: item.id,
      quantity: item.quantity
    }))
  };

  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    let errorMsg = `Failed to place order (status ${response.status})`;
    try {
      const errorData = await response.json();
      errorMsg = errorData.error || errorMsg;
    } catch (e) {
      // Body might be empty or plain text
    }
    throw new Error(errorMsg);
  }

  return response.json();
}

/**
 * Fetches the logged-in user's previous orders.
 */
export async function getOrders() {
  const token = getToken();
  if (!token) {
    throw new Error("You must be logged in to view order history.");
  }

  const response = await fetch("/api/orders", {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  if (!response.ok) {
    let errorMsg = `Failed to fetch orders (status ${response.status})`;
    try {
      const errorData = await response.json();
      errorMsg = errorData.error || errorMsg;
    } catch (e) {
      // Body might be empty
    }
    throw new Error(errorMsg);
  }

  return response.json();
}
