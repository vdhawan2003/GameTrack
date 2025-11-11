import React from "react";
import "./LoginPage.css";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom"; // ✅ added useNavigate
import f1car from "../../assets/login_f1car.jpg";

function LoginPage() {
  const navigate = useNavigate(); // ✅ initialize navigation

  const handleLogin = () => {
    // (Optional) you can add login logic here later
    localStorage.setItem("token", "dummy_token");
    navigate("/home"); // ✅ go to HomePage
  };

  return (
    <div className="login-container">
      <div className="background">
        <motion.img
          src={f1car}
          alt="F1 Car"
          className="car"
          initial={{ x: -40 }}
          animate={{ x: 0 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

      <div className="login-form">
        <h2>Login</h2>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />

        {/* ✅ Added onClick to Login button */}
        <button onClick={handleLogin}>Login</button>

        {/* 👇 Already existing link to signup */}
        <p className="signup-link">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
