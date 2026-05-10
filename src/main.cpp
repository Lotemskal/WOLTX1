#include <iostream>
#include <sstream>
#include <map>
#include <set>
#include <vector>
#include "User.h"
#include "Product.h"
#include "Recommender.h"

using namespace std;
std::map<std::string, User> globalUsers;
int main()
{
    string line;
    map<string, User> users; // map of userId -> User object
    Recommender recommender; // recommendation handler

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

            // get recommendation from Recommender
            vector<int> results = recommender.recommend(users, userId, productId);

            // output result
            if (results.empty())
            {
                cout << "No recommendation" << endl;
                continue;
            }
            else
            {
                for (int id : results)
                {
                    cout << id << " ";
                }
                cout << endl;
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