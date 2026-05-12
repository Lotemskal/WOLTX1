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
        # Create TCP socket (IPv4, stream-based)
        client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        # Establish the TCP connection to the server
        client_socket.connect((server_ip, server_port))
        # Persistent connection loop
        while True:
            # Read a command from the user
            user_input = input()
            # Send the command with newline (protocol requirement)
            client_socket.sendall((user_input + "\n").encode())
            # Receive server response
            buffer = ""
            while "\n" not in buffer:
                data = client_socket.recv(4096).decode()
                if not data:
                    return
                buffer += data
            # Print server response exactly as received
            print(buffer, end="")
    except ConnectionRefusedError:
        pass
    except Exception:
        pass
    finally:
        if client_socket:
            client_socket.close()
if __name__ == "__main__":
    main()