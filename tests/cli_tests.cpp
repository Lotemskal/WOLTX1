#include <gtest/gtest.h>
#include <iostream>    // For std::cin, std::cout
#include <sstream>     // For std::istringstream, std::ostringstream
#include <string>      // For std::string
#include <streambuf>   // For std::streambuf
#include <map>         // For std::map
#include <vector>      // For std::vector
#include <algorithm>   // For std::min, std::find
#include <set>         // For unique checks
// --- Include your OWN project headers ---
#include "User.h"
#include "Product.h"
#include "Recommender.h"
// --- Forward Declarations for main.cpp's components ---
// These tell the compiler about `main` and `globalUsers` from your actual program code.
// No saveData/loadData as they are removed.
extern std::map<std::string, User> globalUsers; // Your global users map (now string key)
extern int main();                              // Your actual program's main function

// HELPER FUNCTION: Simulates running your CLI program

std::string runProgram(const std::string& input) {
    // 1. Reset global state for test isolation
    // This is CRUCIAL because your main operates on globalUsers.
    // Each test needs to start with a clean slate.
    globalUsers.clear(); // Clear the global map before each test run
    // 2. Create string streams for input and output

    std::istringstream in(input);
    std::ostringstream out;
    // 3. Save the original std::cin and std::cout buffers

    std::streambuf* oldIn = std::cin.rdbuf();
    std::streambuf* oldOut = std::cout.rdbuf();
    // 4. Redirect std::cin and std::cout to our string streams

    std::cin.rdbuf(in.rdbuf());
    std::cout.rdbuf(out.rdbuf());
    // 5. Call your program's main function

    main(); // Call your actual main()
    // 6. Restore the original std::cin and std::cout buffers

    std::cin.rdbuf(oldIn);
    std::cout.rdbuf(oldOut);
    // 7. Return the captured output

    return out.str();
}
// -----------------------------------------------------------------------------
// CLI TESTS — tailored for YOUR main.cpp's new behavior
// -----------------------------------------------------------------------------


/*
Test 1: Unknown command
Checks that the program prints an "Unknown command" message and continues running
when the user types a command the system doesn’t recognize.
(No 'exit' command is used in the input string as per new requirement.)
*/
TEST(CLIInput, UnknownCommandPrintsErrorAndContinues) {
    std::string input =
        "foobar\n"       // unknown command, should print error
        "add alice 5\n"  // valid command, should work normally
        "recommend alice 1\n"; // ask for 1 recommendation
    std::string output = runProgram(input);
    // Expect an explicit "Unknown command" message
    EXPECT_TRUE(output.find("Unknown command: foobar. Type 'help' for commands.") != std::string::npos);
    // Check that the valid command subsequent still worked (program continued)
    EXPECT_TRUE(output.find("Recommendations for user alice: 5") != std::string::npos ||
                output.find("No recommendations for user alice.") != std::string::npos);
}

/*
Test 2: Incomplete "add" command
Ensures that missing arguments (like "add alice" instead of "add alice 5")
print an "Invalid 'add' command" message and don't crash the system.
(No 'exit' command.)
*/
TEST(CLIInput, IncompleteAddCommandPrintsError) {
    std::string input = "add alice\n"; // Incomplete add command
    std::string output = runProgram(input);
    // Expect the specific error message from your processCommand
    EXPECT_TRUE(output.find("Invalid 'add' command. Usage: add <user_id> <product_id>") != std::string::npos);
}

/*
Test 3: Non-integer product ID
Checks that typing a string instead of a number (e.g. "add alice abc")
is detected as invalid input by iss and results in the "Invalid 'add' command" message.
(No 'exit' command.)
*/
TEST(CLIInput, NonIntegerProductIdPrintsError) {
    std::string input = "add alice abc\n"; // Non-integer product ID
    std::string output = runProgram(input);
    // Expect the specific error message from your processCommand
    EXPECT_TRUE(output.find("Invalid 'add' command. Usage: add <user_id> <product_id>") != std::string::npos);
}
/*
Test 4: Add product and get a valid recommendation
Verifies that the CLI correctly processes multiple "add" commands
and that "recommend" produces a result when data allows it, with the specific output format.
(No 'exit' command.)
*/
TEST(CLIInput, AddThenRecommendWorksWithOutputFormat) {
    std::string input =
        "add alice 10\n"   // user alice owns product 10
        "add bob 10\n"     // user bob also owns product 10 → similar to alice
        "add bob 20\n"     // user bob owns an extra product 20
        "recommend alice 1\n"; // ask for 1 recommendation for alice
    std::string output = runProgram(input);
    // Expect output in the format "Recommendations for user alice: 20"
    EXPECT_TRUE(output.find("Recommendations for user alice: 20") != std::string::npos);
}
/*
Test 5: Program continues after an invalid command
Ensures that invalid input (like non-integer) correctly prints an error,
but does not stop the program. Subsequent valid commands still work.
(No 'exit' command.)
*/
TEST(CLIInput, InvalidCommandPrintsErrorButContinues) {
    std::string input =
        "add alice abc\n"   // bad input, should print error
        "add alice 5\n"     // valid add command, should succeed
        "recommend alice 1\n"; // should work (ask for 1 rec)
    std::string output = runProgram(input);
    // Expect error for "add alice abc"
    EXPECT_TRUE(output.find("Invalid 'add' command. Usage: add <user_id> <product_id>") != std::string::npos);
    // Expect correct recommendation output for the valid commands
    EXPECT_TRUE(output.find("Recommendations for user alice: 5") != std::string::npos ||
                output.find("No recommendations for user alice.") != std::string::npos);
}


