import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./LandingPage.css";
import f1car from "../../assets/f1car.png";

const TITLE_TEXT = "GameTrack";
const TOTAL_TITLE_TIME = 1.5; // time for all letters to finish assembling
const TRACK_DRAW_DURATION = 2.2; // road draw duration
const TRACK_DRAW_DELAY = 0.15; // small delay after title finishes
const CAR_APPEAR_DELAY = 0.25; // after track finishes
const SIGNIN_APPEAR_DELAY = 0.35; // after car appears
const CAR_LAP_DURATION = 20.0; // car lap time

export default function LandingPage() {
  const [showTrack, setShowTrack] = useState(false);
  const [showCar, setShowCar] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  const letters = TITLE_TEXT.split("");
  const perLetter = TOTAL_TITLE_TIME / letters.length;

  useEffect(() => {
    const tTrack = setTimeout(
      () => setShowTrack(true),
      TOTAL_TITLE_TIME * 1000 + TRACK_DRAW_DELAY * 1000
    );
    const tCar = setTimeout(
      () => setShowCar(true),
      TOTAL_TITLE_TIME * 1000 +
        TRACK_DRAW_DELAY * 1000 +
        TRACK_DRAW_DURATION * 1000 +
        CAR_APPEAR_DELAY * 1000
    );
    const tSign = setTimeout(
      () => setShowSignIn(true),
      TOTAL_TITLE_TIME * 1000 +
        TRACK_DRAW_DELAY * 1000 +
        TRACK_DRAW_DURATION * 1000 +
        CAR_APPEAR_DELAY * 1000 +
        SIGNIN_APPEAR_DELAY * 1000
    );

    return () => {
      clearTimeout(tTrack);
      clearTimeout(tCar);
      clearTimeout(tSign);
    };
  }, []);

  const container = { visible: { transition: { staggerChildren: perLetter } } };
  const letter = {
    hidden: { x: -60, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <div className="landing-root">
      {/* Background glow lines */}
      {[...Array(5)].map((_, i) => (
        <div key={i} className="neon-line" />
      ))}

      {/* Sign In button */}
      <motion.div
        className="signin-wrap"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: showSignIn ? 1 : 0, y: showSignIn ? 0 : -8 }}
        transition={{ duration: 0.45 }}
      >
        <Link to="/login" className="signin-btn">
          Sign In
        </Link>
      </motion.div>

      {/* Title animation */}
      <motion.h1
        className="landing-title"
        variants={container}
        initial="hidden"
        animate="visible"
        aria-label={TITLE_TEXT}
      >
        {letters.map((ch, i) => (
          <motion.span key={i} className="landing-letter" variants={letter}>
            {ch}
          </motion.span>
        ))}
      </motion.h1>

      {/* Track */}
      <div className="track-wrap">
        <svg
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="roadGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#2e2e2e" />
              <stop offset="100%" stopColor="#1a1a1a" />
            </linearGradient>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="14"
                floodColor="#000"
                floodOpacity="0.6"
              />
            </filter>
          </defs>

          {/* Asphalt Road */}
          <motion.path
            id="sloopTrack"
            d="
              M 150,400
              C 200,200 500,200 600,400
              C 700,600 1000,600 1050,400
              C 1000,200 700,200 600,400
              C 500,600 200,600 150,400
              Z
            "
            fill="none"
            stroke="url(#roadGrad)"
            strokeWidth="60"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: showTrack ? 1 : 0 }}
            transition={{ duration: TRACK_DRAW_DURATION, ease: "easeInOut" }}
            style={{ filter: "url(#shadow)" }}
          />

          {/* Center Dotted Line */}
          {showTrack && (
            <path
              d="
                M 150,400
                C 200,200 500,200 600,400
                C 700,600 1000,600 1050,400
                C 1000,200 700,200 600,400
                C 500,600 200,600 150,400
                Z
              "
              fill="none"
              stroke="#ffffff"
              strokeWidth="5"
              strokeDasharray="10 35"
              strokeLinecap="round"
              opacity="0.9"
              vectorEffect="non-scaling-stroke"
              style={{
                filter: "drop-shadow(0 0 8px rgba(255,255,255,0.8))",
                animation: "dashFlow 6s linear infinite",
              }}
            />
          )}

          {/* Car */}
          {showCar && (
            <g>
              <image
                href={f1car}
                width="95"
                height="45"
                transform="translate(-47 -22)"
                preserveAspectRatio="xMidYMid meet"
                style={{
                  filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.55))",
                }}
              >
                <animateMotion
                  dur={`${CAR_LAP_DURATION}s`}
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath xlinkHref="#sloopTrack" />
                </animateMotion>
              </image>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
