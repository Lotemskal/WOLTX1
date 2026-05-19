#include "CommandHandler.h"

#include <sstream>
#include <vector>

using namespace std;

vector<string> CommandHandler::split(const string& line) {

    vector<string> tokens;

    stringstream ss(line);

    string token;

    while (ss >> token) {
        tokens.push_back(token);
    }

    return tokens;
}

string CommandHandler::handleCommand(const string& command) {

    vector<string> tokens = split(command);

    if (tokens.empty()) {
        return "400 Bad Request\n";
    }

    string action = tokens[0];

    // HELP command
    if (action == "help") {

        return
            "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
            "GET, arguments: [userid] [productid]\n"
            "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
            "POST, arguments: [userid] [productid1] [productid2] ...\n"
            "help\n";
    }

    // POST command
    if (action == "POST") {
        return handlePost(tokens) + "\n";
    }

    // PATCH command
    if (action == "PATCH") {
        return handlePatch(tokens) + "\n";
    }

    // DELETE command
    if (action == "DELETE") {
        return handleDelete(tokens) + "\n";
    }

    // GET command
    if (action == "GET") {
        return handleGet(tokens) + "\n";
    }

    // Unknown command
    return "400 Bad Request\n";
}

string CommandHandler::handlePost(const vector<string>& tokens) {

    // POST userid product...
    if (tokens.size() < 3) {
        return "400 Bad Request";
    }

    string userId = tokens[1];

    // User already exists
    if (users.find(userId) != users.end()) {
        return "404 Not Found";
    }

    User newUser(userId);

    for (size_t i = 2; i < tokens.size(); i++) {

        int productId;

        try {
            productId = stoi(tokens[i]);
        }
        catch (...) {
            return "400 Bad Request";
        }

        newUser.addProduct(Product(productId));
    }

    users[userId] = newUser;

    return "201 Created";
}

string CommandHandler::handlePatch(const vector<string>& tokens) {

    // PATCH userid product...
    if (tokens.size() < 3) {
        return "400 Bad Request";
    }

    string userId = tokens[1];

    // User does not exist
    if (users.find(userId) == users.end()) {
        return "404 Not Found";
    }

    for (size_t i = 2; i < tokens.size(); i++) {

        int productId;

        try {
            productId = stoi(tokens[i]);
        }
        catch (...) {
            return "400 Bad Request";
        }

        users[userId].addProduct(Product(productId));
    }

    return "204 No Content";
}

string CommandHandler::handleDelete(const vector<string>& tokens) {

    // DELETE userid product...
    if (tokens.size() < 3) {
        return "400 Bad Request";
    }

    string userId = tokens[1];

    // User does not exist
    if (users.find(userId) == users.end()) {
        return "404 Not Found";
    }

    for (size_t i = 2; i < tokens.size(); i++) {

        int productId;

        try {
            productId = stoi(tokens[i]);
        }
        catch (...) {
            return "400 Bad Request";
        }

        bool removed = users[userId].removeProduct(productId);

        // Product was not found
        if (!removed) {
            return "404 Not Found";
        }
    }

    return "204 No Content";
}

string CommandHandler::handleGet(const vector<string>& tokens) {

    // GET must contain exactly 3 tokens
    if (tokens.size() != 3) {
        return "400 Bad Request";
    }

    string userId = tokens[1];

    int productId;

    try {
        productId = stoi(tokens[2]);
    } catch (...) {
        return "400 Bad Request";
    }

    // user does not exist
    if (users.find(userId) == users.end()) {
        return "404 Not Found";
    }

    // get recommendations
    vector<int> recommendations =
        recommender.recommend(users, userId, productId);

    // no recommendations found
    if (recommendations.empty()) {
        return "404 Not Found";
    }

    string response = "200 Ok\n";

    for (int id : recommendations) {
        response += to_string(id) + " ";
    }

    // remove last space
    if (!recommendations.empty()) {
        response.pop_back();
    }

    return response;
}