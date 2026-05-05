#include "Product.h"

Product::Product() : id(0) {}

Product::Product(int id) {
    this->id = id;
}

int Product::getId() const {
    return id;
}

bool Product::operator<(const Product& other) const {
    return this->id < other.id;
}