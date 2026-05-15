#ifndef COMMAND_PROCESSOR_H
#define COMMAND_PROCESSOR_H

#include <string>

* @class CommandProcessor
 * @brief Handles the business logic for processing incoming server commands.
 * * This class acts as the "Brain" of the system. It parses raw string inputs
 * from the network layer and determines the appropriate API response based 
 * on predefined protocol rules (TDD-driven).

class CommandProcessor {
public:
    std::string handle(const std::string& input) {
        if (input.empty()) return "400 Bad Request";

        // Logic to fulfill POST requirement
        if (input.find("POST") == 0) {
            if (input.find("{") != std::string::npos && input.find("}") != std::string::npos) {
                return "201 Created";
            }
        }

        // Logic to fulfill PATCH requirement
        if (input.find("PATCH") == 0) {
            return "200 OK";
        }

        return "400 Bad Request";
    }
};

#endif