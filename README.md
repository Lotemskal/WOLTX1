# EX-1: Product Recommendation System

## Project Overview

This project is a C++ command-line Product Recommendation System.

The system stores products watched by users and recommends relevant products based on users with similar viewing 
histories. When a user asks for recommendations for a specific product, the system finds other users with similar
 interests and suggests additional products that may be relevant.

The project was developed as part of Exercise 1 in the Advanced Systems Programming course.

---

## Team Members and Roles

- Amit Rothschild — Developer (322317637)
- Lotem Skaletzky — Testing (322517509)
- Pillar Ghandour — Project Manager / Scrum Master (326541513)

---
## Project Management and Submission Work

The project was managed using Jira and GitHub.

## Jira Work

As part of the assignment, the team used Jira for:

- Creating epics
- Creating user stories
- Creating development tasks
- Assigning tasks to team members
- Planning the sprint
- Tracking task status
- Adding a `Review Code status
- Documenting sprint status meetings
- Identifying blocked tasks
- Tracking final submission tasks

The main Jira statuses used were:

To Do → In Progress → Review Code → Done

## Docker

The project includes a Dockerfile so the project can be built and run in a clean Linux environment.

## Build Docker image

From the project root:

docker build -t ex1-product-recommendation

## Supported Commands

The CLI supports the following commands:
The program supports three commands:


add [userid] [productid1] [productid2] ...
recommend [userid] [productid]
help

Add:
    the add command adds one or more watched products for a specific user 
        - Format: add [userid] [productid1] [productid2] ...
        - Example: add 1 100 101 102
    the add command does not print output 

Recommend:
    the recommend command recieves a user ID and a product ID and returns   product recommendation
        - Format: recommend [userid] [productid]
        - Example: recommend 1 100
    the system prints recommended product IDs according to the recommendation algorithm 

Help:
    the help command prints the list supported commands 
        - Input: help
        - Output: 
                add [userid] [productid1] [productid2] ...
                recommend [userid] [productid]
                help

Invalid Commands:
    - Invalid commands are ignored silently 
    - The program does not print error messages for invalid commands and continues waiting for the next command 
    - Example: 
                foo
                add
                recommend 1
                hello world

Program Behavior:
    - The program is designed to keep running and wait for commands continuously 
    - To stop the ptogram manually during testing, press : Control + C


## Submission Details File

    The repository includes a `details.txt` file.

    This file contains:

    - Each team member's first name
    - Each team member's last name
    - Each team member's ID
    - Each team member's GitHub username
    - The GitHub repository link

    The file is included according to the required assignment submission format.


## Testing

The project includes both unit tests and CLI behavior tests.

### Unit Tests

The unit tests check the internal classes and recommendation logic, including:

- Creating users and adding products to a user history
- Creating products with integer product IDs
- Recommendation results based on user similarity
- Avoiding recommendations for products the user already watched
- Avoiding recommendation of the queried product itself
- Returning products ordered by score and then by product ID
- Returning at most 10 recommendations
- Recommendation output changing when the input data changes
- Handling empty or incomplete input safely
- Saving and loading data for persistence
- Keeping recommendation results stable after save/load

### CLI Tests

The CLI tests check the command-line behavior, including:

- Unknown commands are ignored silently
- Incomplete `add` commands do not crash the program
- Non-integer product IDs are rejected safely
- `add` followed by `recommend` produces recommendations when data allows it
- The program continues after invalid commands
- `help` prints the command list
- The program keeps running through multiple commands
- The CLI returns at most 10 recommendation results

### Manual Tests Performed

The project was also tested manually using CMake and Docker.

Local build test:

rm -rf build
mkdir build
cd build
cmake ..
cmake --build .
./EX1
