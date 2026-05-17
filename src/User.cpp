#include "User.h"
#include <string>

// Default constructor
User::User() {}

// Initialize user with ID
User::User(string id)
{
    this->id = id;
}

// Insert product into the set (no duplicates by design)
void User::addProduct(const Product &product)
{
    products.insert(product);
}

// Return reference to user's products (no copy for efficiency)
const set<Product> &User::getProducts() const
{
    return products;
}

// Return user ID
string User::getId() const
{
    return id;
}

// Check if product exists in the set
bool User::hasProduct(const Product &product) const
{
    return products.find(product) != products.end();
}

bool User::removeProduct(int productId) {
    Product p(productId);

    auto it = products.find(p);

    if (it == products.end()) {
        return false;
    }

    products.erase(it);
    return true;
}