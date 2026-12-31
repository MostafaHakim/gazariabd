// import { useState, useEffect, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// import HeroVideo from "./HeroVideo";
// import Hero1 from "../assets/hero.webp";
// import Hero2 from "../assets/hero2.jpeg";
// import Hero3 from "../assets/hero3.jpeg";

// /* ================= DATA ================= */

// const SLIDE_TIME = 6000; // ছবির স্লাইড কতক্ষণ থাকবে
// const TEXT_TIME = 5000; // ভিডিও চলাকালে লেখা কতক্ষণ পর বদলাবে

// const factoryText = {
//   lines: ["Modern Machines,", "Skilled"],
//   highlight: "Hands.",
//   desc: "Our own factory in Narayangonj combines advanced machinery with an experienced production team.",
// };

// const slides = [
//   {
//     image:
//       "https://res.cloudinary.com/n6kyfenu/image/upload/v1798717129/Gemini_Generated_Image_6.jpg",
//     texts: [
//       {
//         lines: "",
//         highlight: "",
//         desc: "",
//       },
//     ],
//   },
//   {
//     youtube:
//       "https://res.cloudinary.com/n6kyfenu/video/upload/v1798454114/1227.mp4",
//     image: Hero1, // ভিডিও লোড হওয়ার আগে দেখাবে
//     texts: [
//       factoryText,
//       {
//         lines: ["Quality Checked", "At Every"],
//         highlight: "Stage.",
//         desc: "Strict quality control throughout production helps us deliver consistent and dependable elastic products.",
//       },
//       {
//         lines: ["Certified For", "Global"],
//         highlight: "Standards.",
//         desc: "GRS, OEKO-TEX® Standard 100 and ISO 9001:2015 certifications reflect our commitment to quality and responsible manufacturing.",
//       },
//       {
//         lines: ["Your Trusted", "Accessories"],
//         highlight: "Partner.",
//         desc: "Serving the RMG industry since 2017 with customized solutions and reliable delivery.",
//       },
//     ],
//   },
//   {
//     image: Hero1,
//     texts: [
//       {
//         lines: ["Innovation Woven", "Into Every"],
//         highlight: "Fiber.",
//         desc: "Delivering premium quality elastic products through advanced technology, skilled craftsmanship and international manufacturing standards.",
//       },
//     ],
//   },

//   {
//     image: Hero2,
//     texts: [
//       {
//         lines: ["Precision Built", "For Every"],
//         highlight: "Garment.",
//         desc: "From woven to knitted and jacquard elastic, we produce consistent quality for leading RMG brands.",
//       },
//     ],
//   },
//   { image: Hero3, texts: [factoryText] },
// ];

// /* ================= ANIMATION ================= */

// const stagger = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.15 } },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" },
//   },
// };

// const arrowClass =
//   "absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-[#2D6F9F] md:flex";

// const buttonClass =
//   "flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-white transition sm:px-7 sm:py-4 sm:text-base";

// /* ================= COMPONENT ================= */

// const HeroSection = () => {
//   // দুইটা একসাথে রাখা হলো, স্লাইড বদলালে লেখা আবার প্রথম থেকে শুরু হবে
//   const [{ index, textIndex }, setState] = useState({
//     index: 0,
//     textIndex: 0,
//   });
//   const [paused, setPaused] = useState(false);

//   const slide = slides[index];
//   const content = slide.texts[textIndex % slide.texts.length];

//   const goTo = useCallback((i) => setState({ index: i, textIndex: 0 }), []);

//   const move = useCallback((step) => {
//     setState((s) => ({
//       index: (s.index + step + slides.length) % slides.length,
//       textIndex: 0,
//     }));
//   }, []);

//   const handleVideoEnd = useCallback(() => move(1), [move]);

//   // ছবির স্লাইড অটো বদলাবে (ভিডিও স্লাইডে ভিডিও শেষ হলে বদলাবে)
//   useEffect(() => {
//     if (paused || slide.youtube) return;
//     const timer = setTimeout(() => move(1), SLIDE_TIME);
//     return () => clearTimeout(timer);
//   }, [index, paused, slide, move]);

//   // একই স্লাইডে একাধিক লেখা থাকলে ঘুরে ঘুরে আসবে
//   useEffect(() => {
//     if (slide.texts.length < 2) return;
//     const timer = setInterval(
//       () => setState((s) => ({ ...s, textIndex: s.textIndex + 1 })),
//       TEXT_TIME,
//     );
//     return () => clearInterval(timer);
//   }, [slide]);

//   return (
//     <section
//       id="home"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       className="relative flex min-h-[560px] items-center overflow-hidden bg-[#102B3B] md:min-h-[650px] md:py-40"
//     >
//       {/* Background */}
//       <AnimatePresence initial={false}>
//         <motion.div
//           key={index}
//           initial={{ x: "100%" }}
//           animate={{ x: 0 }}
//           exit={{ x: "-30%", opacity: 0 }}
//           transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
//           className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-top"
//           style={{ backgroundImage: `url(${slide.image})` }}
//         >
//           {slide.youtube && (
//             <HeroVideo
//               url={slide.youtube}
//               poster={slide.image}
//               onEnd={handleVideoEnd}
//             />
//           )}
//         </motion.div>
//       </AnimatePresence>

