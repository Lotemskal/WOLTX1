#include <iostream>
#include <sstream>
#include <map>
#include <set>
#include "User.h"
#include "Product.h"
using namespace std;

int main()
{
    string line;
    map<string, User> users; // map of userId -> User object

    while (getline(cin, line))
    {
        stringstream ss(line);
        string command;
        ss >> command; // read command

        if (command == "add")
        {
            string userId;
            if (!(ss >> userId))
                continue; // invalid input

            // create user if not exists
            if (users.find(userId) == users.end())
            {
                users[userId] = User(userId);
            }

            string productId;
            // add all products to user
            while (ss >> productId)
            {
                users[userId].addProduct(Product(stoi(productId)));
            }
        }
        else if (command == "recommend")
        {
            string userId;
            int productId;
            if (!(ss >> userId >> productId))
                continue; // invalid input

            // check if user exists
            if (users.find(userId) == users.end())
            {
                cout << "User not found" << endl;
                continue;
            }

            map<int, int> productCount; // productId -> number of matches

            // iterate over all users to find those who have the product
            for (const auto &pair : users)
            {
                const User &otherUser = pair.second;

                if (pair.first == userId)
                    continue; // skip same user

                // check if other user has the target product
                if (otherUser.hasProduct(Product(productId)))
                {

                    // count other products of similar users
                    for (const Product &p : otherUser.getProducts())
                    {
                        int pId = p.getId();

                        if (pId == productId)
                            continue; // skip same product

                        if (users[userId].hasProduct(Product(pId)))
                            continue; // skip products already owned by user

                        productCount[pId]++; // increase score
                    }
                }
            }

            int bestProduct = -1;
            int maxCount = 0;

            // find product with highest score
            for (const auto &pair : productCount)
            {
                if (pair.second > maxCount)
                {
                    maxCount = pair.second;
                    bestProduct = pair.first;
                }
            }

            // output result
            if (bestProduct == -1)
            {
                cout << "No recommendation" << endl;
            }
            else
            {
                cout << bestProduct << endl;
            }
        }
        else if (command == "help")
        {
            // print usage
            cout << "add [userid] [productid1] [productid2] ..." << endl;
            cout << "recommend [userid] [productid]" << endl;
            cout << "help" << endl;
        }
        else
        {
            continue; // ignore unknown commands
        }
    }

    return 0;
}