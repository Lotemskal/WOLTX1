#include "User.h"

User::User() : id("") {}
User::User(std::string id) : id(id) {}

void User::addProduct(const Product &product) {
    products.insert(product);
}

const std::set<Product>& User::getProducts() const {
    return products;
}

std::string User::getId() const {
    return id;
}

bool User::hasProduct(const Product &product) const {
    // This uses the operator< we just defined
    return products.find(product) != products.end();
}