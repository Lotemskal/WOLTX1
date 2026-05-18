#ifndef COMMANDHANDLER_H
#define COMMANDHANDLER_H

#include <string>
#include <map>
#include <vector>

#include "User.h"
#include "Recommender.h"

using namespace std;

class CommandHandler {

private:

    map<string, User> users;

    Recommender recommender;

public:

    string handleCommand(const string& command);

private:

    vector<string> split(const string& line);

    string handlePost(const vector<string>& tokens);

    string handlePatch(const vector<string>& tokens);

    string handleDelete(const vector<string>& tokens);

    string handleGet(const vector<string>& tokens);
};

#endif