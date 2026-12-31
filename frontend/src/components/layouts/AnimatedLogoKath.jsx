import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const PULL = 2.5; // গুলতি টানতে কত সেকেন্ড
const FLY = 0.9; // ৭ উড়ে আসতে কত সেকেন্ড
const WALK = PULL + FLY; // ৭ পৌঁছানোর মোট সময়
const REST = 5; // HAPPY NEW YEAR কত সেকেন্ড থাকবে
const HIT = WALK - 0.15; // কখন ৬ ধাক্কা খাবে

// গোল্ডেন রঙ
const gold = {
  backgroundImage:
    "linear-gradient(180deg,#FFF3B0 0%,#FFD34D 40%,#D99A0B 70%,#FFE27A 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

// ৩ডি গভীরতা
const depth = {
  filter:
    "drop-shadow(0 1px 0 #B7820A) drop-shadow(0 1px 0 #8F6406) drop-shadow(0 1px 0 #6B4A04) drop-shadow(0 2px 2px rgba(0,0,0,.35))",
};

const Digit = ({ children }) => (
  <span className="inline-block" style={depth}>
    <span style={gold}>{children}</span>
  </span>
);

const SCARE = PULL * 0.5; // কখন ৬ ভয় পেতে শুরু করবে

// গুলতি: কাঠের Y, কালো রাবার আর চামড়ার পাউচ
const Slingshot = () => {
  const timing = {
    duration: PULL + 0.12,
    times: [0, 0.6, PULL / (PULL + 0.12), 1],
  };
  // পাউচের অবস্থান: স্বাভাবিক, টানা, টানা, স্বাভাবিক
  const band = (tip, end) => ({
    initial: { d: `M${tip} L${100 + end} 62` },
    animate: {
      d: [100, 135, 135, 100].map((x) => `M${tip} L${x + end} 62`),
    },
    transition: timing,
    stroke: "#1A1A1A",
    strokeWidth: 7,
    strokeLinecap: "round",
    fill: "none",
  });

  return (
    <svg
      viewBox="0 0 200 180"
      className="absolute left-[3.18em] top-[-0.3em] h-[2.7em] w-[3em] max-w-none overflow-visible"
    >
      <defs>
        <linearGradient id="wood" x1="0" x2="1">
          <stop offset="0" stopColor="#5C3A1E" />
          <stop offset="0.5" stopColor="#A9743F" />
          <stop offset="1" stopColor="#6E4524" />
        </linearGradient>
      </defs>

      {/* পেছনের রাবার (কাঠের আড়ালে) */}
      <motion.path {...band("20 26", -10)} />

      {/* কাঠ */}
      <path
        d="M11 14 L27 11 C30 45 36 72 48 88 C60 74 66 50 70 27 L85 31 C80 65 70 92 56 108 L55 174 Q48 180 40 174 L40 108 C24 90 16 55 11 14 Z"
        fill="url(#wood)"
      />
      {/* কাঠের দাগ */}
      <path
        d="M20 30 Q24 65 44 98 M76 42 Q72 72 56 96 M46 112 L45 168 M51 125 L50 155"
        stroke="#4A2C14"
        strokeWidth="2"
        opacity="0.6"
        fill="none"
      />
      {/* মাথায় কালো প্যাঁচ */}
      <path d="M11 24 L29 21 M69 37 L84 41" stroke="#1A1A1A" strokeWidth="11" />

      {/* সামনের রাবার */}
      <motion.path {...band("77 39", 10)} />

      {/* পাউচ */}
      <motion.ellipse
        cy="62"
        rx="16"
        ry="10"
        fill="#2B2B2B"
        initial={{ cx: 100 }}
        animate={{ cx: [100, 135, 135, 100] }}
        transition={timing}
      />
    </svg>
  );
};

const Seven = () => {
  // কোন সময়ে কী হবে: টানা, ধরে রাখা, ছোড়া
  const drawn = (PULL * 0.6) / WALK;
  const release = PULL / WALK;
  const middle = (PULL + FLY / 2) / WALK;

  return (
    <motion.span
      className="absolute left-0 top-0"
      initial={{ x: "4.38em", y: 0, rotate: 0 }}
      animate={{
        x: ["4.38em", "4.9em", "4.9em", "2.2em", "0em"],
        y: ["0em", "0.1em", "0.1em", "-0.7em", "0em"],
        rotate: [0, 25, 25, -180, -360],
      }}
      transition={{
        duration: WALK,
        times: [0, drawn, release, middle, 1],
        ease: "linear",
      }}
    >
      <Digit>7</Digit>
    </motion.span>
  );
};

const Six = () => (
  // লাফ দিয়ে উঠে পালিয়ে পড়ে যাবে
  <motion.span
    className="absolute left-0 top-0"
    animate={{
      x: [0, "-0.2em", "-0.6em"],
      y: [0, "-0.7em", "1.8em"],
      rotate: [0, -20, -140],
      opacity: [1, 1, 0],
    }}
    transition={{ delay: HIT, duration: 1.2, ease: "easeInOut" }}
  >
    {/* ভয়ে কাঁপবে */}
    <motion.span
      className="relative inline-block"
      animate={{ x: [0, "-0.06em", "0.06em", 0] }}
      transition={{ delay: SCARE, duration: 0.18, repeat: Infinity }}
    >
      <Digit>6</Digit>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: SCARE, duration: 0.3 }}
      >
        {/* ভয়ের ঘাম */}
        <motion.span
          className="absolute left-[-0.14em] top-[0.15em] h-[0.18em] w-[0.12em] rounded-full bg-sky-400"
          animate={{ y: [0, "0.4em"], opacity: [1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity }}
        />
      </motion.span>
    </motion.span>
  </motion.span>
);

