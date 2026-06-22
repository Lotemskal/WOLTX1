export async function login(username, password) {
  console.log("Login request:", username);

  return {
    token: "fake-jwt-token"
  };
}