import socket
import subprocess
import time
import unittest
from pathlib import Path

# --- CONFIGURATION CONSTANTS ---
# Locate the directory where this test file lives
ROOT_DIR = Path(__file__).resolve().parent
# Path to the compiled C++ backend executable
SERVER_PATH = ROOT_DIR / "build" / "Debug" / "server.exe"
HOST = "127.0.0.1" # Localhost ( own computer)
PORT = 5557 # Network port the server listens on


class ClientServerIntegrationTests(unittest.TestCase):

    def setUp(self):
        # Step 1: Ensure the server.exe file actually exists before running tests
        self.assertTrue(
            SERVER_PATH.exists(),
            f"Server executable was not found at {SERVER_PATH}. Run: cmake --build build",
        )

        # Step 2: Start the server program in the background (silence its console outputs)
        self.server_process = subprocess.Popen(
            [str(SERVER_PATH), str(PORT)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            text=True,
        )

        # Step 3: Set up a TCP network socket for the test client
        self.client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.client_socket.settimeout(3)
        self._connect_to_server()

    def tearDown(self):
        try:
            self.client_socket.close() # Safely close the network connection
    
        finally:
            self.server_process.terminate() # Tell the background server to stop
            try:
                self.server_process.wait(timeout=3) # Wait up to 3 seconds for it to close
            except subprocess.TimeoutExpired:
                self.server_process.kill() # Force-kill it if it gets stuck
                self.server_process.wait(timeout=3)

    def _connect_to_server(self):
        """
        Helper method that attempts to connect the client to the server.
        It retries up to 30 times because the server takes a moment to boot up.
        """
        last_error = None

        for _ in range(30):
            # If the server crashed immediately, stop trying and fail the test
            if self.server_process.poll() is not None:
                self.fail("Server exited before the client could connect.")

            try:
                self.client_socket.connect((HOST, PORT))
                return # Success! Exit the loop
            except OSError as error:
                last_error = error
                time.sleep(0.1) # Wait 100ms before trying again

        self.fail(f"Client could not connect to server: {last_error}")

    def send_command(self, command):
        """
        Helper method to communicate with the server.
        Sends a string command and returns the server's reply string.
        """
        print(f"\nINPUT  -> {command}")
        # Send the command text over the network with a newline character (\n)
        self.client_socket.sendall((command + "\n").encode("utf-8"))

        # Wait to receive up to 4096 bytes of text data response back from the server
        response = self.client_socket.recv(4096).decode("utf-8").strip()

        print(f"OUTPUT -> {response}")

        return response
    
    # ==========================================
    #             TEST CASES
    # ==========================================

    def test_server_starts_and_client_connects(self):
        """ Verifies that sending 'help' returns the usage manual of available methods. """
        print("\nTEST: server starts and client connects")

        response = self.send_command("help")

        # Make sure the response lists all the major API commands
        self.assertIn("POST, arguments:", response)
        self.assertIn("GET, arguments:", response)
        self.assertIn("PATCH, arguments:", response)
        self.assertIn("DELETE, arguments:", response)

    def test_multiple_commands_work_on_same_connection(self):
        """ Verifies that the server stays open for multiple consecutive commands. """
        print("\nTEST: multiple commands work on the same connection")

        first_response = self.send_command("POST 1 10 20 30") # Add data
        second_response = self.send_command("POST 2 20 40 50") # Add more data
        recommendation_response = self.send_command("GET 1 20") # Ask for data

        # Check that the server responded with the correct status codes
        self.assertEqual(first_response, "201 Created")
        self.assertEqual(second_response, "201 Created")
        self.assertEqual(recommendation_response, "200 OK\n40 50")

    def test_invalid_command_returns_bad_request(self):
        """ Verifies that the server safely rejects gibberish text commands. """
        print("\nTEST: invalid command returns bad request")

        response = self.send_command("BAD_COMMAND")

        self.assertEqual(response, "400 Bad Request")
    

    def test_patch_existing_user(self):
        """ Verifies that updating an existing user with PATCH works. """
        print("\nTEST: patch adds products to existing user")

        create_response = self.send_command("POST 1 10 20")
        patch_response = self.send_command("PATCH 1 30 40")

        self.assertEqual(create_response, "201 Created")
        self.assertEqual(patch_response, "204 No Content")

    def test_patch_missing_user_returns_not_found(self):
        """ Verifies that trying to PATCH a non-existent user returns 404. """
        print("\nTEST: patch missing user returns not found")

        response = self.send_command("PATCH 999 10 20")

        self.assertEqual(response, "404 Not Found")

    def test_duplicate_post_returns_not_found(self):
        """ Verifies you cannot POST a user ID that already exists. """
        print("\nTEST: duplicate POST returns not found")

        first_response = self.send_command("POST 1 10 20")
        second_response = self.send_command("POST 1 30 40")

        self.assertEqual(first_response, "201 Created")
        self.assertEqual(second_response, "404 Not Found")

    def test_delete_existing_product(self):
        """ Verifies that deleting data from a user works correctly. """
        print("\nTEST: delete existing product")

        create_response = self.send_command("POST 1 10 20 30")
        delete_response = self.send_command("DELETE 1 20")

        self.assertEqual(create_response, "201 Created")
        self.assertEqual(delete_response, "204 No Content")

    def test_delete_missing_user_returns_not_found(self):
        """ Verifies that trying to DELETE from a non-existent user returns 404. """
        print("\nTEST: delete missing user returns not found")

        response = self.send_command("DELETE 999 10")

        self.assertEqual(response, "404 Not Found")

    def test_get_missing_user_returns_not_found(self):
        """ Verifies that trying to GET a non-existent user returns 404. """
        print("\nTEST: GET missing user returns not found")

        response = self.send_command("GET 999 20")

        self.assertEqual(response, "404 Not Found")

    def test_malformed_commands_return_bad_request(self):
        """ Verifies that sending verbs completely without arguments returns 400. """
        print("\nTEST: malformed commands return bad request")

        post_response = self.send_command("POST")
        patch_response = self.send_command("PATCH")
        delete_response = self.send_command("DELETE")
        get_response = self.send_command("GET")

        self.assertEqual(post_response, "400 Bad Request")
        self.assertEqual(patch_response, "400 Bad Request")
        self.assertEqual(delete_response, "400 Bad Request")
        self.assertEqual(get_response, "400 Bad Request")


if __name__ == "__main__":
    # Run the tests with detailed/verbose terminal printout outputs
    unittest.main(verbosity=2)