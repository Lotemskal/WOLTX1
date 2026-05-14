#ifndef COMMANDHANDLER_H
#define COMMANDHANDLER_H

#include <string>
#include <map>

#include "User.h"
#include "Recommender.h"

using namespace std;

class CommandHandler {
private:
    map<string, User> users;
    Recommender recommender;

public:
    string handleCommand(const string& command);
};

#endif