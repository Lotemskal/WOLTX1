import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getOrders } from "../services/orderService";
import { getRestaurants, getRestaurantProducts } from "../services/restaurantService";
import "./OrdersPage.css";

export default function OrdersPage() {
  const [enrichedOrders, setEnrichedOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function fetchAndEnrichOrders() {
      setIsLoading(true);
      setErrorMsg("");
      try {
        // 1. Fetch raw orders
        const rawOrders = await getOrders();
        
        if (rawOrders.length === 0) {
          setEnrichedOrders([]);
          setIsLoading(false);
          return;
        }

        // 2. Fetch all restaurants to get names
        const restaurants = await getRestaurants();
        const restaurantMap = {};
        restaurants.forEach((r) => {
          restaurantMap[r.id] = r.name;
        });

        // 3. Find unique restaurant IDs in orders and fetch their menus
        const uniqueRestoIds = [...new Set(rawOrders.map((o) => o.restaurantId))];
        const productsMap = {};

        // Fetch products for all unique restaurants in parallel
        await Promise.all(
          uniqueRestoIds.map(async (restoId) => {
            try {
              const products = await getRestaurantProducts(restoId);
              products.forEach((p) => {
                productsMap[p.id] = {
                  name: p.name,
                  priceCents: p.priceCents
                };
              });
            } catch (err) {
              console.error(`Failed to load products for restaurant ${restoId}:`, err);
            }
          })
        );

        // 4. Enrich orders
        const enriched = rawOrders.map((order) => {
          // Resolve restaurant name
          const restaurantName = restaurantMap[order.restaurantId] || `Restaurant #${order.restaurantId}`;
          
          // Resolve products names and prices
          let subtotalCents = 0;
          const items = order.products.map((item) => {
            const productInfo = productsMap[item.id] || {
              name: `Product #${item.id}`,
              priceCents: 0
            };
            const itemTotalCents = productInfo.priceCents * item.quantity;
            subtotalCents += itemTotalCents;

            return {
              id: item.id,
              name: productInfo.name,
              priceCents: productInfo.priceCents,
              quantity: item.quantity,
              totalPrice: itemTotalCents / 100
            };
          });

          const deliveryFee = 12.00;
          const grandTotal = (subtotalCents / 100) + deliveryFee;

          return {
            ...order,
            restaurantName,
            items,
            grandTotal
          };
        });

        // Sort orders so newest are on top (assuming ascending ID means newer, or reverse order array)
        // Since nextOrderId starts at 1, we can sort by parsed ID descending
        enriched.sort((a, b) => (parseInt(b.id) || 0) - (parseInt(a.id) || 0));

        setEnrichedOrders(enriched);
      } catch (err) {
        console.error(err);
        setErrorMsg(err.message || "Failed to load order history.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchAndEnrichOrders();
  }, []);

  return (
    <div className="orders-page-container">
      <Navbar />

      {/* Back to Home Link */}
      <div className="back-nav-container">
        <Link to="/home" className="back-home-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Restaurants
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="orders-list-content">
        <h1 className="orders-title">Order History</h1>

        {/* Loading State */}
        {isLoading && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p>Loading your orders...</p>
          </div>
        )}

        {/* Error State */}
        {errorMsg && (
          <div className="auth-alert error" style={{ margin: "20px 0" }}>
            {errorMsg}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !errorMsg && enrichedOrders.length === 0 && (
          <div className="orders-empty-state">
            <div className="orders-empty-icon">📜</div>
            <h4>No orders yet</h4>
            <p>You haven't placed any orders on Wolt yet. Time to order some delicious food!</p>
            <Link to="/home" className="shop-now-btn">
              Order Now
            </Link>
          </div>
        )}

        {/* Orders List */}
        {!isLoading && !errorMsg && enrichedOrders.length > 0 && (
          <div className="orders-list">
            {enrichedOrders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-card-header">
                  <div className="order-card-title-group">
                    <span className="order-restaurant">{order.restaurantName}</span>
                    <span className="order-id">Order Reference: #{order.id}</span>
                  </div>
                  <span className="order-status-badge">Delivered</span>
                </div>

                <div className="order-items-summary">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item-detail">
                      <div className="order-item-name-qty">
                        <span className="order-item-qty">{item.quantity}x</span>
                        <span className="order-item-name">{item.name}</span>
                      </div>
                      <span className="order-item-price-sum">
                        ₪{item.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="order-item-detail" style={{ fontSize: "13px", marginTop: "4px" }}>
                    <span>Delivery Fee</span>
                    <span>₪12.00</span>
                  </div>
                </div>

                <div className="order-card-total-row">
                  <span>Total Paid</span>
                  <span>₪{order.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
