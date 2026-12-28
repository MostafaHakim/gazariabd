import { Award, BadgeCheck, ZoomIn, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificates, SectionTitle } from "./shared";

const Certificates = () => {
  // Certificate lightbox
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActiveCert(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section
        id="certificates"
        className="relative overflow-hidden bg-white py-16 md:py-24"
      >
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[#142C3B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Certificates"
            title="Certified For Quality & Trust"
            description="Our certifications reflect our commitment to quality, compliance and eco-friendly manufacturing standards."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4"
          >
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 50,
                    rotate: index % 2 === 0 ? -4 : 4,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    transition: { duration: 0.7, ease: "easeOut" },
                  },
                }}
                whileHover={{ y: -12, rotate: index % 2 === 0 ? 1.5 : -1.5 }}
                onClick={() => setActiveCert(cert)}
                className="group relative cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl border border-[#DCE9F1] bg-white p-2 shadow-md transition-all duration-500 group-hover:border-[#2D6F9F] group-hover:shadow-2xl sm:p-3">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#F3F7FA]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-[#142C3B]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="flex h-14 w-14 scale-50 items-center justify-center rounded-full bg-white text-[#2D6F9F] transition-transform duration-500 group-hover:scale-100">
                        <ZoomIn size={24} />
                      </span>
                    </div>

                    <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  </div>

                  <div className="mt-3 flex items-center justify-center gap-2 pb-1">
                    <BadgeCheck size={16} className="shrink-0 text-[#2D6F9F]" />
                    <h3 className="text-xs font-bold text-[#142C3B] sm:text-sm">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <motion.span
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  className="absolute -right-1 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#2D6F9F] text-white shadow-lg transition-colors duration-500 group-hover:bg-[#142C3B] sm:-right-2 sm:h-10 sm:w-10"
                >
                  <Award size={18} />
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {activeCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142C3B]/90 p-3 backdrop-blur-sm sm:p-4"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 250 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] max-w-3xl rounded-2xl bg-white p-3 shadow-2xl"
              >
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
                />
                <p className="mt-3 text-center font-bold text-[#142C3B]">
                  {activeCert.title}
                </p>

                <button
                  onClick={() => setActiveCert(null)}
                  className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#2D6F9F] text-white shadow-lg transition hover:rotate-90 hover:bg-[#142C3B]"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
};

export default Certificates;
