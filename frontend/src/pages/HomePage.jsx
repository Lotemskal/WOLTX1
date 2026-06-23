import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RestaurantSection from "../components/RestaurantSection";
import { getToken } from "../services/authService";
import "./Home.css";

const CATEGORIES = ["All", "Pizza", "Burgers", "Salads", "Desserts", "Spicy"];

export default function HomePage() {
  const navigate = useNavigate();

  // State hooks
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch restaurants from backend on mount
  useEffect(() => {
    async function fetchRestaurants() {
      setIsLoading(true);
      setErrorMsg("");

      try {
        const token = getToken();
        const headers = {};
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        const response = await fetch("/api/restaurants", { headers });
        if (!response.ok) {
          throw new Error(`Failed to load restaurants (status ${response.status})`);
        }

        const data = await response.json();
        setRestaurants(data);
        setFilteredRestaurants(data);
      } catch (err) {
        console.error(err);
        setErrorMsg(err.message || "Unable to fetch restaurants. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchRestaurants();
  }, []);

  // Filter restaurants when search query or category changes
  useEffect(() => {
    let result = [...restaurants];

    // 1. Filter by selected category chip
    if (selectedCategory !== "All") {
      const keyword = selectedCategory.toLowerCase();
      // Match keywords in name or description
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(keyword.slice(0, -1)) || // match e.g. "salad" in "salads"
          (r.description && r.description.toLowerCase().includes(keyword.slice(0, -1)))
      );
    }

    // 2. Filter by search text query
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          (r.description && r.description.toLowerCase().includes(query))
      );
    }

    setFilteredRestaurants(result);
  }, [searchQuery, selectedCategory, restaurants]);

  const handleRestaurantClick = (restaurantId) => {
    // Navigate to the restaurant detail page (implemented in WOLT-244)
    navigate(`/restaurant/${restaurantId}`);
  };

  // Divide restaurants into sections to look like Wolt (only when not searching/filtering)
  const isDefaultView = searchQuery === "" && selectedCategory === "All";
  const promotedRestaurants = isDefaultView ? filteredRestaurants.slice(0, 2) : [];
  const nearbyRestaurants = isDefaultView ? filteredRestaurants.slice(2, 5) : [];
  const allRestaurants = isDefaultView ? filteredRestaurants.slice(5) : filteredRestaurants;

  return (
    <div className="home-container">
      {/* Search query state is passed from Navbar search input */}
      <Navbar onSearch={setSearchQuery} />

      <main className="home-content">
        {/* Category Chips Slider */}
        <div className="categories-slider">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`category-chip ${selectedCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <div className="user-avatar-placeholder" style={{ margin: "0 auto 12px", animation: "spin 1s linear infinite" }}>
              ⌛
            </div>
            <p>Loading your favorite restaurants...</p>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div className="auth-alert error" style={{ maxWidth: "600px", margin: "0 auto" }}>
            {errorMsg}
          </div>
        )}

        {/* Restaurant grids */}
        {!isLoading && !errorMsg && (
          <>
            {isDefaultView ? (
              <>
                <RestaurantSection
                  title="Promoted Choices 🚀"
                  restaurants={promotedRestaurants}
                  onRestaurantClick={handleRestaurantClick}
                />
                
                <RestaurantSection
                  title="Popular Nearby 📍"
                  restaurants={nearbyRestaurants}
                  onRestaurantClick={handleRestaurantClick}
                />
                
                <RestaurantSection
                  title="All Restaurants 🍔"
                  restaurants={allRestaurants}
                  onRestaurantClick={handleRestaurantClick}
                />
              </>
            ) : (
              <RestaurantSection
                title={searchQuery ? "Search Results" : `${selectedCategory} Selection`}
                restaurants={filteredRestaurants}
                onRestaurantClick={handleRestaurantClick}
              />
            )}

            {/* Empty State */}
            {filteredRestaurants.length === 0 && (
              <div className="home-empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8 15h8"/>
                  <line x1="9" y1="9" x2="9.01" y2="9"/>
                  <line x1="15" y1="9" x2="15.01" y2="9"/>
                </svg>
                <h3>No Restaurants Found</h3>
                <p>We couldn't find any restaurants matching your query. Try searching for something else!</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}