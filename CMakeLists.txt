cmake_minimum_required(VERSION 3.10)
project(EX1 CXX) # Specify CXX language for the project
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON) # Ensure C++17 is strictly enforced
# Configure include directories for your source files
include_directories(src) # Allows #include "User.h" etc. in src files
# --- Add Google Test ---
# --- Add Google Test ---
include(FetchContent)
FetchContent_Declare(
  googletest
  URL [github.com](https://github.com/google/googletest/archive/release-1.11.0.zip)
  URL_HASH SHA256=5f84857640bc96f42a98ee8be4a9190117a755bc145cd2e1a7428f1422617ac2
  # Recommended: Add this for robustness, addressing the warning
  DOWNLOAD_EXTRACT_TIMESTAMP TRUE
)
FetchContent_MakeAvailable(googletest)
Steps to Re-run:
Update CMakeLists.txt with the corrected URL_HASH and the DOWNLOAD_EXTRACT_TIMESTAMP line.
Clean build directory: It's often best practice to clear the build directory when fixing CMake configuration errors.
powershell


cd C:\Users\lotem\OneDrive\לוטם\בר אילן\תכנות מתקדם\פרוייקט\EX-1
rmdir /s /q build
mkdir build
cd build
Configure CMake:
powershell


cmake ..
This time it should download and configure googletest successfully.
Build:
powershell


cmake --build .
Run tests:
powershell


ctest
Apologies again for that oversight! This should get CMake successfully configuring and building. Let me know if you hit any more issues!




)
FetchContent_MakeAvailable(googletest)
# --- Define Your Core Application Library ---
# All your .cpp and .h files needed for the main program and tests
# This creates a static library of your application's logic.
add_library(app_core STATIC
    src/User.cpp
    src/Product.cpp
    src/Recommender.cpp
    src/DataPersistence.cpp
)
# --- Define Your Main Application Executable ---
# This is the actual program you would run normally.
add_executable(amit_program src/main.cpp) # Renamed from EX1 to prevent name collision/confusion
target_link_libraries(amit_program app_core) # Link to your core application library
# --- Enable CTest for running tests ---
enable_testing()
# --- Define Your Test Executables ---
# Test executable for core logic tests (using gtest_core_logic.cpp)
add_executable(run_core_tests tests/gtest_core_logic.cpp)
target_link_libraries(run_core_tests
    app_core            # Link to your application's core logic
    GTest::gtest_main   # Provides the main() function for GTest tests
    GTest::gtest
)
# Test executable for CLI tests (using gtest_cli.cpp)
add_executable(run_cli_tests tests/gtest_cli.cpp)
target_link_libraries(run_cli_tests
    app_core            # Link to your application's core logic
    amit_program        # Link against the full program executable for `runProgram` to call `main()`
    GTest::gtest_main
    GTest::gtest
)
# --- Add your test definitions to CTest ---
# IMPORTANT: these COMMAND names must match the executable names created above,
# including the .exe extension for Windows.
add_test(NAME CoreLogicTests COMMAND run_core_tests.exe)
add_test(NAME CLITests COMMAND run_cli_tests.exe)
# Remove the old `run_tests` and `MyTests` as they are now replaced by `run_core_tests`, `run_cli_tests`
# and `CoreLogicTests`, `CLITests`.