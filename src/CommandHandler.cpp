#include "CommandHandler.h"

#include <sstream>

using namespace std;

string CommandHandler::handleCommand(const string& command) {

    stringstream ss(command);

    string action;
    ss >> action;

    // HELP command
    if (action == "help") {

        return
            "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
            "GET, arguments: [userid] [productid]\n"
            "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
            "POST, arguments: [userid] [productid1] [productid2] ...\n"
            "help\n";
    }

    // Unknown command
    return "400 Bad Request\n";
}