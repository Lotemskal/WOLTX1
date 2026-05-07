#ifndef PRODUCT_H
#define PRODUCT_H

// Represents a product in the system
class Product
{
private:
    int id; // product ID

public:
    Product();
    Product(int id);

    // Get product ID
    int getId() const;

    // Compare products by ID (used for ordering in set)
    bool operator<(const Product &other) const;
};

#endif