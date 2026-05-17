#ifndef USER_H
#define USER_H

#include <string>
#include <set>
#include "Product.h"
using namespace std;

// Represents a user in the recommendation system
class User
{
private:
    string id;             // user ID
    set<Product> products; // products associated with the user

public:
    User();
    User(string id);

    // Adds a product to the user's history
    void addProduct(const Product &product);

    // Returns all products the user interacted with
    const set<Product> &getProducts() const;

    // Get user ID
    string getId() const;

    // Check if user has a product
    bool hasProduct(const Product &product) const;

    bool removeProduct(int productId);
};

#endif