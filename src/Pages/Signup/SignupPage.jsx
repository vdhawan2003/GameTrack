import React, { useState, useEffect } from "react";
import "./SignupPage.css";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import f1car from "../../assets/signup_f1car.jpg";

function SignupPage() {
  const navigate = useNavigate();

  // ✅ State for form fields and errors
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  // ✅ Automatically clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 5000);
      return () => clearTimeout(timer); // cleanup
    }
  }, [error]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // clear error while typing
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const { username, email, password, confirmPassword } = formData;

    // ✅ Validation checks
    if (!username || !email || !password || !confirmPassword) {
      setError("All fields are required!");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address (e.g., user@example.com)");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // ✅ If all good, redirect
    navigate("/login");
  };

  return (
    <div className="signup-container">
      <div className="signup-background">
        <motion.img
          src={f1car}
          alt="F1 Car"
          className="signup-car"
          initial={{ x: -40 }}
          animate={{ x: 0 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

      <div className="signup-form">
        <h2>Sign Up</h2>

        {/* ✅ Error message */}
        {error && <p className="error-message">{error}</p>}

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        <button onClick={handleSignup}>Sign Up</button>

        <div className="signup-login-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
