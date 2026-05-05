#include "Product.h"

// Default constructor (initialize with id = 0)
Product::Product() : id(0) {}

// Initialize product with given ID
Product::Product(int id) {
    this->id = id;
}

// Return product ID
int Product::getId() const {
    return id;
}

// Compare products by ID (required for set ordering)
bool Product::operator<(const Product &other) const
{
    return this->id < other.id;
}