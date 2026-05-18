import socket
import sys


def main():
    # Set default values for the server IP and port
    server_ip = "127.0.0.1"
    server_port = 5555

# If the user provides exactly 2 arguments in the terminal (IP and Port)
    if len(sys.argv) == 3:
        server_ip = sys.argv[1]

        try:
            server_port = int(sys.argv[2])
        except ValueError:
            # If the port is not a valid number, print instructions and exit
            print("Usage: python client.py <server_ip> <server_port>")
            sys.exit(1)

# If the user provides an incorrect number of arguments
    elif len(sys.argv) != 1:
        print("Usage: python client.py <server_ip> <server_port>")
        sys.exit(1)

    client_socket = None

    try:
        # Create a new TCP socket using IPv4
        client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

        # Try to connect to the server using the IP and port
        client_socket.connect((server_ip, server_port))
        print(f"Connected to {server_ip}:{server_port}")

        # Start an infinite loop to talk to the server
        while True:
            # Get input command from the user in the terminal
            user_input = input("> ")
            
            # Send the command to the server (add a newline and convert text to bytes)
            client_socket.sendall((user_input + "\n").encode())

            # Wait to receive a response from the server (up to 4096 bytes) and convert to text
            response = client_socket.recv(4096).decode()

            # If the response is empty, it means the server disconnected
            if not response:
                print("Server disconnected")
                break

            # Print the server's response and clean up extra spaces/newlines
            print(response.strip())

    # Handle error if the server is off or rejects the connection
    except ConnectionRefusedError as e:
        print(f"Connection error! The server is not responding on this port. Error: {e}")

    # Handle when the user presses Ctrl+C to close the program manually
    except KeyboardInterrupt:
        print("\nClient closed")

    # Handle any other unexpected errors during runtime
    except Exception as e:
        print(f"General error occurred in client: {e}")

    # This block ALWAYS runs at the end, whether the code succeeded or failed
    finally:
        if client_socket:
            client_socket.close()


if __name__ == "__main__":
    main()