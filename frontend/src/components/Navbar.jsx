import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/authService";
import ThemeToggle from "./ThemeToggle";
import SearchBar from "./SearchBar";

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
