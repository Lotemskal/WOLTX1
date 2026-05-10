cmake_minimum_required(VERSION 3.10)
project(EX1 CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include_directories(src)

# --- Add Google Test ---
include(FetchContent)
FetchContent_Declare(
  googletest
  GIT_REPOSITORY https://github.com/google/googletest.git
  GIT_TAG main
)
set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(googletest)

# --- Define Your Core Application Library ---
# שימי לב: מחקתי את DataPersistence כי הוא לא מופיע בתיקייה שלך
add_library(app_core STATIC
    src/User.cpp
    src/Product.cpp
    src/Recommender.cpp
)

# --- Define Your Main Application Executable ---
add_executable(amit_program src/main.cpp)
target_link_libraries(amit_program app_core)

enable_testing()

# --- Define Your Test Executables ---

# 1. טסטים של הלוגיקה (שיניתי ל-unit_test.cpp לפי התמונה)
add_executable(run_unit_tests tests/unit_test.cpp)
target_link_libraries(run_unit_tests app_core GTest::gtest_main GTest::gtest)

# --- Update this line in your CMakeLists.txt ---
add_executable(run_cli_tests tests/cli_tests.cpp src/main.cpp) 
target_link_libraries(run_cli_tests app_core GTest::gtest_main GTest::gtest)

# --- Add your test definitions to CTest ---
add_test(NAME UnitTests COMMAND run_unit_tests)
add_test(NAME CLITests COMMAND run_cli_tests)