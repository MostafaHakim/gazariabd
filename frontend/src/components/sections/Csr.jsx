import { ChevronLeft, ChevronRight, HeartHandshake } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { csrActivities, SLIDE_TIME, SectionTitle } from "./shared";

const Csr = () => {
  // CSR slider
  const [csrIndex, setCsrIndex] = useState(0);
  const [csrDir, setCsrDir] = useState(1);
  const [csrPaused, setCsrPaused] = useState(false);

  const goTo = (i) => {
    setCsrDir(i > csrIndex ? 1 : -1);
    setCsrIndex(i);
  };
  const next = () => {
    setCsrDir(1);
    setCsrIndex((p) => (p + 1) % csrActivities.length);
  };
  const prev = () => {
    setCsrDir(-1);
    setCsrIndex((p) => (p - 1 + csrActivities.length) % csrActivities.length);
  };

  // Autoplay
  useEffect(() => {
    if (csrPaused) return;
    const t = setTimeout(next, SLIDE_TIME);
    return () => clearTimeout(t);
  }, [csrIndex, csrPaused]);

  return (
    <>
      <section
        id="csr"
        className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
      >
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#142C3B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="CSR Activities"
            title="Caring For Our Community"
            description="Beyond manufacturing, we are committed to creating a positive impact on society, people and the environment."
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            onMouseEnter={() => setCsrPaused(true)}
            onMouseLeave={() => setCsrPaused(false)}
          >
            {/* MAIN SLIDER */}
            <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#142C3B] shadow-2xl sm:h-[480px] sm:rounded-3xl lg:h-[560px]">
              <AnimatePresence initial={false} custom={csrDir}>
                <motion.div
                  key={csrIndex}
                  custom={csrDir}
                  variants={{
                    enter: (d) => ({
                      x: d > 0 ? "100%" : "-100%",
                      opacity: 0.6,
                    }),
                    center: { x: 0, opacity: 1 },
                    exit: (d) => ({ x: d > 0 ? "-40%" : "40%", opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset }) => {
                    if (offset.x < -80) next();
                    else if (offset.x > 80) prev();
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <motion.img
                    src={csrActivities[csrIndex].image}
                    alt={csrActivities[csrIndex].title}
                    draggable={false}
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 7, ease: "easeOut" }}
                    className="h-full w-full select-none object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142C3B]/90 via-[#142C3B]/20 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Counter */}
              <div className="pointer-events-none absolute right-4 top-3 z-10 text-right text-white sm:right-10 sm:top-8">
                <span className="text-3xl font-black sm:text-5xl lg:text-7xl">
                  0{csrIndex + 1}
                </span>
                <span className="text-sm font-bold text-white/60 sm:text-lg">
                  {" "}
                  / 0{csrActivities.length}
                </span>
              </div>

              {/* Caption */}
              <div className="pointer-events-none absolute bottom-5 left-3 right-3 z-10 sm:bottom-10 sm:left-10 sm:right-auto sm:max-w-lg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={csrIndex}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:p-7"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#2D6F9F] px-3 py-1 text-xs font-bold">
                      <HeartHandshake size={14} />
                      {csrActivities[csrIndex].category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold sm:mt-3 sm:text-3xl">
                      {csrActivities[csrIndex].title}
                    </h3>
                    <p className="mt-2 hidden text-sm leading-7 text-blue-100/90 sm:block">
                      {csrActivities[csrIndex].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Arrows */}
              <button
                onClick={prev}
                aria-label="Previous"
                className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#2D6F9F] sm:left-3 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#2D6F9F] sm:right-3 sm:h-12 sm:w-12"
              >
                <ChevronRight size={22} />
              </button>

              {/* Progress bar */}
              <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-white/20">
                <motion.div
                  key={`${csrIndex}-${csrPaused}`}
                  initial={{ width: 0 }}
                  animate={{ width: csrPaused ? 0 : "100%" }}
                  transition={{
                    duration: csrPaused ? 0.3 : SLIDE_TIME / 1000,
                    ease: "linear",
                  }}
                  className="h-full bg-gradient-to-r from-[#2D6F9F] to-[#7FC1EA]"
                />
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-5 gap-2 sm:mt-5 sm:gap-5">
              {csrActivities.map((item, i) => (
                <motion.button
                  key={item.title}
                  onClick={() => goTo(i)}
                  whileHover={{ y: -5 }}
                  aria-label={item.title}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-lg transition-all duration-500 sm:rounded-xl ${
                    i === csrIndex
                      ? "ring-2 ring-[#2D6F9F] ring-offset-2 ring-offset-[#F3F7FA] sm:ring-4"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#142C3B]/90 to-transparent p-2 text-left text-[11px] font-semibold text-white sm:block">
                    {item.title}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Csr;
