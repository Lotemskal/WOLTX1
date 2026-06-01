#include <gtest/gtest.h>
#include "CommandProcessor.h"
// ------------------------------------------------------------
// POST Tests
// ------------------------------------------------------------
TEST(CommandProcessorTests, PostCreatesNewUser) {
    CommandProcessor proc;
    EXPECT_EQ(proc.handle("POST 10 1 2 3\n"), "201 Created\n");
}
TEST(CommandProcessorTests, PostExistingUserReturns404) {
    CommandProcessor proc;
    proc.handle("POST 10 1 2\n");  // Creates user 10
    EXPECT_EQ(proc.handle("POST 10 7 8\n"), "404 Not Found\n");
}
// ------------------------------------------------------------
// PATCH Tests
// ------------------------------------------------------------
TEST(CommandProcessorTests, PatchUpdatesExistingUser) {
    CommandProcessor proc;
    proc.handle("POST 5 10 20\n");
    EXPECT_EQ(proc.handle("PATCH 5 30 40\n"), "204 No Content\n");
}
TEST(CommandProcessorTests, PatchNonExistingUserReturns404) {
    CommandProcessor proc;
    EXPECT_EQ(proc.handle("PATCH 99 1 2\n"), "404 Not Found\n");
}
// ------------------------------------------------------------
// DELETE Tests
// ------------------------------------------------------------
TEST(CommandProcessorTests, DeleteRemovesProducts) {
    CommandProcessor proc;
    proc.handle("POST 3 1 2 3\n");
    EXPECT_EQ(proc.handle("DELETE 3 2 3\n"), "204 No Content\n");
}
// ------------------------------------------------------------
// GET (recommend) Tests
// ------------------------------------------------------------
TEST(CommandProcessorTests, GetReturns200AndBlankLines) {
    CommandProcessor proc;
    proc.handle("POST 1 5 6\n");
    proc.handle("POST 2 6 7\n");
    std::string out = proc.handle("GET 1 3\n");
    // Must begin with:
    // 200 Ok
    // <empty line>
    // <empty line>
    //EXPECT_TRUE(out.starts_with("200 Ok\n\n"));
    EXPECT_TRUE(out.find("200 Ok\n\n") == 0);
}
// ------------------------------------------------------------
// HELP Tests
// ------------------------------------------------------------
TEST(CommandProcessorTests, HelpReturnsAlphabeticalAndHelpLast) {
    CommandProcessor proc;
    std::string expected =
        "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "help\n";
    EXPECT_EQ(proc.handle("help\n"), expected);
}
// ------------------------------------------------------------
// Bad Request Tests
// ------------------------------------------------------------
TEST(CommandProcessorTests, UnknownCommandReturns400) {
    CommandProcessor proc;
    EXPECT_EQ(proc.handle("HELLO_WORLD\n"), "400 Bad Request\n");
}
TEST(CommandProcessorTests, MalformedCommandReturns400) {
    CommandProcessor proc;
    EXPECT_EQ(proc.handle("POST\n"), "400 Bad Request\n");
    EXPECT_EQ(proc.handle("DELETE\n"), "400 Bad Request\n");
    EXPECT_EQ(proc.handle("PATCH\n"), "400 Bad Request\n");
    EXPECT_EQ(proc.handle("GET\n"), "400 Bad Request\n");
}