import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RestaurantSection from "../components/RestaurantSection";
import { getRestaurants } from "../services/restaurantService";
import { searchBackend } from "../services/searchService";
import {
  HOME_EMPTY_MESSAGE,
  HOME_EMPTY_TITLE,
  HOME_LOADING_MESSAGE,
  buildHomeSections,
  filterRestaurantsByCategory,
  getHomeResultsTitle,
  getRestaurantSearchResults,
  shouldShowEmptyState
} from "../utils/homePageState";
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

          const matchingRestaurants = getRestaurantSearchResults(searchResults);

          // Apply category chip filter on top if selected
          const finalResults = filterRestaurantsByCategory(
            matchingRestaurants,
            selectedCategory
          );

          setFilteredRestaurants(finalResults);
        } catch (err) {
          console.error(err);
          setErrorMsg(err.message || "Search failed");
        } finally {
          setIsLoading(false);
        }
      } else {
        // Fallback to client-side category filtering on the full list
        setFilteredRestaurants(
          filterRestaurantsByCategory([...restaurants], selectedCategory)
        );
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
  const {
    isDefaultView,
    promotedRestaurants,
    nearbyRestaurants,
    allRestaurants
  } = buildHomeSections(filteredRestaurants, searchQuery, selectedCategory);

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
            <p>{HOME_LOADING_MESSAGE}</p>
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
                title={getHomeResultsTitle(searchQuery, selectedCategory)}
                restaurants={filteredRestaurants}
                onRestaurantClick={handleRestaurantClick}
              />
            )}

            {/* Empty State */}
            {shouldShowEmptyState(isLoading, errorMsg, filteredRestaurants) && (
              <div className="home-empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8 15h8"/>
                  <line x1="9" y1="9" x2="9.01" y2="9"/>
                  <line x1="15" y1="9" x2="15.01" y2="9"/>
                </svg>
                <h3>{HOME_EMPTY_TITLE}</h3>
                <p>{HOME_EMPTY_MESSAGE}</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
