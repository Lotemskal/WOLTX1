#ifndef PRODUCT_H
#define PRODUCT_H

class Product {
private:
    int id;

public:
    Product();
    Product(int id);

    int getId() const;

    bool operator<(const Product& other) const;
};

#endif