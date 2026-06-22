import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/authService";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ onSearch }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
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
          <div className="search-input-wrapper">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search for restaurants or dishes..."
              value={searchVal}
              onChange={handleSearchChange}
              className="navbar-search-input"
            />
          </div>
        </div>

        {/* Actions (Theme, User, Logout) */}
        <div className="navbar-actions">
          <ThemeToggle />

          {user && (
            <div className="user-profile-widget">
              {user.image ? (
                <img src={user.image} alt={user.fullName || user.username} className="user-avatar-small" />
              ) : (
                <div className="user-avatar-placeholder">
                  {user.fullName ? user.fullName[0].toUpperCase() : user.username[0].toUpperCase()}
                </div>
              )}
              <span className="user-display-name">{user.fullName || user.username}</span>
            </div>
          )}

          <button onClick={handleLogout} className="logout-btn" title="Sign Out">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
