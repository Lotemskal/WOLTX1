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


# WOLT Recommendation System - Exercise 2

## Overview

This project implements a TCP client-server recommendation system.

The server is written in C++ and contains all the business logic, including user management, command processing, product history updates, deletion, and recommendation calculation.

The client is written in Python 3. The client is intentionally simple: it connects to the server, reads commands from the user, sends the commands to the server through the same TCP connection, receives the server response, and prints it.

The main goal of Exercise 2 was to convert the recommendation system from a console-based program into a TCP client-server system while keeping the business logic inside the server.

---

## Project Structure

```txt
WOLT/
├── client/
│   └── client.py
├── data/
├── src/
│   ├── CommandHandler.cpp
│   ├── CommandHandler.h
│   ├── Product.cpp
│   ├── Product.h
│   ├── Recommender.cpp
│   ├── Recommender.h
│   ├── User.cpp
│   ├── User.h
│   ├── main.cpp
│   └── server.cpp
├── tests/
│   ├── UNIT_TESTS.cpp
│   ├── processor_test.cpp
│   └── CLI_TESTS
├── CMakeLists.txt
├── Dockerfile
├── README.md
├── details.txt
└── integration_test.py
```

---

## Technologies Used

- C++17
- Python 3
- TCP sockets
- CMake
- Docker
- Git and GitHub
- Jira for project management

---

## Supported Commands

The server supports the following commands:

```txt
POST [userid] [productid1] [productid2] ...
PATCH [userid] [productid1] [productid2] ...
DELETE [userid] [productid1] [productid2] ...
GET [userid] [productid]
help
```

---

## POST Command

The `POST` command creates a new user with one or more products.

### Format

```txt
POST [userid] [productid1] [productid2] ...
```

### Example

```txt
POST 1 10 20 30
```

### Response

```txt
201 Created
```

If the user already exists, the server returns:

```txt
404 Not Found
```

If the command is malformed, the server returns:

```txt
400 Bad Request
```

---

## PATCH Command

The `PATCH` command adds products to an existing user.

### Format

```txt
PATCH [userid] [productid1] [productid2] ...
```

### Example

```txt
PATCH 1 40 50
```

### Response

```txt
204 No Content
```

If the user does not exist, the server returns:

```txt
404 Not Found
```

If the command is malformed, the server returns:

```txt
400 Bad Request
```

---

## DELETE Command

The `DELETE` command removes one or more products from an existing user.

### Format

```txt
DELETE [userid] [productid1] [productid2] ...
```

### Example

```txt
DELETE 1 20
```

### Response

```txt
204 No Content
```

If the user does not exist, or if the product does not exist for that user, the server returns:

```txt
404 Not Found
```

If the command is malformed, the server returns:

```txt
400 Bad Request
```

---

## GET Command

The `GET` command returns recommendations for a user based on a product.

### Format

```txt
GET [userid] [productid]
```

### Example

```txt
GET 1 20
```

### Response Format

```txt
200 Ok

[recommended products]
```

### Example Response

```txt
200 Ok

40 50
```

If the user does not exist, the server returns:

```txt
404 Not Found
```

If the command is malformed, the server returns:

```txt
400 Bad Request
```

---

## help Command

The `help` command displays the supported command formats.

### Format

```txt
help
```

### Response

```txt
DELETE, arguments: [userid] [productid1] [productid2] ...
GET, arguments: [userid] [productid]
PATCH, arguments: [userid] [productid1] [productid2] ...
POST, arguments: [userid] [productid1] [productid2] ...
help
```

The commands are displayed alphabetically, except for `help`, which appears last.

---

## Error Handling

The server returns strict status responses.

### 400 Bad Request

Returned when the command is invalid, unknown, or has an incorrect syntax.

Examples:

```txt
BAD_COMMAND
POST
GET
PATCH
DELETE
```

Response:

```txt
400 Bad Request
```

### 404 Not Found

Returned when the command syntax is valid, but the requested operation does not match the existing data.

Examples:

