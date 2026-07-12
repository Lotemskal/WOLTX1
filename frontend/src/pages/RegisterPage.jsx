import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";
import {
  calculateDraggedImagePosition,
  createRegistrationValidators,
  isSubmitDisabled,
  readImagePreview,
  validateProfileImage
} from "../utils/authValidation";
import "./Auth.css";

export default function RegisterPage() {
  const fileInputRef = useRef(null);
  const dragRef = useRef(null);
  const navigate = useNavigate();

  // Form fields state
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    address: "",
    image: "",
    imagePosition: { x: 50, y: 50 }
  });

  // Touched state for visual validation feedback
  const [touched, setTouched] = useState({
    username: false,
    password: false,
    confirmPassword: false,
    fullName: false,
    phone: false,
    address: false
  });

  // General error or success state
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Field validation functions
  const validators = createRegistrationValidators(form.password);

  // Check if a field is valid
  const getValidationState = (field) => {
    if (!touched[field]) return "untouched";
    return validators[field](form[field]) ? "valid" : "invalid";
  };

  // Check if entire form is valid
  const isFormValid = Object.keys(validators).every((field) => 
    validators[field](form[field])
  );

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Blur handler to mark field as touched
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // File change handler (image upload to Base64)
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const validation = validateProfileImage(file);
      if (!validation.valid) {
        setErrorMsg(validation.error);
        e.target.value = "";
        return;
      }

      try {
        const preview = await readImagePreview(file);
        setErrorMsg("");
        setForm((prev) => ({
          ...prev,
          image: preview,
          imagePosition: { x: 50, y: 50 }
        }));
      } catch {
        setErrorMsg("Unable to preview the selected image.");
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const removeProfileImage = () => {
    setForm((prev) => ({ ...prev, image: "", imagePosition: { x: 50, y: 50 } }));
    setErrorMsg("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImagePointerDown = (e) => {
    if (!form.image) return;

    const bounds = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: form.imagePosition.x,
      originY: form.imagePosition.y,
      width: bounds.width,
      height: bounds.height
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleImagePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const position = calculateDraggedImagePosition({
      origin: { x: drag.originX, y: drag.originY },
      start: { x: drag.startX, y: drag.startY },
      current: { x: e.clientX, y: e.clientY },
      size: { width: drag.width, height: drag.height }
    });

    setForm((prev) => ({
      ...prev,
      imagePosition: position
    }));
  };

  const handleImagePointerUp = (e) => {
    if (dragRef.current?.pointerId === e.pointerId) {
      dragRef.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setErrorMsg("");
    setSuccessMsg("");
    setIsLoading(true);

    try {
      // Send register request to backend
      await register({
        username: form.username,
        password: form.password,
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        image: form.image,
        imagePosition: form.imagePosition
      });

      setSuccessMsg("Registration successful! Redirecting to login page...");
      setTimeout(() => {
        navigate("/"); // Redirect to login
      }, 2000);
    } catch (err) {
      setErrorMsg(err.message || "Something went wrong during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join Wolt Delivery today!</p>

        {errorMsg && <div className="auth-alert error">{errorMsg}</div>}
        {successMsg && <div className="auth-alert success">{successMsg}</div>}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Profile Image upload */}
          <div className="image-upload-wrapper">
            <div
              className={`image-preview-container ${form.image ? "has-image" : ""}`}
              onClick={form.image ? undefined : triggerFileInput}
              onPointerDown={handleImagePointerDown}
              onPointerMove={handleImagePointerMove}
              onPointerUp={handleImagePointerUp}
              onPointerCancel={handleImagePointerUp}
            >
              {form.image ? (
                <img
                  src={form.image}
                  alt="Profile preview"
                  className="image-preview-img"
                  draggable="false"
                  style={{
                    objectPosition: `${form.imagePosition.x}% ${form.imagePosition.y}%`
                  }}
                />
              ) : (
                <div className="image-upload-placeholder">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#009de0" strokeWidth="2">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                  <span>Add photo (optional)</span>
                </div>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept="image/*"
              onChange={handleImageChange}
            />
            {form.image && (
              <>
                <span className="image-position-hint">
                  Drag the photo inside the circle to position it.
                </span>
                <button
                  type="button"
                  className="image-change-btn"
                  onClick={triggerFileInput}
                >
                  Choose another photo
                </button>
                <button
                  type="button"
                  className="image-change-btn"
                  onClick={removeProfileImage}
                >
                  Remove photo
                </button>
              </>
            )}
          </div>

          {/* Username */}
          <div className={`form-group ${getValidationState("username")}`}>
            <label className="form-label" htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              onBlur={() => handleBlur("username")}
              className="form-input"
              placeholder="Pick a unique username"
              required
            />
            <span className="validation-hint">Must be at least 3 characters.</span>
            {getValidationState("username") === "invalid" && (
              <span className="validation-msg">Username must be at least 3 characters.</span>
            )}
          </div>

          {/* Full Name */}
          <div className={`form-group ${getValidationState("fullName")}`}>
            <label className="form-label" htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              onBlur={() => handleBlur("fullName")}
              className="form-input"
              placeholder="John Doe"
              required
            />
            {getValidationState("fullName") === "invalid" && (
              <span className="validation-msg">Please enter your full name (minimum 2 characters).</span>
            )}
          </div>

          {/* Phone */}
          <div className={`form-group ${getValidationState("phone")}`}>
            <label className="form-label" htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              onBlur={() => handleBlur("phone")}
              className="form-input"
              placeholder="e.g. 0501234567"
              required
            />
            <span className="validation-hint">Exactly 10 digits starting with 0.</span>
            {getValidationState("phone") === "invalid" && (
              <span className="validation-msg">Phone must be exactly 10 digits.</span>
            )}
          </div>

          {/* Address */}
          <div className={`form-group ${getValidationState("address")}`}>
            <label className="form-label" htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              onBlur={() => handleBlur("address")}
              className="form-input"
              placeholder="e.g. 5 Herzl St, Tel Aviv"
              required
            />
            {getValidationState("address") === "invalid" && (
              <span className="validation-msg">Address is required (minimum 3 characters).</span>
            )}
          </div>

          {/* Password */}
          <div className={`form-group ${getValidationState("password")}`}>
            <label className="form-label" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              onBlur={() => handleBlur("password")}
              className="form-input"
              placeholder="Create a strong password"
              required
            />
            <span className="validation-hint">Min 8 characters, must include both letters and digits.</span>
            {getValidationState("password") === "invalid" && (
              <span className="validation-msg">Password must be at least 8 characters and include letters & numbers.</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className={`form-group ${getValidationState("confirmPassword")}`}>
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={() => handleBlur("confirmPassword")}
              className="form-input"
              placeholder="Confirm your password"
              required
            />
            {getValidationState("confirmPassword") === "invalid" && (
              <span className="validation-msg">Passwords do not match.</span>
            )}
          </div>

          <button 
            type="submit" 
            className="auth-btn" 
            disabled={isSubmitDisabled(isFormValid, isLoading)}
          >
            {isLoading ? "Signing Up..." : "Register"}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? 
          <Link to="/" className="auth-link">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
