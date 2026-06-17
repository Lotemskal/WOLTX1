cmake_minimum_required(VERSION 3.10)

project(WOLT)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Make GoogleTest use the same runtime library (/MD,/MDd)
set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)

# Include project headers
include_directories(src)

# ---------------------------
# Main executable
# ---------------------------
add_executable(EX1
    src/main.cpp
    src/Product.cpp
    src/User.cpp
    src/Recommender.cpp
)

# ---------------------------
# Server executable
# ---------------------------
add_executable(server
    src/server.cpp
    src/CommandHandler.cpp
    src/Product.cpp
    src/User.cpp
    src/Recommender.cpp
)

if (WIN32)
    target_link_libraries(server ws2_32)
endif()
# ---------------------------
# GoogleTest
# ---------------------------
# add_subdirectory(tests/googletest)
# enable_testing()
# ---------------------------
# Add runTests EXE
# ---------------------------
# add_executable(runTests
#    tests/UNIT_TESTS.cpp
#    src/CommandProcessor.cpp
#    src/CommandHandler.cpp
#    src/Product.cpp
#    src/User.cpp
#    src/Recommender.cpp
#)
#target_include_directories(runTests PRIVATE
#    ${CMAKE_CURRENT_SOURCE_DIR}/tests/googletest/googletest/include
#)
#target_link_libraries(runTests PRIVATE
#    gtest
#    gtest_main
#)
# ---------------------------
# Register test without discovery
# ---------------------------
#add_test(NAME runTests COMMAND runTests)
