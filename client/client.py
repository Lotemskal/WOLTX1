import socket
import sys


def main():

    # Require server IP and port as command-line arguments
    if len(sys.argv) < 3:
        sys.exit(1)

    server_ip = sys.argv[1]

    try:
        server_port = int(sys.argv[2])

    except ValueError:
        sys.exit(1)

    client_socket = None

    try:

        # Create TCP socket
        client_socket = socket.socket(socket.AF_INET,
                                      socket.SOCK_STREAM)

        # Connect to server
        client_socket.connect((server_ip, server_port))

        # Keep same TCP connection alive
        while True:

            # Read command from user
            user_input = input()

            # Send command to server
            client_socket.sendall((user_input + "\n").encode())

            # Receive server response
            response = client_socket.recv(4096).decode()

            # Server disconnected
            if not response:
                break

            # Print response
            print(response)

    except ConnectionRefusedError:
        pass

    except Exception:
        pass

    finally:

        # Close socket
        if client_socket:
            client_socket.close()


if __name__ == "__main__":
    main()