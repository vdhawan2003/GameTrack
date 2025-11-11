import React, { useEffect, useState } from "react";
import {
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { Link, useNavigate } from "react-router-dom"; // ✅ import navigate
import "./HomePage.css";

export default function HomePage() {
  const controlsLeft = useAnimation();
  const controlsRight = useAnimation();
  const navigate = useNavigate(); // ✅ navigation hook

  // drives both brightness and text animation
  const progress = useMotionValue(0);
  const brightnessTransform = useTransform(progress, [0, 1], [1, 0.6]);
  const [brightnessValue, setBrightnessValue] = useState(1);

  useEffect(() => {
    const unsubscribe = brightnessTransform.on("change", (v) => {
      setBrightnessValue(v);
    });
    return () => unsubscribe();
  }, [brightnessTransform]);

  const text = "GAME ON";
  const letters = text.split("");

  useEffect(() => {
    const animation = animate(progress, 1, {
      duration: 2,
      ease: "easeInOut",
    });

    controlsLeft.start("visible");
    controlsRight.start("visible");

    return () => animation.stop();
  }, [progress, controlsLeft, controlsRight]);

  // ✅ Sign Out Logic
  const handleSignOut = () => {
    // Clear tokens or session (adjust to your app logic)
    localStorage.removeItem("token");
    sessionStorage.clear();

    // Navigate back to login
    navigate("/");
  };

  return (
    <div className="home-container">
      {/* 🔹 SIGN OUT BUTTON with fade-in */}
      <motion.button
        className="signout-btn"
        onClick={handleSignOut}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, ease: "easeOut" }}
      >
        Sign Out
      </motion.button>

      {/* LEFT SIDE (NBA) */}
      <motion.div
        className="half left-half"
        style={{ filter: `brightness(${brightnessValue})` }}
      >
        <Link to="#" className="whole-text-link">
          <motion.div
            className="text-wrapper glow left-text"
            initial="hidden"
            animate={controlsLeft}
            variants={{
              visible: {
                transition: { staggerChildren: 0.18, delayChildren: 0 },
              },
            }}
          >
            {letters.map((char, i) => (
              <motion.span
                key={`L-${i}`}
                className={`animated-letter ${char === " " ? "space" : ""}`}
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 0.45,
                      ease: "easeOut",
                      delay: i * 0.15,
                    },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        </Link>
      </motion.div>

      {/* RIGHT SIDE (F1) */}
      <motion.div
        className="half right-half"
        style={{ filter: `brightness(${brightnessValue})` }}
      >
        <Link to="#" className="whole-text-link">
          <motion.div
            className="text-wrapper glow right-text"
            initial="hidden"
            animate={controlsRight}
            variants={{
              visible: {
                transition: { staggerChildren: 0.18, delayChildren: 0 },
              },
            }}
          >
            {letters.map((char, i) => (
              <motion.span
                key={`R-${i}`}
                className={`animated-letter ${char === " " ? "space" : ""}`}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 0.45,
                      ease: "easeOut",
                      delay: i * 0.15,
                    },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        </Link>
      </motion.div>
    </div>
  );
}
