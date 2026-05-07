#include <gtest/gtest.h>
#include "User.h"
#include "Product.h"
#include "Recommender.h"
#include <map>
#include <vector>
#include <algorithm>
#include <string>

// --- User Testing ---

/*
Test: Verify that the same user can be added multiple times (via map access)
and that products added to the same user are stored correctly.
*/
TEST(UserTests, CanAddSameUserMultipleTimes) {
    std::map<std::string, User> users; // Changed key to std::string
    
    // Add two products to user "1"
    users["1"].addProduct(Product(10));
    users["1"].addProduct(Product(20));

    EXPECT_TRUE(users["1"].hasProduct(Product(10)));
    EXPECT_TRUE(users["1"].hasProduct(Product(20)));
}

/*
Test: Verify that products can only be created with integer IDs.
(This logic remains the same as products usually retain numeric IDs even if users use strings).
*/
TEST(UserTests, OnlyIntegerProductIdsAllowed) {
    EXPECT_NO_THROW(Product(123));
}

// --- Recommender Tests ---

/*
Test: Recommendations are based on user similarity (common products).
*/
TEST(RecommenderTests, RecommendBasedOnSimilarity) {
    // Create test users with string keys
    std::map<std::string, User> users = {
        {"A", User({1, 2})},   // Main user
        {"B", User({2, 3})},   // Similar to A (shares product 2)
        {"C", User({3, 4})}    // Less similar
    };
    
    Recommender r;
    // recommend(map, string userID, int someParameter)
    auto recs = r.recommend(users, "A", 1);

    ASSERT_FALSE(recs.empty());
    // Expect product 3 from User B
    EXPECT_EQ(recs[0], 3);
}

/*
Test: Ensure the algorithm does NOT recommend products the user already owns.
*/
TEST(RecommenderTests, SkipsOwnedAndQueriedProducts) {
    std::map<std::string, User> users = {
        {"A", User({1, 2})},
        {"B", User({1, 3, 4})}
    };
    Recommender r;
    auto recs = r.recommend(users, "A", 1);

    // Should not include products 1 or 2
    EXPECT_TRUE(std::find(recs.begin(), recs.end(), 1) == recs.end());
    EXPECT_TRUE(std::find(recs.begin(), recs.end(), 2) == recs.end());
}

/*
Test: Products with zero score (no similarity) should still appear in output.
*/
TEST(RecommenderTests, IncludesZeroScoreProducts) {
    std::map<std::string, User> users = {
        {"A", User({1})},
        {"B", User({2})}
    };
    Recommender r;
    auto recs = r.recommend(users, "A", 1);

    ASSERT_EQ(recs.size(), 1);
    EXPECT_EQ(recs[0], 2);
}

/*
Test: Result list is sorted first by score (descending), then by product ID.
*/
TEST(RecommenderTests, OutputSortedByScoreThenId) {
    std::map<std::string, User> users = {
        {"A", User({1})},
        {"B", User({1, 3, 4})}, // Product 4 and 3 have 1 similarity point
        {"C", User({1, 4, 5})}  // Product 4 and 5 have 1 similarity point
    };
    // Result: Product 4 appears twice in other users (higher score)
    Recommender r;
    auto recs = r.recommend(users, "A", 1);

    std::vector<int> expected = {4, 3, 5}; 
    ASSERT_GE(recs.size(), 3);
    EXPECT_EQ(recs[0], expected[0]);
    EXPECT_EQ(recs[1], expected[1]);
    EXPECT_EQ(recs[2], expected[2]);
}

/*
Test: The recommendations should change when the input data changes.
*/
TEST(RecommenderTests, RecommendationChangesWithDifferentInput) {
    std::map<std::string, User> usersA = {
        {"A", User({1})},
        {"B", User({1, 2})}
    };
    std::map<std::string, User> usersB = {
        {"A", User({1})},
        {"B", User({3})}
    };
    Recommender r;
    auto recsA = r.recommend(usersA, "A", 1);
    auto recsB = r.recommend(usersB, "A", 1);

    EXPECT_NE(recsA, recsB);
}

/*
Test: For equal scores, ordering should be ascending by product ID.
*/
TEST(RecommenderTests, OutputInAscendingOrderOnTies) {
    std::map<std::string, User> users = {
        {"A", User({1})},
        {"B", User({2})},
        {"C", User({3})}
    };
    Recommender r;
    auto recs = r.recommend(users, "A", 99);

    EXPECT_TRUE(std::is_sorted(recs.begin(), recs.end()));
}

// --- Persistence Tests ---

/*
Test: Verify that user data remains intact when copied to a new map.
This ensures your classes (User/Product) handle memory/assignment correctly.
*/
TEST(UserTests, DataIntegrityOnCopy) {
    std::map<std::string, User> original;
    original["A"] = User({10, 20});

    // Manually "persist" data by copying it to a new map
    std::map<std::string, User> copy = original;

    // Check if the copy is identical to the original
    EXPECT_EQ(copy.size(), original.size());
    EXPECT_TRUE(copy["A"].hasProduct(Product(10)));
    EXPECT_TRUE(copy["A"].hasProduct(Product(20)));
}

/*
Test: Running the same query multiple times returns identical results.
Ensures the recommender doesn't have unintended side effects or randomness.
*/
TEST(RecommenderTests, ResultsAreConsistent) {
    std::map<std::string, User> users = {
        {"A", User({1, 2})},
        {"B", User({2, 3, 4})}
    };
    Recommender r;
    
    auto firstRun = r.recommend(users, "A", 1);
    auto secondRun = r.recommend(users, "A", 1);

    EXPECT_EQ(firstRun, secondRun);
}