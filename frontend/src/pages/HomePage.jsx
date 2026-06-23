import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RestaurantSection from "../components/RestaurantSection";
import { getRestaurants } from "../services/restaurantService";
import { searchBackend } from "../services/searchService";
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
        const data = await getRestaurants();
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
    let active = true;

    async function performSearch() {
      if (searchQuery.trim().length > 0) {
        setIsLoading(true);
        setErrorMsg("");
        try {
          const searchResults = await searchBackend(searchQuery);
          if (!active) return;

          // Backend search returns a combined list of restaurants and products.
          // Filter items that have an address (meaning they are restaurants).
          const matchingRestaurants = searchResults.filter(
            (item) => item.address !== undefined
          );

          // Apply category chip filter on top if selected
          let finalResults = matchingRestaurants;
          if (selectedCategory !== "All") {
            const keyword = selectedCategory.toLowerCase().slice(0, -1);
            finalResults = finalResults.filter(
              (r) =>
                r.name.toLowerCase().includes(keyword) ||
                (r.description && r.description.toLowerCase().includes(keyword))
            );
          }

          setFilteredRestaurants(finalResults);
        } catch (err) {
          console.error(err);
          setErrorMsg(err.message || "Search failed");
        } finally {
          setIsLoading(false);
        }
      } else {
        // Fallback to client-side category filtering on the full list
        let result = [...restaurants];
        if (selectedCategory !== "All") {
          const keyword = selectedCategory.toLowerCase().slice(0, -1);
          result = result.filter(
            (r) =>
              r.name.toLowerCase().includes(keyword) ||
              (r.description && r.description.toLowerCase().includes(keyword))
          );
        }
        setFilteredRestaurants(result);
      }
    }

    performSearch();

    return () => {
      active = false;
    };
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