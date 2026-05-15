#include <gtest/gtest.h>
#include "CommandProcessor.h" // Your logic class

// 1. Test cases for POST
TEST(WoltTDD, HandleValidPost) {
    CommandProcessor proc;
    std::string input = "POST customer {\"id\": 1, \"name\": \"Lotem\"}";
    EXPECT_EQ(proc.handle(input), "201 Created");
}

// 2. Test cases for PATCH
TEST(WoltTDD, HandleValidPatch) {
    CommandProcessor proc;
    std::string input = "PATCH customer/1 {\"address\": \"Herzliya\"}";
    EXPECT_EQ(proc.handle(input), "200 OK");
}

// 3. Test cases for Invalid Commands
TEST(WoltTDD, HandleUnknownCommand) {
    CommandProcessor proc;
    EXPECT_EQ(proc.handle("GET_FOOD /pizza"), "400 Bad Request");
}

// 4. Edge Cases: Malformed JSON or Empty Input
TEST(WoltTDD, HandleEdgeCases) {
    CommandProcessor proc;
    
    // Case: Missing closing bracket
    EXPECT_EQ(proc.handle("POST customer {\"id\": 1"), "400 Bad Request");
    
    // Case: Empty string
    EXPECT_EQ(proc.handle(""), "400 Bad Request");
}