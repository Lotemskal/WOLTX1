#ifndef PRODUCT_H
#define PRODUCT_H

class Product {
private:
    int id;
public:
    Product(int id) : id(id) {}
    int getId() const { return id; }

    // Required for std::set ordering
    bool operator<(const Product& other) const {
        return this->id < other.id;
    }

    // Required for equality checks in tests
    bool operator==(const Product& other) const {
        return this->id == other.id;
    }
};

#endif