#include "User.h"

User::User() {}

User::User(string id) {
    this->id = id;
}

void User::addProduct(const string& productId) {
    products.insert(productId);
}

const set<string>& User::getProducts() const {
    return products;
}

string User::getId() const {
    return id;
}