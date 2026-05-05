#include <iostream>
#include <sstream>
#include <map>
#include <set>
#include "User.h"
#include "Product.h"
using namespace std;

int main() {
    string line;
    map<string, User> users;

    while (getline(cin, line)) {
        stringstream ss(line);
        string command;
        ss >> command;

        if (command == "add") {
            string userId;
            if (!(ss >> userId)) continue;

            if (users.find(userId) == users.end()) {
                users[userId] = User(userId);
            }

            string productId;
            while (ss >> productId) {
                users[userId].addProduct(Product(stoi(productId)));
            }

        } else if (command == "recommend") {
            string userId;
            int productId;
            if (!(ss >> userId >> productId)) continue;

            if (users.find(userId) == users.end()) {
                cout << "User not found" << endl;
                continue;
            }

            map<int, int> productCount;

            for (const auto& pair : users) {
                const User& otherUser = pair.second;

                if (pair.first == userId) continue;

                if (otherUser.hasProduct(Product(productId))) {

                    for (const Product& p : otherUser.getProducts()) {
                        int pId = p.getId();

                        if (pId == productId) continue;

                        if (users[userId].hasProduct(Product(pId))) continue;

                        productCount[pId]++;
                    }
                }
            }

            int bestProduct = -1;
            int maxCount = 0;

            for (const auto& pair : productCount) {
                if (pair.second > maxCount) {
                    maxCount = pair.second;
                    bestProduct = pair.first;
                }
            }

            if (bestProduct == -1) {
                cout << "No recommendation" << endl;
            } else {
                cout << bestProduct << endl;
            }

        } else if (command == "help") {
            cout << "add [userid] [productid1] [productid2] ..." << endl;
            cout << "recommend [userid] [productid]" << endl;
            cout << "help" << endl;

        } else {
            continue;
        }
    }

    return 0;
}