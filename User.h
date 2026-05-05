#ifndef USER_H
#define USER_H

#include <string>
#include <set>

using namespace std;

class User {
private:
    string id;
    set<string> products;

public:
    User();
    User(string id);

    void addProduct(const string& productId);

    const set<string>& getProducts() const;

    string getId() const;
};

#endif