```txt
PATCH 999 10 20
DELETE 999 10
GET 999 20
POST 1 10
POST 1 30
```

If user `1` already exists, the second `POST` returns:

```txt
404 Not Found
```

---

## How to Build Locally

From the project root directory:

```bash
mkdir build
cd build
cmake ..
cmake --build .
```

This creates the server executable inside the `build` directory.

---

## How to Run the Server Locally

From the `build` directory:

```bash
./server 5555
```

Expected output:

```txt
Starting server on port 5555
Server bound to port 5555
Server is listening...
```

---

## How to Run the Client Locally

Open another terminal from the project root directory and run:

```bash
python3 client/client.py 127.0.0.1 5555
```

Expected output:

```txt
Connected to 127.0.0.1:5555
>
```

The client now waits for user commands.

---

## Example Local Run

Client input:

```txt
help
POST 1 10 20 30
POST 2 20 40 50
GET 1 20
PATCH 1 60
DELETE 1 10
BAD_COMMAND
```

Expected output:

```txt
DELETE, arguments: [userid] [productid1] [productid2] ...
GET, arguments: [userid] [productid]
PATCH, arguments: [userid] [productid1] [productid2] ...
POST, arguments: [userid] [productid1] [productid2] ...
help

201 Created
201 Created
200 Ok

40 50
204 No Content
204 No Content
400 Bad Request
```

---

## Docker

This project includes a Dockerfile for building and running the C++ server inside an Ubuntu-based container.

---

## How to Build the Docker Image

From the project root directory:

```bash
docker build -t wolt-ex2 .
```

---

## How to Run the Server with Docker

```bash
docker run --rm -p 5555:5555 wolt-ex2
```

Expected output:

```txt
Starting server on port 5555
Server bound to port 5555
Server is listening...
```

---

## How to Connect the Client to the Docker Server

Open another terminal from the project root directory and run:

```bash
python3 client/client.py 127.0.0.1 5555
```

Then enter commands normally, for example:

```txt
POST 1 10 20 30
POST 2 20 40 50
GET 1 20
```

---

## Docker Notes

The Docker container runs the C++ server on port `5555`.

The Python client runs outside the container and connects to:

```txt
127.0.0.1:5555
```

The Docker command maps the container port to the host machine:

```bash
-p 5555:5555
```

---

## Testing

The server and client were tested manually using the Python TCP client.

The following behaviors were verified:

- The server starts successfully.
- The client connects to the server.
- Multiple commands are sent through the same TCP connection.
- `help` returns all supported commands.
- `POST` creates new users.
- `PATCH` updates existing users.
- `DELETE` removes products from existing users.
- `GET` returns recommendations.
- Invalid commands return `400 Bad Request`.
- Logical errors return `404 Not Found`.
- Docker build succeeds.
- Docker server runs successfully.
- The Python client connects to the Docker server successfully.

---

## Integration Test

The integration test file is:

```txt
integration_test.py
```

To run it after building the project locally:

```bash
python3 integration_test.py
```

The integration test starts the server, connects with a TCP client, sends commands, and verifies the server responses.

---

## Design Explanation

The server is responsible for all business logic.

The client is intentionally simple and does not validate commands. It only:

1. Connects to the server.
2. Reads user input.
3. Sends the command to the server.
4. Receives the server response.
5. Prints the response.

This design keeps the client independent from the internal logic of the recommendation system.

The server code is divided into several responsibilities:

- `server.cpp` handles TCP communication.
- `CommandHandler` parses and handles commands.
- `User` stores user data and product history.
- `Product` represents product IDs.
- `Recommender` calculates recommendations.

This separation makes the code easier to understand, test, and extend.

---

## Exercise 2 Design Changes and Modularity Discussion

### 1. POST Command Changes

In Exercise 2, the `POST` command format changed completely. The old code was built specifically for the console-based `add` behavior from Exercise 1, so when the command format changed, the code required changes.

This showed that the previous design was not modular enough. I fixed this by separating the parsing logic from the command logic. Now the parser splits the input into parts such as command name, user ID, and product IDs, while the command handler decides what operation should be performed.

