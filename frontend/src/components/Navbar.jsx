import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/authService";
import ThemeToggle from "./ThemeToggle";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";
import { getUserDisplayName, getUserInitial } from "../utils/userPresentation";

export default function Navbar({ onSearch }) {
  const navigate = useNavigate();
  const [user] = useState(() => getCurrentUser());
  const [searchVal, setSearchVal] = useState("");
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const displayName = getUserDisplayName(user);

  const handleSearchChange = (val) => {
    setSearchVal(val);
    if (onSearch) {
      onSearch(val);
    }
  };

  return (
    <header className="wolt-navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div className="wolt-logo-container" onClick={() => navigate("/home")}>
          <div className="wolt-brand">Wolt</div>
        </div>

        {/* Search Bar */}
        <div className="navbar-search-container">
          <SearchBar value={searchVal} onChange={handleSearchChange} />
        </div>

        {/* Actions */}
        <div className="navbar-actions">
          <ThemeToggle />

          {/* 🛒 Cart */}
          <button
            className="navbar-cart-btn"
            onClick={() => setIsCartOpen(true)}
            title="View Cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          {/* 🕐 Order History */}
          <button
            className="navbar-orders-btn"
            onClick={() => navigate("/orders")}
            title="Order History"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </button>

          {/* 🛠️ Admin / Restaurant Management */}
          <button
            className="navbar-admin-btn"
            onClick={() => navigate("/admin")}
            title="Manage Restaurants"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
          </button>

          {/* 👤 User profile */}
          {user && (
            <div className="user-profile-widget">
              {user.image ? (
                <img
                  src={user.image}
                  alt={`${displayName} profile`}
                  className="user-avatar-small"
                  style={{
                    objectPosition: `${user.imagePosition?.x ?? 50}% ${user.imagePosition?.y ?? 50}%`,
                  }}
                />
              ) : (
                <div className="user-avatar-placeholder" aria-hidden="true">
                  {getUserInitial(user)}
                </div>
              )}
              <span className="user-display-name">{displayName}</span>
            </div>
          )}

          {/* 🚪 Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="logout-btn"
            title="Sign Out"
            aria-label="Sign out"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
}
