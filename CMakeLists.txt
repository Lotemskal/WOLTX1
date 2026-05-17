cmake_minimum_required(VERSION 3.10)

project(WOLT)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# EX1 executable
add_executable(EX1
    src/main.cpp
    src/Product.cpp
    src/User.cpp
    src/Recommender.cpp
)

# TCP server executable
add_executable(server
    src/server.cpp
    src/CommandHandler.cpp
    src/Product.cpp
    src/User.cpp
    src/Recommender.cpp
)
target_link_libraries(server ws2_32)