import RestaurantCard from "./RestaurantCard";

export default function RestaurantSection({ title, restaurants, onRestaurantClick }) {
  if (!restaurants || restaurants.length === 0) {
    return null;
  }

  return (
    <section className="restaurant-section">
      <h2 className="section-title">{title}</h2>
      <div className="restaurant-grid">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            onClick={() => onRestaurantClick && onRestaurantClick(restaurant.id)}
          />
        ))}
      </div>
    </section>
  );
}
