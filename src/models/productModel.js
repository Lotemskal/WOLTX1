class Product {
  constructor(
    id,
    restaurantId,
    name,
    description,
    priceCents,
    isAvailable = true
  ) {
    this.id = id;
    this.restaurantId = restaurantId;
    this.name = name;
    this.description = description;
    this.priceCents = priceCents;
    this.isAvailable = isAvailable;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }
}

module.exports = Product;