import socket
import sys
def main():
    # Make sure we have IP and port as command-line arguments
    if len(sys.argv) < 3:
        sys.exit(1)
    server_ip = sys.argv[1]
    try:
        server_port = int(sys.argv[2])
    except ValueError:
        sys.exit(1)
    client_socket = None
    try:
        # Create TCP socket (IPv4, stream-based)
        client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        # Establish the TCP connection to the server
        client_socket.connect((server_ip, server_port))
        # Main loop: read commands and send them to the server
        while True:
            # Read a line from the user (blocking)
            user_input = input()
            # Send the command with newline, as required by the protocol
            client_socket.sendall((user_input + "\n").encode())
            # Receive server response.
            # TCP is a stream, so keep reading until we get at least one newline.
            buffer = ""
            while "\n" not in buffer:
                data = client_socket.recv(4096).decode()
                if not data:
                    # Server closed the connection unexpectedly
                    return
                buffer += data
            # Print the response exactly as received (no extra characters)
            print(buffer, end="")
    except ConnectionRefusedError:
        # Server is unreachable or not listening
        pass
    except Exception:
        # Any unexpected error (ignored because client must not output extra text)
        pass
    finally:
        # Clean close (only if socket exists)
        if client_socket:
            client_socket.close()
if __name__ == "__main__":
    main()