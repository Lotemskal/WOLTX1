#ifndef RECOMMENDER_H
#define RECOMMENDER_H

#include <map>
#include <string>
#include <vector>
#include "User.h"
using namespace std;

// Handles recommendation logic
class Recommender {
public:
    // Returns up to 10 recommended product IDs
    vector<int> recommend(const map<string, User>& users, const string& userId, int productId);
};

#endif