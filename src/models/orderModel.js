class Order {
  constructor(
    id,
    userId,
    restaurantId,
    products
  ) {
    this.id = id;
    this.userId = userId;
    this.restaurantId = restaurantId;
    this.products = products;
  }
}

module.exports = Order;