cmake_minimum_required(VERSION 3.10)

project(EX1_ProductRecommendationSystem)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(EX1
    src/main.cpp
    src/Product.cpp
    src/User.cpp
    src/Recommender.cpp
)