//       <div className="absolute inset-0 bg-gradient-to-r from-[#102B3B]/95 via-[#102B3B]/75 to-[#102B3B]/30" />

//       {/* Content */}
//       <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
//         <div className="max-w-3xl">
//           {/* নির্দিষ্ট উচ্চতা, যাতে বাটন না লাফায় */}
//           <div className="min-h-[250px] sm:min-h-[270px] md:min-h-[300px] lg:min-h-[320px]">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={`${index}-${textIndex}`}
//                 variants={stagger}
//                 initial="hidden"
//                 animate="visible"
//                 exit={{
//                   opacity: 0,
//                   y: -25,
//                   filter: "blur(8px)",
//                   transition: { duration: 0.4 },
//                 }}
//               >
//                 <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
//                   <motion.span variants={fadeUp} className="block">
//                     {content.lines[0]}
//                   </motion.span>
//                   <motion.span variants={fadeUp} className="block">
//                     {content.lines[1]}{" "}
//                     <span className="text-[#5BB9F0]">{content.highlight}</span>
//                   </motion.span>
//                 </h1>

//                 <motion.p
//                   variants={fadeUp}
//                   className="mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:text-base md:mt-7 md:text-lg md:leading-8"
//                 >
//                   {content.desc}
//                 </motion.p>
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <div className={`${} mt-8 flex flex-wrap gap-3 sm:gap-4 md:mt-9`}>
//             <motion.a
//               href="#products"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className={`${buttonClass} bg-[#2D6F9F] shadow-lg hover:bg-[#235A82]`}
//             >
//               Explore Products <ArrowRight size={19} />
//             </motion.a>
//             <motion.a
//               href="#contact"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className={`${buttonClass} border border-white/60 hover:bg-white hover:text-[#142C3B]`}
//             >
//               Get a Quote <ArrowUpRight size={19} />
//             </motion.a>
//           </div>
//         </div>
//       </div>

//       {/* Arrows */}
//       <button
//         onClick={() => move(-1)}
//         aria-label="Previous slide"
//         className={`${arrowClass} left-4`}
//       >
//         <ChevronLeft size={24} />
//       </button>
//       <button
//         onClick={() => move(1)}
//         aria-label="Next slide"
//         className={`${arrowClass} right-4`}
//       >
//         <ChevronRight size={24} />
//       </button>

//       {/* Dots */}
//       <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-24">
//         {slides.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => goTo(i)}
//             aria-label={`Go to slide ${i + 1}`}
//             className={`h-2 rounded-full transition-all duration-500 ${
//               i === index ? "w-8 bg-[#5BB9F0]" : "w-2 bg-white/50"
//             }`}
//           />
//         ))}
//       </div>

//       {/* Bottom label */}
//       <div className="absolute bottom-0 left-0 right-0 z-10 hidden border-t border-white/20 bg-[#142C3B]/50 backdrop-blur-md sm:block">
//         <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-sm text-white">
//           <span>Precision Manufacturing</span>
//           <span>Quality Driven Production</span>
//           <span>Customer Focused Solutions</span>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import HeroVideo from "./HeroVideo";
import Hero1 from "../assets/hero.webp";
import Hero2 from "../assets/hero2.jpeg";
import Hero3 from "../assets/hero3.jpeg";

/* ================= DATA ================= */

const SLIDE_TIME = 6000; // ছবির স্লাইড কতক্ষণ থাকবে
const TEXT_TIME = 5000; // ভিডিও চলাকালে লেখা কতক্ষণ পর বদলাবে

const factoryText = {
  lines: ["Modern Machines,", "Skilled"],
  highlight: "Hands.",
  desc: "Our own factory in Narayangonj combines advanced machinery with an experienced production team.",
};

const slides = [
  {
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798717129/Gemini_Generated_Image_6.jpg",
    texts: [{ lines: "", highlight: "", desc: "" }],
  },
  {
    youtube:
      "https://res.cloudinary.com/n6kyfenu/video/upload/v1798454114/1227.mp4",
    image: Hero1, // ভিডিও লোড হওয়ার আগে দেখাবে
    texts: [
      factoryText,
      {
        lines: ["Quality Checked", "At Every"],
        highlight: "Stage.",
        desc: "Strict quality control throughout production helps us deliver consistent and dependable elastic products.",
      },
      {
        lines: ["Certified For", "Global"],
        highlight: "Standards.",
        desc: "GRS, OEKO-TEX® Standard 100 and ISO 9001:2015 certifications reflect our commitment to quality and responsible manufacturing.",
      },
      {
        lines: ["Your Trusted", "Accessories"],
        highlight: "Partner.",
        desc: "Serving the RMG industry since 2017 with customized solutions and reliable delivery.",
      },
    ],
  },
  {
    image: Hero1,
    texts: [
      {
        lines: ["Innovation Woven", "Into Every"],
        highlight: "Fiber.",
        desc: "Delivering premium quality elastic products through advanced technology, skilled craftsmanship and international manufacturing standards.",
      },
    ],
  },
  {
    image: Hero2,
    texts: [
      {
        lines: ["Precision Built", "For Every"],
        highlight: "Garment.",
        desc: "From woven to knitted and jacquard elastic, we produce consistent quality for leading RMG brands.",
      },
    ],
  },
  { image: Hero3, texts: [factoryText] },
];

