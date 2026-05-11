#include <iostream>
#include <string>

using namespace std;

int main(int argc, char* argv[]) {

    // Check if port argument exists
    if (argc != 2) {
        return 0;
    }

    // Convert port argument to integer
    int port = stoi(argv[1]);

    // Print port for testing
    cout << "Server running on port: " << port << endl;

    return 0;
}