This makes the code more modular because changes to the input format no longer require rewriting the entire recommendation logic.

---

### 2. PATCH Command Added

`PATCH` is a new command in Exercise 2. The old design did not support adding new commands easily because the logic for all commands was concentrated in one place.

Adding `PATCH` required changing the command-handling code, which showed that the design was not open enough for extension.

I improved this by giving each command its own handling path. This makes the command flow clearer and makes it easier to add future commands without changing unrelated recommendation logic.

---

### 3. DELETE Command Added

`DELETE` did not exist in Exercise 1, and the older code had no simple way to add it.

To support `DELETE`, the user product history needed to support removing products, not only adding products. I improved this by adding reusable user operations such as adding products and removing products.

This makes the internal user logic more reusable because new commands can use the same methods without duplicating code or rewriting large parts of the system.

---

### 4. GET Command New Output Format

In Exercise 2, the `GET` command replaces the old `recommend` command and requires a strict output format:

```txt
200 Ok

[recommendation output]
```

In the old code, printing and business logic were more tightly connected. This meant that changing the output format could affect the recommendation logic.

I fixed this by separating recommendation calculation from output formatting. The `Recommender` class calculates the recommended product IDs, while the command handler formats the final server response.

This makes the system easier to maintain because output format changes do not require changing the recommendation algorithm.

---

### 5. HELP Command Must Be Alphabetical

In Exercise 1, the help text was hard-coded for the old command names.

Exercise 2 requires the commands to appear in alphabetical order, with `help` always last. The new help output is:

```txt
DELETE, arguments: [userid] [productid1] [productid2] ...
GET, arguments: [userid] [productid]
PATCH, arguments: [userid] [productid1] [productid2] ...
POST, arguments: [userid] [productid1] [productid2] ...
help
```

I updated the help output to match the new command names and required order. This makes the help command consistent with the Exercise 2 protocol and easier to update when commands change.

---

### 6. Error Handling: 400 vs 404

Exercise 2 requires two different error types:

```txt
400 Bad Request
```

for invalid syntax or unknown commands, and:

```txt
404 Not Found
```

for logical errors where the command format is valid but the requested data does not exist or the operation is not allowed.

In the old code, syntax checking and logic checking were mixed together, which made it harder to return the correct error code.

I improved this by separating the responsibilities:

- Syntax errors are detected during command parsing and validation.
- Logical errors are handled inside each command operation.

This makes the error handling clearer and ensures that the correct response code is returned.

---

## SOLID and Extensibility

The project was improved to better follow separation of concerns.

The networking logic is separated from the recommendation logic. This means that changing the input/output source from console to TCP sockets did not require rewriting the recommendation algorithm.

The command handling layer is responsible for translating textual commands into business operations.

The recommendation logic is located in the `Recommender` class and does not depend on sockets, the Python client, or Docker.

This design improves loose coupling because each part of the system has a clear responsibility.

---

## Future Extension: Multiple Clients

In this exercise, the server is required to support only one client at a time.

If future exercises require supporting multiple clients at the same time, the networking layer in `server.cpp` can be extended using threads or another concurrency mechanism.

The business logic classes, such as `User`, `Product`, `CommandHandler`, and `Recommender`, should remain mostly unchanged. Only the server connection-handling layer should need significant changes.

This keeps the code more open for extension and reduces the risk of changing working business logic.

---

## Scrum and Project Management

The project was managed using Jira.

The team used:

- Epics
- User stories
- Tasks
- Sprint planning
- Sprint status meetings
- Task assignments
- Status updates
- Review Code status
- Feature branches
- Pull requests

As Scrum Master, the sprint board was updated throughout the development process, and tasks were moved according to their real progress.

---

## Submission Notes

The file `details.txt` contains the required submission details in the format requested by the exercise instructions.

The repository should remain private.

The final submission includes:

- C++ TCP server
- Python TCP client
- Dockerfile
- CMake build configuration
- README instructions
- details.txt
- Tests and integration test file
