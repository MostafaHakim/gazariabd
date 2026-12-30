import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// src-এ আপনার ছবির path বা URL দিন। খালি থাকলে রঙিন বক্স দেখাবে।
const PHOTOS = [
  {
    id: 1,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798607441/WhatsApp_Image_2026-12-21_at_5.09.28_PM.jpg",
    title: "Main production floor",
    category: "Factory",
    big: true,
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798607441/WhatsApp_Image_2026-12-21_at_5.09.28_PM.jpg",
    title: "Finished products",
    category: "Products",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798607607/WhatsApp_Image_2026-12-29_at_5.08.37_PM_1.jpg",
    title: "Quality check",
    category: "Factory",
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798607607/WhatsApp_Image_2026-12-29_at_5.08.37_PM.jpg",
    title: "Annual gathering",
    category: "Events",
  },
  {
    id: 5,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798607607/WhatsApp_Image_2026-12-29_at_5.08.38_PM.jpg",
    title: "Product range",
    category: "Products",
  },
  {
    id: 6,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798607605/WhatsApp_Image_2026-12-29_at_5.08.36_PM.jpg",
    title: "Training session",
    category: "Events",
    big: true,
  },
  {
    id: 7,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798369482/gazariabd/rjjuzwodk4x67thw7aqg.jpg",
    title: "Warehouse",
    category: "Factory",
  },
  {
    id: 8,
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798352724/gazariabd/rotkl7jlv8oacgewu0lw.jpg",
    title: "Packaging",
    category: "Products",
  },
];

const FILTERS = ["All", "Factory", "Products", "Events"];

const Picture = ({ photo, className }) =>
  photo.src ? (
    <img
      src={photo.src}
      alt={photo.title}
      loading="lazy"
      className={className}
    />
  ) : (
    <div
      role="img"
      aria-label={photo.title}
      className={`bg-linear-to-br from-[#DCE9F1] to-[#8FB6CF] ${className}`}
    />
  );

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(null);

  const list = PHOTOS.filter((p) => filter === "All" || p.category === filter);
  const current = index === null ? null : list[index];

  const step = (n) => setIndex((i) => (i + n + list.length) % list.length);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, list.length]);

  const arrowClass =
    "rounded-full bg-white/10 p-3 text-white hover:bg-white/25";

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <header className="flex flex-col gap-6 border-b border-[#DCE9F1] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-[#1F3544] md:text-5xl">
            Gallery
          </h1>
          <p className="mt-3 max-w-md text-[#5B7282]">
            A look inside our factory, products and events.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                filter === f
                  ? "bg-[#2D6F9F] text-white"
                  : "text-[#5B7282] hover:bg-[#F1F7FB]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <motion.div
        layout
        className="mt-8 grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {list.map((photo, i) => (
            <motion.button
              layout
              key={photo.id}
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`group relative overflow-hidden rounded-xl text-left ${
                photo.big ? "col-span-2 row-span-2" : ""
              }`}
            >
              <Picture
                photo={photo}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#1F3544]/90 to-transparent p-3 pt-10 text-sm font-semibold text-white">
                {photo.title}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#0F1F2B]/95 p-4"
          >
            <button
              type="button"
              onClick={() => setIndex(null)}
              aria-label="Close"
              className={`absolute right-4 top-4 ${arrowClass}`}
            >
              <X size={22} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl"
            >
              <Picture
                photo={current}
                className="h-[65vh] w-full rounded-lg object-contain"
              />
              <div className="mt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className={arrowClass}
                >
                  <ChevronLeft size={22} />
                </button>
                <p className="text-center text-white">{current.title}</p>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className={arrowClass}
                >
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