/* ================= ANIMATION ================= */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 1 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? "-30%" : "30%", opacity: 0 }),
};

const arrowClass =
  "absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-[#2D6F9F] md:flex";

const buttonClass =
  "flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-white transition sm:px-7 sm:py-4 sm:text-base";

/* ================= COMPONENT ================= */

const HeroSection = () => {
  // দুইটা একসাথে রাখা হলো, স্লাইড বদলালে লেখা আবার প্রথম থেকে শুরু হবে
  const [{ index, textIndex, direction }, setState] = useState({
    index: 0,
    textIndex: 0,
    direction: 1, // 1 = ডান থেকে, -1 = বাম থেকে
  });

  const slide = slides[index];
  const content = slide.texts[textIndex % slide.texts.length];

  // লাইন, হাইলাইট বা বর্ণনা কিছু একটা থাকলে true
  const hasText = Boolean(
    content.lines?.length || content.highlight || content.desc,
  );

  const goTo = useCallback((i) => {
    setState((s) =>
      i === s.index
        ? s
        : { index: i, textIndex: 0, direction: i > s.index ? 1 : -1 },
    );
  }, []);

  const move = useCallback((step) => {
    setState((s) => ({
      index: (s.index + step + slides.length) % slides.length,
      textIndex: 0,
      direction: step,
    }));
  }, []);

  const handleVideoEnd = useCallback(() => move(1), [move]);

  // ছবির স্লাইড অটো বদলাবে (ভিডিও স্লাইডে ভিডিও শেষ হলে বদলাবে)
  useEffect(() => {
    if (slide.youtube) return;
    const timer = setTimeout(() => move(1), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [index, slide, move]);

  // একই স্লাইডে একাধিক লেখা থাকলে ঘুরে ঘুরে আসবে
  useEffect(() => {
    if (slide.texts.length < 2) return;
    const timer = setInterval(
      () => setState((s) => ({ ...s, textIndex: s.textIndex + 1 })),
      TEXT_TIME,
    );
    return () => clearInterval(timer);
  }, [slide]);

  return (
    <section
      id="home"
      className="relative flex min-h-[560px] items-center overflow-hidden bg-[#102B3B] md:min-h-[650px] md:py-40"
    >
      {/* Background */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-top"
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          {slide.youtube && (
            <HeroVideo
              url={slide.youtube}
              poster={slide.image}
              onEnd={handleVideoEnd}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* লেখা থাকলেই শুধু overlay */}
      {hasText && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B3B]/95 via-[#102B3B]/75 to-[#102B3B]/30" />
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          {/* নির্দিষ্ট উচ্চতা, যাতে বাটন না লাফায় */}
          <div className="min-h-[250px] sm:min-h-[270px] md:min-h-[300px] lg:min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${index}-${textIndex}`}
                variants={stagger}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  y: -25,
                  filter: "blur(8px)",
                  transition: { duration: 0.4 },
                }}
              >
                {hasText && (
                  <>
                    <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                      <motion.span variants={fadeUp} className="block">
                        {content.lines[0]}
                      </motion.span>
                      <motion.span variants={fadeUp} className="block">
                        {content.lines[1]}{" "}
                        <span className="text-[#5BB9F0]">
                          {content.highlight}
                        </span>
                      </motion.span>
                    </h1>

                    <motion.p
                      variants={fadeUp}
                      className="mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:text-base md:mt-7 md:text-lg md:leading-8"
                    >
                      {content.desc}
                    </motion.p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* invisible: বাটন লুকাবে, কিন্তু জায়গা থাকবে */}
          <div
            className={`mt-8 flex flex-wrap gap-3 sm:gap-4 md:mt-9 ${
              hasText ? "" : "invisible"
            }`}
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${buttonClass} bg-[#2D6F9F] shadow-lg hover:bg-[#235A82]`}
            >
              Explore Products <ArrowRight size={19} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${buttonClass} border border-white/60 hover:bg-white hover:text-[#142C3B]`}
            >
              Get a Quote <ArrowUpRight size={19} />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={() => move(-1)}
        aria-label="Previous slide"
        className={`${arrowClass} left-4`}
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={() => move(1)}
        aria-label="Next slide"
        className={`${arrowClass} right-4`}
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-24">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-[#5BB9F0]" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-0 left-0 right-0 z-10 hidden border-t border-white/20 bg-[#142C3B]/50 backdrop-blur-md sm:block">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-sm text-white">
          <span>Precision Manufacturing</span>
          <span>Quality Driven Production</span>
          <span>Customer Focused Solutions</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
