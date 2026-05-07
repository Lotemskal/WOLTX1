#include "Recommender.h"
#include <vector>
#include <algorithm>
#include <set>

using namespace std;

// Recommend products based on similar users (top 10)
vector<int> Recommender::recommend(const map<string, User>& users,
                                   const string& userId,
                                   int productId)
{
    map<int, int> productScore; // productId -> total score

    // check if user exists
    if (users.find(userId) == users.end()) {
        return {};
    }

    const User& currentUser = users.at(userId);

    // collect all products in the system
    set<int> allProducts;

    for (const auto& pair : users) {
        for (const Product& p : pair.second.getProducts()) {
            allProducts.insert(p.getId());
        }
    }

    // calculate similarity and accumulate scores
    for (const auto& pair : users) {

        const string& otherId = pair.first;
        const User& otherUser = pair.second;

        // skip same user
        if (otherId == userId) {
            continue;
        }

        // only users who viewed the queried product
        if (!otherUser.hasProduct(Product(productId))) {
            continue;
        }

        // calculate similarity
        int similarity = 0;

        for (const Product& p : otherUser.getProducts()) {

            // don't count queried product itself
            if (p.getId() == productId) {
                continue;
            }

            if (currentUser.hasProduct(p)) {
                similarity++;
            }
        }

        // add weighted score to candidate products
        for (const Product& p : otherUser.getProducts()) {

            int pId = p.getId();

            // skip queried product
            if (pId == productId) {
                continue;
            }

            // skip already owned products
            if (currentUser.hasProduct(p)) {
                continue;
            }

            productScore[pId] += similarity;
        }
    }

    // include zero-score products
    for (int pId : allProducts) {

        if (pId == productId) {
            continue;
        }

        if (currentUser.hasProduct(Product(pId))) {
            continue;
        }

        if (productScore.find(pId) == productScore.end()) {
            productScore[pId] = 0;
        }
    }

    // move to vector for sorting
    vector<pair<int, int>> sortedProducts;

    for (const auto& pair : productScore) {
        sortedProducts.push_back(pair); // {productId, score}
    }

    // sort by score descending, then productId ascending
    sort(sortedProducts.begin(), sortedProducts.end(),
         [](const pair<int, int>& a, const pair<int, int>& b) {

             if (a.second != b.second) {
                 return a.second > b.second;
             }

             return a.first < b.first;
         });

    // take top 10
    vector<int> result;

    for (int i = 0; i < sortedProducts.size() && i < 10; i++) {
        result.push_back(sortedProducts[i].first);
    }

    return result;
}

/*
#include "Recommender.h"
#include <vector>
#include <algorithm>
#include <set>

// Recommend products based on similar users (top 10)
vector<int> Recommender::recommend(const map<string, User>& users, const string& userId, int productId) {

    map<int, int> productScore; // productId -> total score
    const User& currentUser = users.at(userId);

    // collect all products in the system
    set<int> allProducts;
    for (const auto& pair : users) {
        for (const Product& p : pair.second.getProducts()) {
            allProducts.insert(p.getId());
        }
    }

    // calculate similarity and accumulate scores
    for (const auto& pair : users) {
        const string& otherId = pair.first;
        const User& otherUser = pair.second;

        if (otherId == userId) continue;

        // calculate similarity (number of common products)
        int similarity = 0;
        for (const Product& p : otherUser.getProducts()) {
            if (currentUser.hasProduct(p)) {
                similarity++;
            }
        }

        // skip users with no similarity
        if (similarity == 0) continue;

        // add weighted score to products
        for (const Product& p : otherUser.getProducts()) {
            int pId = p.getId();

            if (pId == productId) continue; // skip queried product
            if (currentUser.hasProduct(p)) continue; // skip owned products

            productScore[pId] += similarity; // weighted score
        }
    }

    // include products with zero score
    for (int pId : allProducts) {
        if (pId == productId) continue;
        if (currentUser.hasProduct(Product(pId))) continue;

        if (productScore.find(pId) == productScore.end()) {
            productScore[pId] = 0;
        }
    }

    // move to vector for sorting
    vector<pair<int,int>> sortedProducts;
    for (const auto& pair : productScore) {
        sortedProducts.push_back(pair); // {productId, score}
    }

    // sort by score desc, then productId asc
    sort(sortedProducts.begin(), sortedProducts.end(),
        [](const pair<int,int>& a, const pair<int,int>& b) {
            if (a.second != b.second)
                return a.second > b.second; // higher score first
            return a.first < b.first; // smaller id first
        });

    // take top 10
    vector<int> result;
    for (int i = 0; i < sortedProducts.size() && i < 10; i++) {
        result.push_back(sortedProducts[i].first);
    }

    return result;
}

*/