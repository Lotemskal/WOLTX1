const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80", // Pizza
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80", // Burger
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80", // Salad
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80", // Generic
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80", // Cafe/Dessert
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"  // Mexican/Taco
];

const getRestaurantImage = (name = "", id = "0") => {
  const lowercase = name.toLowerCase();
  if (lowercase.includes("pizza")) return DEFAULT_IMAGES[0];
  if (lowercase.includes("burger") || lowercase.includes("palace") || lowercase.includes("meat")) return DEFAULT_IMAGES[1];
  if (lowercase.includes("salad") || lowercase.includes("green") || lowercase.includes("vegan") || lowercase.includes("bowl")) return DEFAULT_IMAGES[2];
  if (lowercase.includes("sweet") || lowercase.includes("dessert") || lowercase.includes("cafe") || lowercase.includes("morning")) return DEFAULT_IMAGES[4];
  if (lowercase.includes("mex") || lowercase.includes("taco") || lowercase.includes("spicy")) return DEFAULT_IMAGES[5];
  
  // fallback using ID as seed
  const numId = parseInt(id.replace(/\D/g, "")) || 0;
  const index = numId % DEFAULT_IMAGES.length;
  return DEFAULT_IMAGES[index];
};

export default function RestaurantCard({ restaurant, onClick }) {
  const { id, name, description, address, phone } = restaurant;
  const imageUrl = getRestaurantImage(name, id);

  return (
    <div className="restaurant-card" onClick={onClick}>
      <div className="restaurant-card-image-wrapper">
        <img src={imageUrl} alt={name} className="restaurant-card-image" />
        <div className="restaurant-card-overlay">
          <span className="view-menu-badge">View Menu</span>
        </div>
      </div>
      <div className="restaurant-card-details">
        <h3 className="restaurant-card-name">{name}</h3>
        <p className="restaurant-card-desc">{description || "Delicious meals delivered straight to your door."}</p>
        <div className="restaurant-card-meta">
          <span className="restaurant-card-address">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {address}
          </span>
          {phone && (
            <span className="restaurant-card-phone">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {phone}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
