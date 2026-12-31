import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const PULL = 2.5; // গুলতি টানতে কত সেকেন্ড
const FLY = 0.9; // ৭ উড়ে আসতে কত সেকেন্ড
const WALK = PULL + FLY; // ৭ পৌঁছানোর মোট সময়
const REST = 5; // HAPPY NEW YEAR কত সেকেন্ড থাকবে
const HIT = PULL + FLY * 0.6; // কখন ৬ ধাক্কা খাবে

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

// ইলাস্টিক: নিচে টান খাবে, ছাড়লে কাঁপবে, তারপর মিলিয়ে যাবে
const Elastic = () => {
  const shape = (y) => `M5 20 L80 ${y} L155 20`;
  const total = PULL + 0.45;

  return (
    <span
      className="absolute left-[1.58em] top-[2.38em] h-[1.2em] w-[1.6em]"
      style={{ transform: "rotate(-45deg)", transformOrigin: "0.8em 0.2em" }}
    >
    <motion.svg
      viewBox="0 0 160 120"
      className="absolute left-0 top-0 h-full w-full max-w-none overflow-visible"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: WALK + 0.3, duration: 0.5 }}
    >
      <motion.path
        fill="none"
        stroke="#C0392B"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ d: shape(20) }}
        animate={{ d: [20, 70, 70, 0, 35, 20].map(shape) }}
        transition={{
          duration: total,
          times: [0, PULL * 0.6, PULL, PULL + 0.15, PULL + 0.3, total].map(
            (t) => t / total,
          ),
        }}
      />
      {/* দুই পাশের খুঁটি */}
      <circle cx="5" cy="20" r="9" fill="#6B4A04" />
      <circle cx="155" cy="20" r="9" fill="#6B4A04" />
    </motion.svg>
    </span>
  );
};

const Seven = () => {
  // নিচে-ডানে টেনে, ১৩৫° কোণে (উপরে-বামে) ছোড়া
  const path = ["1.8em", "2.15em", "2.15em", "0em"];
  const times = [0, (PULL * 0.6) / WALK, PULL / WALK, 1];

  return (
    <motion.span
      className="absolute left-0 top-0"
      initial={{ x: path[0], y: path[0], rotate: 0 }}
      animate={{ x: path, y: path, rotate: [0, 0, 0, -360] }}
      transition={{ duration: WALK, times, ease: "linear" }}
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

const COLORS = ["#FF3B5C", "#FFB800", "#22C55E", "#3B82F6", "#A855F7", "#06B6D4"];

// তিন জায়গায় আতশবাজি: [বাম, উপর, কত পরে ফুটবে]
const BURSTS = [
  ["85%", "50%", 0],
  ["5%", "40%", 0.35],
  ["50%", "10%", 0.7],
];

// ৭ বসার সাথে সাথে ফুটবে
const Fireworks = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), WALK * 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return BURSTS.map(([left, top, wait], b) => (
    <span key={b} className="pointer-events-none absolute h-0 w-0" style={{ left, top }}>
      {Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const far = i % 2 ? 1.6 : 1;
        const x = Math.cos(angle) * far;
        const y = Math.sin(angle) * far;
        const color = COLORS[(i + b) % COLORS.length];

        return (
          <motion.span
            key={i}
            className="absolute h-[0.16em] w-[0.16em] rounded-full"
            style={{ backgroundColor: color, boxShadow: `0 0 0.2em ${color}` }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: ["0em", `${x}em`, `${x * 1.15}em`],
              y: ["0em", `${y}em`, `${y + 0.6}em`],
              opacity: [1, 1, 0],
            }}
            transition={{
              delay: wait,
              duration: 1.2,
              times: [0, 0.6, 1],
              ease: "easeOut",
              repeat: 1,
              repeatDelay: 0.3,
            }}
          />
        );
      })}
    </span>
  ));
};

const Year = () => (
  <motion.span
    className="relative inline-flex"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    <Digit>2</Digit>
    <Digit>0</Digit>
    <Digit>2</Digit>
    <span className="relative ml-[0.08em] inline-block w-[0.65em]">
      <Six />
      <Elastic />
      <Seven />
    </span>
    <Fireworks />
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
            animate={{ filter: ["brightness(1)", "brightness(1.6)", "brightness(1)"] }}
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
    <span className="flex w-fit flex-col items-center pt-2">
      <span
        role="img"
        aria-label="2027"
        className="relative z-10 -mb-3 flex h-[1.1em] shrink-0 items-start justify-center text-sm font-black leading-none md:-mb-5 md:text-xl"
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
