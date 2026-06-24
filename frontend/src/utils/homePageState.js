export const HOME_LOADING_MESSAGE = "Loading your favorite restaurants...";
export const HOME_EMPTY_TITLE = "No Restaurants Found";
export const HOME_EMPTY_MESSAGE =
  "We couldn't find any restaurants matching your query. Try searching for something else!";

export function isHomePageAccessible(isAuthenticated) {
  return Boolean(isAuthenticated);
}

export function getRestaurantSearchResults(searchResults) {
  return searchResults.filter((item) => item.address !== undefined);
}

export function getProductSearchResults(searchResults) {
  return searchResults.filter((item) => item.restaurantId !== undefined);
}

export function filterProductsByCategory(products, selectedCategory) {
  if (selectedCategory === "All") {
    return products;
  }

  const keyword = selectedCategory.toLowerCase().slice(0, -1);
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(keyword) ||
      (product.description &&
        product.description.toLowerCase().includes(keyword))
  );
}

export function filterRestaurantsByCategory(restaurants, selectedCategory) {
  if (selectedCategory === "All") {
    return restaurants;
  }

  const keyword = selectedCategory.toLowerCase().slice(0, -1);
  return restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(keyword) ||
      (restaurant.description &&
        restaurant.description.toLowerCase().includes(keyword))
  );
}

export function buildHomeSections(filteredRestaurants, searchQuery, selectedCategory) {
  const isDefaultView = searchQuery === "" && selectedCategory === "All";

  if (!isDefaultView) {
    return {
      isDefaultView,
      promotedRestaurants: [],
      nearbyRestaurants: [],
      allRestaurants: filteredRestaurants
    };
  }

  return {
    isDefaultView,
    promotedRestaurants: filteredRestaurants.slice(0, 2),
    nearbyRestaurants: filteredRestaurants.slice(2, 5),
    allRestaurants: filteredRestaurants.slice(5)
  };
}

export function getHomeResultsTitle(searchQuery, selectedCategory) {
  return searchQuery ? "Search Results" : `${selectedCategory} Selection`;
}

export function shouldShowEmptyState(isLoading, errorMsg, filteredRestaurants, filteredProducts = []) {
  return !isLoading && !errorMsg && filteredRestaurants.length === 0 && filteredProducts.length === 0;
}
