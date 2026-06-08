class Restaurant {
  constructor(id, name, address, phone) {
    this.id = id;
    this.name = name;
    this.address = address;
    this.phone = phone;
    this.createdAt = new Date().toISOString();
  }
}

module.exports = Restaurant;