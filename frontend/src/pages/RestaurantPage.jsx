import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MenuItem from "../components/MenuItem";
import { getRestaurantById, getRestaurantProducts, recordProductView } from "../services/restaurantService";
import { useCart } from "../context/CartContext";
import "./RestaurantPage.css";

// Same Unsplash images to keep visuals aligned with the homepage cards
const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80", // Pizza
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80", // Burger
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80", // Salad
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80", // Generic
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80", // Cafe/Dessert
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80"  // Mexican/Taco
];

const getRestaurantImage = (name = "", id = "0") => {
  const lowercase = name.toLowerCase();
  if (lowercase.includes("pizza")) return DEFAULT_IMAGES[0];
  if (lowercase.includes("burger") || lowercase.includes("palace") || lowercase.includes("meat")) return DEFAULT_IMAGES[1];
  if (lowercase.includes("salad") || lowercase.includes("green") || lowercase.includes("vegan") || lowercase.includes("bowl")) return DEFAULT_IMAGES[2];
  if (lowercase.includes("sweet") || lowercase.includes("dessert") || lowercase.includes("cafe") || lowercase.includes("morning")) return DEFAULT_IMAGES[4];
  if (lowercase.includes("mex") || lowercase.includes("taco") || lowercase.includes("spicy")) return DEFAULT_IMAGES[5];
  
  const numId = parseInt(id.replace(/\D/g, "")) || 0;
  const index = numId % DEFAULT_IMAGES.length;
  return DEFAULT_IMAGES[index];
};

export default function RestaurantPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // States
  const [restaurant, setRestaurant] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  
  // Selected product state (for modal details view)
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch restaurant and products on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      setErrorMsg("");
      try {
        const [restoData, productsData] = await Promise.all([
          getRestaurantById(id),
          getRestaurantProducts(id)
        ]);
        setRestaurant(restoData);
        setProducts(productsData);
      } catch (err) {
        console.error(err);
        setErrorMsg(err.message || "Failed to load restaurant details.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [id]);

  // Handle product item click to view details (triggers view logging)
  const handleProductClick = async (product) => {
    setSelectedProduct(product);
    
    // Trigger backend call to record product view in C++ server
    try {
      await recordProductView(id, product.id);
      console.log(`Successfully recorded view event for product ${product.id}`);
    } catch (err) {
      console.error("Failed to record product view:", err);
    }
  };

  const { addToCart } = useCart();

  const handleAddToCart = (item) => {
    if (restaurant) {
      addToCart(item, { id: restaurant.id, name: restaurant.name });
    }
  };

  const coverImageUrl = restaurant ? getRestaurantImage(restaurant.name, restaurant.id) : "";

  return (
    <div className="restaurant-page-container">
      <Navbar />

      {/* Back to Home Navigation */}
      <div className="back-nav-container">
        <Link to="/home" className="back-home-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Restaurants
        </Link>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
          <p>Loading menu...</p>
        </div>
      )}

      {/* Error State */}
      {errorMsg && (
        <div className="auth-alert error" style={{ maxWidth: "600px", margin: "40px auto" }}>
          {errorMsg}
        </div>
      )}

      {/* Restaurant details and menu */}
      {!isLoading && !errorMsg && restaurant && (
        <>
          <div className="restaurant-detail-header">
            {/* Banner Cover */}
            <div className="restaurant-hero-banner">
              <img src={coverImageUrl} alt={restaurant.name} className="restaurant-hero-img" />
              <div className="restaurant-hero-overlay">
                <h1 className="restaurant-title-large">{restaurant.name}</h1>
              </div>
            </div>

            {/* Info Card */}
            <div className="restaurant-info-card">
              <p className="restaurant-detail-desc">
                {restaurant.description || "Fresh, quality ingredients prepared daily."}
              </p>
              <div className="restaurant-detail-meta">
                <div className="meta-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>{restaurant.address}</span>
                </div>
                {restaurant.phone && (
                  <div className="meta-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <span>{restaurant.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items Section */}
          <div className="menu-section-container">
            <h2 className="menu-title">Menu</h2>
            <div className="menu-grid">
              {products.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleProductClick(item)}
                  style={{ cursor: "pointer" }}
                >
                  <MenuItem 
                    item={item} 
                    onAddToCart={handleAddToCart} 
                  />
                </div>
              ))}
            </div>

            {products.length === 0 && (
              <p style={{ textAlign: "center", padding: "40px", color: "var(--text)" }}>
                No menu items available for this restaurant yet.
              </p>
            )}
          </div>
        </>
      )}

      {/* Modal Popup for Product Detail (displays details and confirms view logs) */}
      {selectedProduct && (
        <div 
          className="auth-container" 
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px"
          }}
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="auth-card" 
            style={{ width: "100%", maxWidth: "500px", margin: 0, position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProduct(null)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "none",
                border: "none",
                fontSize: "20px",
                cursor: "pointer",
                color: "var(--text)"
              }}
            >
              ✕
            </button>
            <h2 className="auth-title" style={{ textAlign: "left", fontSize: "24px" }}>{selectedProduct.name}</h2>
            <p className="auth-subtitle" style={{ textAlign: "left", marginBottom: "16px", color: "#009de0", fontWeight: "bold" }}>
              ₪{(selectedProduct.priceCents / 100).toFixed(2)}
            </p>
            <div style={{ color: "var(--text-h)", fontSize: "15px", lineHeight: "1.5", marginBottom: "24px" }}>
              {selectedProduct.description || "No description available."}
            </div>
            
            {/* Recommendation event indication */}
            <div style={{ 
              fontSize: "12px", 
              backgroundColor: "rgba(0, 157, 224, 0.08)", 
              padding: "10px 14px", 
              borderRadius: "8px", 
              color: "#009de0",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "24px"
            }}>
              <span style={{ fontSize: "16px" }}>ℹ️</span>
              Product view recorded in C++ recommendation server.
            </div>

            <button 
              className="auth-btn" 
              style={{ width: "100%", marginTop: 0 }}
              disabled={!selectedProduct.isAvailable}
              onClick={() => {
                handleAddToCart(selectedProduct);
                setSelectedProduct(null);
              }}
            >
              {selectedProduct.isAvailable ? "Add to Order" : "Out of Stock"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