const Year = () => (
  <motion.span
    className="inline-flex"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    <Digit>2</Digit>
    <Digit>0</Digit>
    <Digit>2</Digit>
    <span className="relative ml-[0.08em] inline-block w-[0.65em]">
      <Six />
      <Slingshot />
      <Seven />
    </span>
  </motion.span>
);

const BLINK_END = WALK + 0.5 + 1.2 * 4; // ব্লিঙ্ক শেষ হওয়ার সময়
const SPIN = 0.6; // ঘুরে যাওয়ার সময়

// প্রথমে ২০২৭, ব্লিঙ্ক শেষে ঘুরে HAPPY NEW YEAR
const Stage = () => {
  const [greet, setGreet] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGreet(true), BLINK_END * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {greet ? (
        <motion.span
          key="greet"
          className="absolute inset-0 flex items-center justify-center whitespace-nowrap text-[9px] md:text-sm"
          initial={{ rotateX: -90, scale: 0.6, opacity: 0 }}
          animate={{ rotateX: 0, scale: 1, opacity: 1 }}
          transition={{ duration: SPIN, ease: "easeOut" }}
        >
          <Digit>HAPPY NEW YEAR</Digit>
        </motion.span>
      ) : (
        <motion.span
          key="year"
          className="inline-block"
          exit={{ rotateX: 360 * 1 + 90, scale: 0.6, opacity: 0 }}
          transition={{ duration: SPIN * 2, ease: "easeIn" }}
        >
          {/* বসার পর পুরো ২০২৭ ব্লিঙ্ক করবে */}
          <motion.span
            className="inline-block"
            animate={{
              filter: ["brightness(1)", "brightness(1.6)", "brightness(1)"],
            }}
            transition={{ delay: WALK + 0.5, duration: 1.2, repeat: 3 }}
          >
            <Year />
          </motion.span>
        </motion.span>
      )}
    </AnimatePresence>
  );
};

const AnimatedLogo = ({ src, alt = "Company Logo", className = "" }) => {
  const reduceMotion = useReducedMotion();
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(
      () => setRound((r) => r + 1),
      (BLINK_END + SPIN * 3 + REST) * 1000,
    );
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span className="inline-flex flex-col items-center pt-2">
      <span
        role="img"
        aria-label="2027"
        className="relative z-10 -mb-3 flex h-[1.1em] items-start justify-center text-sm font-black leading-none md:-mb-5 md:text-xl"
      >
        {reduceMotion ? (
          <>
            <Digit>2</Digit>
            <Digit>0</Digit>
            <Digit>2</Digit>
            <Digit>7</Digit>
          </>
        ) : (
          <span key={round} aria-hidden="true">
            <Stage />
          </span>
        )}
      </span>
      <img src={src} alt={alt} className={`object-contain ${className}`} />
    </span>
  );
};

export default AnimatedLogo;
