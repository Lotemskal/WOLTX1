#include <iostream>
#include <string>
#include <cstring>

// Windows networking headers
#include <winsock2.h>
#include <ws2tcpip.h>

#include "CommandHandler.h"

// Tell the compiler to link the Windows socket library
#pragma comment(lib, "ws2_32.lib")

using namespace std;

int main(int argc, char* argv[]) {

    // Verify that the user passed the port argument via command line
    if (argc != 2) {
        cerr << "Usage: server.exe <port>" << endl;
        return 1;
    }

    // Initialize the Winsock library for Windows network communication
    WSADATA wsaData;
    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0) {
        cerr << "WSAStartup failed: " << WSAGetLastError() << endl;
        return 1;
    }

    // Convert the port string from argv[1] into an integer
    int port;
    try {
        port = stoi(argv[1]);
    }
    catch (...) {
        cerr << "Invalid port" << endl;
        WSACleanup(); // Always clean up network resources on exit
        return 1;
    }

    cout << "Starting server on port " << port << endl;

    // Create the master TCP socket using IPv4
    SOCKET serverSocket = socket(AF_INET, SOCK_STREAM, 0);
    if (serverSocket == INVALID_SOCKET) {
        cerr << "Error creating socket: " << WSAGetLastError() << endl;
        WSACleanup();
        return 1;
    }

    // Define the network address rules for the server
    sockaddr_in serverAddress;
    memset(&serverAddress, 0, sizeof(serverAddress)); // Zero out the structure memory
    serverAddress.sin_family = AF_INET;               // Use IPv4 address family
    serverAddress.sin_addr.s_addr = INADDR_ANY;       // Accept connections on any local IP address
    serverAddress.sin_port = htons(port);             // Convert port integer to network byte order

    // Bind the socket to the defined address and port
    if (bind(serverSocket, (struct sockaddr*)&serverAddress, sizeof(serverAddress)) == SOCKET_ERROR) {
        cerr << "Error binding socket: " << WSAGetLastError() << endl;
        closesocket(serverSocket);
        WSACleanup();
        return 1;
    }

    cout << "Server bound to port " << port << endl;

    // Configure the socket to listen for incoming client connections (backlog queue size of 5)
    if (listen(serverSocket, 5) == SOCKET_ERROR) {
        cerr << "Error listening: " << WSAGetLastError() << endl;
        closesocket(serverSocket);
        WSACleanup();
        return 1;
    }

    cout << "Server is listening..." << endl;

    // Variables to store the connected client's network information
    sockaddr_in clientAddress;
    int clientSize = sizeof(clientAddress);

    // Block the program execution here and wait until a client connects
    SOCKET clientSocket = accept(serverSocket, (struct sockaddr*)&clientAddress, &clientSize);
    if (clientSocket == INVALID_SOCKET) {
        cerr << "Error accepting client: " << WSAGetLastError() << endl;
        closesocket(serverSocket);
        WSACleanup();
        return 1;
    }

    cout << "Client connected" << endl;

    // Instantiate the custom command business-logic processor
    CommandHandler handler;

    // Allocate memory buffer array to temporarily hold raw incoming packets
    char buffer[1024];

    // Enter a continuous communication loop to handle data stream over this connection
    while (true) {
        memset(buffer, 0, sizeof(buffer)); // Reset the buffer memory to zeros before reading

        // Read raw data coming in from the active client socket
        int bytesReceived = recv(clientSocket, buffer, sizeof(buffer) - 1, 0);

        // If bytes received is 0 or less, client closed connection or an error happened
        if (bytesReceived <= 0) {
            cout << "Client disconnected" << endl;
            break; // Break the infinite loop to close down
        }

        // Convert the received byte stream into a readable string object
        string command(buffer, bytesReceived);

        // Strip trailing newline (\n) or carriage return (\r) symbols sent by the client network interface
        while (!command.empty() && 
               (command.back() == '\n' || command.back() == '\r')) {
            command.pop_back();
        }

        cout << "Received from client: " << command << endl;

        // Process the stripped string message using the logic router engine
        string response = handler.handleCommand(command);

        cout << "Response sent to client:" << endl;
        cout << response;
        if (response.empty() || response.back() != '\n') {
            cout << endl;
        }

        // Send the string processing output response directly back to the client
        int bytesSent = send(clientSocket, response.c_str(), (int)response.size(), 0);
        if (bytesSent == SOCKET_ERROR) {
            cerr << "Error sending response: " << WSAGetLastError() << endl;
            break;
        }
    }

    // Explicitly disconnect sockets and release system handles gracefully
    closesocket(clientSocket);
    closesocket(serverSocket);

    // Deregister the application context from the Windows network subsystem
    WSACleanup();

    cout << "Server closed" << endl;

    return 0;
}