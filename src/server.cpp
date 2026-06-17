#include <iostream>
#include <string>
#include <cstring>
#include <cstdlib>

#ifdef _WIN32
    #include <winsock2.h>
    #include <ws2tcpip.h>
    #pragma comment(lib, "ws2_32.lib")
    using SocketType = SOCKET;
#else
    #include <unistd.h>
    #include <arpa/inet.h>
    #include <sys/socket.h>
    #include <netinet/in.h>
    using SocketType = int;
    const int INVALID_SOCKET = -1;
    const int SOCKET_ERROR = -1;
#endif

#include "CommandHandler.h"

using namespace std;

static void closeSocket(SocketType socketFd)
{
#ifdef _WIN32
    closesocket(socketFd);
#else
    close(socketFd);
#endif
}

int main(int argc, char *argv[])
{
    // The server must receive the port from the command line.
    // Example: ./server 5555
    if (argc != 2)
    {
        cerr << "Usage: ./server <port>" << endl;
        return 1;
    }

    int port;

    try
    {
        port = stoi(argv[1]);
    }
    catch (...)
    {
        cerr << "Invalid port" << endl;
        return 1;
    }

    cout << "Starting server on port " << port << endl;

#ifdef _WIN32
    WSADATA wsaData;

    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0)
    {
        cerr << "WSAStartup failed" << endl;
        return 1;
    }
#endif

    // Create TCP socket.
    SocketType serverSocket = ::socket(AF_INET, SOCK_STREAM, 0);

    if (serverSocket == INVALID_SOCKET)
    {
        cerr << "Error creating socket" << endl;
        return 1;
    }

    // Allow reusing the same port quickly after restarting the server.
    int opt = 1;
    if (setsockopt(serverSocket, SOL_SOCKET, SO_REUSEADDR, (const char *)&opt, sizeof(opt)) == -1)
    {
        cerr << "Error setting socket options" << endl;
        closeSocket(serverSocket);
        return 1;
    }

    // Configure server address.
    sockaddr_in serverAddress;
    memset(&serverAddress, 0, sizeof(serverAddress));

    serverAddress.sin_family = AF_INET;
    serverAddress.sin_addr.s_addr = INADDR_ANY;
    serverAddress.sin_port = htons(port);

    // Bind socket to port.
    if (::bind(serverSocket, (struct sockaddr *)&serverAddress, sizeof(serverAddress)) == -1)
    {
        cerr << "Error binding socket" << endl;
        closeSocket(serverSocket);
        return 1;
    }

    cout << "Server bound to port " << port << endl;

    // Start listening for one client.
    if (::listen(serverSocket, 5) == -1)
    {
        cerr << "Error listening" << endl;
        closeSocket(serverSocket);
        return 1;
    }

    cout << "Server is listening..." << endl;

    CommandHandler handler;

    while (true)
    {
        sockaddr_in clientAddress;
        socklen_t clientSize = sizeof(clientAddress);

        SocketType clientSocket = ::accept(serverSocket, (struct sockaddr *)&clientAddress, &clientSize);

        if (clientSocket == INVALID_SOCKET)
        {
            cerr << "Error accepting client" << endl;
            continue;
        }

        cout << "Client connected" << endl;

        char buffer[1024];

        // Keep receiving commands from the same client connection.
        while (true)
        {
            memset(buffer, 0, sizeof(buffer));

            int bytesReceived = ::recv(clientSocket, buffer, sizeof(buffer) - 1, 0);

            if (bytesReceived <= 0)
            {
                cout << "Client disconnected" << endl;
                break;
            }

            string command(buffer, bytesReceived);

            // Remove trailing newline and carriage return characters.
            while (!command.empty() &&
                   (command.back() == '\n' || command.back() == '\r'))
            {
                command.pop_back();
            }

            cout << "Received from client: " << command << endl;

            string response = handler.handleCommand(command);

            // Make sure every server response ends with a newline.
            if (response.empty() || response.back() != '\n')
            {
                response += "\n";
            }

            int bytesSent = send(clientSocket, response.c_str(), response.size(), 0);

            if (bytesSent == SOCKET_ERROR)
            {
                cerr << "Error sending response" << endl;
                break;
            }
        }

        closeSocket(clientSocket);
    }

    closeSocket(serverSocket);

    cout << "Server closed" << endl;

#ifdef _WIN32
    WSACleanup();
#endif

    return 0;
}
