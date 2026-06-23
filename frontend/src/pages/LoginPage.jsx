import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import {
  isLoginFormValid,
  isSubmitDisabled
} from "../utils/authValidation";
import "./Auth.css";

export default function LoginPage() {
  const navigate = useNavigate();

  // Form states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  // Touched states for visual validation
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  // Status states
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Simple validation checks
  const isUsernameValid = username.trim().length > 0;
  const isPasswordValid = password.length > 0;
  const isFormValid = isLoginFormValid(username, password);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setErrorMsg("");
    setIsLoading(true);

    try {
      await login(username, password);
      // Success! Redirect to home page
      navigate("/home");
    } catch (err) {
      setErrorMsg(err.message || "Invalid username or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getValidationClass = (touched, isValid) => {
    if (!touched) return "";
    return isValid ? "valid" : "invalid";
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Sign in to your Wolt account</p>

        {errorMsg && <div className="auth-alert error">{errorMsg}</div>}

        <form className="auth-form" onSubmit={handleLogin} noValidate>
          {/* Username Input */}
          <div className={`form-group ${getValidationClass(usernameTouched, isUsernameValid)}`}>
            <label className="form-label" htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setUsernameTouched(true)}
              className="form-input"
              placeholder="Enter your username"
              required
            />
            {usernameTouched && !isUsernameValid && (
              <span className="validation-msg">Username is required.</span>
            )}
          </div>

          {/* Password Input */}
          <div className={`form-group ${getValidationClass(passwordTouched, isPasswordValid)}`}>
            <label className="form-label" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setPasswordTouched(true)}
              className="form-input"
              placeholder="Enter your password"
              required
            />
            {passwordTouched && !isPasswordValid && (
              <span className="validation-msg">Password is required.</span>
            )}
          </div>

          <button 
            type="submit" 
            className="auth-btn" 
            disabled={isSubmitDisabled(isFormValid, isLoading)}
          >
            {isLoading ? "Signing In..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          New to Wolt? 
          <Link to="/register" className="auth-link">Create an account</Link>
        </div>
      </div>
    </div>
  );
}
