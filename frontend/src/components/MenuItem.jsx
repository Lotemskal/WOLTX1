export default function MenuItem({ item, onAddToCart }) {
  const { id, name, description, priceCents, isAvailable } = item;
  
  // Format price in shekels (priceCents is in cents, e.g. 4500 cents = ₪45.00)
  const formattedPrice = `₪${(priceCents / 100).toFixed(2)}`;

  return (
    <div className={`menu-item-card ${!isAvailable ? "unavailable" : ""}`}>
      <div className="menu-item-info">
        <h4 className="menu-item-name">{name}</h4>
        <p className="menu-item-desc">{description || "No description available."}</p>
        <span className="menu-item-price">{formattedPrice}</span>
        {!isAvailable && <span className="menu-item-status-badge">Out of Stock</span>}
      </div>
      <div className="menu-item-action">
        <button
          className="add-to-cart-btn"
          disabled={!isAvailable}
          onClick={(e) => {
            e.stopPropagation();
            if (onAddToCart) onAddToCart(item);
          }}
          aria-label={`Add ${name} to cart`}
        >
          {isAvailable ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
