class Restaurant {
  constructor(id, name, address, phone, description) {
    this.id = id;
    this.name = name;
    this.address = address;
    this.phone = phone;
    this.description = description;
    this.createdAt = new Date().toISOString();
  }
}

module.exports = Restaurant;
