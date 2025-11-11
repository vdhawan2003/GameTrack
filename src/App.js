import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LandingPage from "./Pages/Landing/LandingPage";
import LoginPage from "./Pages/Login/LoginPage";
import SignupPage from "./Pages/Signup/SignupPage";
import HomePage from "./Pages/Home/HomePage";

// 🔹 Smooth horizontal slide transition (same as before)
const pageTransition = {
  initial: { opacity: 0, x: 100 },   // enter from right
  animate: { opacity: 1, x: 0 },     // settle in place
  exit: { opacity: 0, x: -100 },     // exit to left
  transition: { duration: 0.6, ease: "easeInOut" },
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* ✅ LANDING PAGE (first screen) */}
        <Route
          path="/"
          element={
            <motion.div {...pageTransition}>
              <LandingPage />
            </motion.div>
          }
        />

        {/* ✅ LOGIN PAGE */}
        <Route
          path="/login"
          element={
            <motion.div {...pageTransition}>
              <LoginPage />
            </motion.div>
          }
        />

        {/* ✅ SIGNUP PAGE */}
        <Route
          path="/signup"
          element={
            <motion.div {...pageTransition}>
              <SignupPage />
            </motion.div>
          }
        />

        {/* ✅ HOME PAGE */}
        <Route
          path="/home"
          element={
            <motion.div {...pageTransition}>
              <HomePage />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return <AnimatedRoutes />;
}

export default App;
