#include <iostream>
#include <sstream>
#include <map>
#include <set>
using namespace std;

int main() {
    string line;
    map<int, set<int>> userProducts;

    while (getline(cin, line)) {
        stringstream ss(line);
        string command;
        ss >> command;

        if (command == "add") {
            int userId;
            if (!(ss >> userId)) continue;

            int productId;
            while (ss >> productId) {
                userProducts[userId].insert(productId);
            }
            

        } else if (command == "recommend") {
            int userId, productId;
            if (!(ss >> userId >> productId)) continue;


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