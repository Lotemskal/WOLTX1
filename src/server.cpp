#include <iostream>
#include <string>

#include <winsock2.h>
#include <ws2tcpip.h>

#include "CommandHandler.h"

#pragma comment(lib, "ws2_32.lib")

using namespace std;

int main(int argc, char* argv[]) {

    // Check if port argument exists
    if (argc != 2) {
        return 1;
    }

    // Initialize Winsock
    WSADATA wsaData;

    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0) {

        cerr << "WSAStartup failed" << endl;

        return 1;
    }

    // Convert port argument to integer
    int port = stoi(argv[1]);

    // Create TCP socket
    int serverSocket = socket(AF_INET,
                              SOCK_STREAM,
                              0);

    if (serverSocket < 0) {

        perror("error creating socket");

        WSACleanup();

        return 1;
    }

    // Define server address
    sockaddr_in serverAddress;

    memset(&serverAddress,
           0,
           sizeof(serverAddress));

    serverAddress.sin_family = AF_INET;
    serverAddress.sin_addr.s_addr = INADDR_ANY;
    serverAddress.sin_port = htons(port);

    // Bind socket to port
    if (bind(serverSocket,
             (struct sockaddr*)&serverAddress,
             sizeof(serverAddress)) < 0) {

        perror("error binding socket");

        closesocket(serverSocket);

        WSACleanup();

        return 1;
    }

    // Start listening for clients
    if (listen(serverSocket, 5) < 0) {

        perror("error listening");

        closesocket(serverSocket);

        WSACleanup();

        return 1;
    }

    cout << "Server listening on port "
         << port
         << endl;

    // Accept one client
    sockaddr_in clientAddress;

    int clientSize = sizeof(clientAddress);

    int clientSocket = accept(serverSocket,
                              (struct sockaddr*)&clientAddress,
                              &clientSize);

    if (clientSocket < 0) {

        perror("error accepting client");

        closesocket(serverSocket);

        WSACleanup();

        return 1;
    }

    cout << "Client connected!" << endl;

    // Create command handler
    CommandHandler handler;

    // Buffer for receiving messages
    char buffer[1024];

    // Keep same TCP connection alive
    while (true) {

        memset(buffer,
               0,
               sizeof(buffer));

        // Receive message from client
        int bytesReceived = recv(clientSocket,
                                 buffer,
                                 sizeof(buffer),
                                 0);

        // Client disconnected
        if (bytesReceived <= 0) {
            break;
        }

        // Convert buffer to string
        string command(buffer);

        cout << "Received: " << command << endl;

        // Process command
        string response = handler.handleCommand(command);

        cout << "Response:\n"
             << response
             << endl;

        // Send response back to client
        send(clientSocket,
             response.c_str(),
             (int)response.size(),
             0);
    }

    // Close sockets
    closesocket(clientSocket);

    closesocket(serverSocket);

    WSACleanup();

    return 0;
}