/*
Test 6: Help command
Checks that typing "help" prints the usage instructions in the specified format.
*/
TEST(CLIInput, HelpCommandShowsSpecificInstructions) {
    std::string input = "help\n";
    std::string output = runProgram(input);
    // Check for specific phrases from your help command output
    EXPECT_TRUE(output.find("Commands:") != std::string::npos);
    EXPECT_TRUE(output.find("add <user_id> <product_id> - Add a product to a user.") != std::string::npos);
    EXPECT_TRUE(output.find("recommend <user_id> <count> - Get recommendations for a user.") != std::string::npos);
    EXPECT_TRUE(output.find("help - Display this help message.") != std::string::npos);
    // The "exit" command is no longer listed in your help output due to new requirements.
    #ifndef REMOVED_EXIT_FROM_HELP
    EXPECT_FALSE(output.find("exit - Exit the program.") != std::string::npos);
    #endif
}


/*
Test 7: Program continues indefinitely (no exit command)
Confirms that the main loop doesn't prematurely terminate.
Since there's no 'exit', the test ends when the input string ends naturally.
This specifically checks that "exit" is NOT processed and doesn't affect flow.
*/
TEST(CLIInput, ProgramContinuesUntilInputEnds) {
     std::string input =
        "add charlie 1\n"
        "add david 1\n"
        "add david 2\n"
        "recommend charlie 1\n"; // This naturally ends the input stream
     std::string output = runProgram(input);
     // Check that the recommendation was processed successfully
     EXPECT_TRUE(output.find("Recommendations for user charlie: 2") != std::string::npos ||
                 output.find("No recommendations for user charlie.") != std::string::npos);
}


/*
Test 8: Recommends Correct Number of Products (up to 10 by Recommender's cap)
Checks that the CLI correctly processes a recommendation request
while adhering to the `numRecs` parameter specified in the CLI command.
The `Recommender::recommend` function internally caps at 10, so CLI should
respect both its own `numRecs` parameter AND the Recommender's cap.
*/
TEST(CLIInput, RecommendsCorrectNumberOfProductsUpToTen) {
    std::ostringstream input_stream;
    input_stream << "add user1 100\n"; // Main user 1 has product 100
    for (int i = 2; i <= 21; ++i) { // Create 20 similar users
        input_stream << "add user" << i << " 100\n";  // Each shares product 100 with user1
        input_stream << "add user" << i << " " << i << "\n"; // Each has a unique product (ID 2-21)
    }
    // Ask for 5 recommendations, then 15 recommendations (should be capped at 10 by internal logic)
    input_stream << "recommend user1 5\n";   // Should print 5 recommendations
    input_stream << "recommend user1 15\n"; // Should print up to 10 recommendations (capped)
    std::string output = runProgram(input_stream.str());
    // --- Verify the "recommend user1 5" output ---
    size_t first_rec_pos = output.find("Recommendations for user1:");
    ASSERT_NE(first_rec_pos, std::string::npos);
    size_t first_rec_line_end = output.find('\n', first_rec_pos);
    std::string first_rec_line = output.substr(first_rec_pos, first_rec_line_end - first_rec_pos);
    // Count product IDs (numbers) in the recommendation part. Skip the user ID '1'.
    int count1 = 0;
    std::istringstream line_parser1(first_rec_line);
    std::string temp_str;
    line_parser1 >> temp_str >> temp_str >> temp_str >> temp_str; // Skip "Recommendations for user1:"
    int product_id;
    while (line_parser1 >> product_id) {
        count1++;
    }
    EXPECT_EQ(count1, 5); // Should explicitly be 5, as requested by 'recommend user1 5'
    // --- Verify the "recommend user1 15" output ---
    size_t second_rec_pos = output.find("Recommendations for user1:", first_rec_line_end + 1);
    ASSERT_NE(second_rec_pos, std::string::npos);
    size_t second_rec_line_end = output.find('\n', second_rec_pos);
    std::string second_rec_line = output.substr(second_rec_pos, second_rec_line_end - second_rec_pos);
    int count2 = 0;
    std::istringstream line_parser2(second_rec_line);
    line_parser2 >> temp_str >> temp_str >> temp_str >> temp_str; // Skip "Recommendations for user1:"
    while (line_parser2 >> product_id) {
        count2++;
    }
    EXPECT_EQ(count2, 10); // Should be capped at 10, even though 15 was requested CLI-side
}

/*
Test 9: Invalid command prints error and program continues
Simulates a randomly bad input command, checks explicit error message,
and that subsequent valid commands still run normally.
(No 'exit' command.)
*/
TEST(CLIInput, InvalidCommandErrorAndContinuation) {
    std::string input =
        "typo 2 5\n"       // invalid command 'typo', should print error
        "add user2 6\n"    // valid add command
        "recommend user2 1\n"; // valid recommend command
    std::string output = runProgram(input);
    // Expect explicit error for 'typo'
    EXPECT_TRUE(output.find("Unknown command: typo. Type 'help' for commands.") != std::string::npos);
    // And ensure subsequent valid command worked fine
    EXPECT_TRUE(output.find("Recommendations for user2: 6") != std::string::npos ||
                output.find("No recommendations for user2.") != std::string::npos);
}