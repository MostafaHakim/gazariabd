import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { MotionLink, sisterBanners, SectionTitle } from "./shared";

const SisterConcern = () => {
  return (
    <>
      <section id="sister-concern" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Sister Concern"
            title="Growing Together With Our Group"
            description="Our sister concerns work together to deliver complete solutions with the same commitment to quality and trust."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5"
          >
            {sisterBanners.map((item) => {
              const Card = item.slug ? MotionLink : motion.div;
              const linkProps = item.slug
                ? {
                    to: `/concerns/${item.slug}`,
                    "aria-label": `${item.name} - view details`,
                  }
                : {};

              return (
                <Card
                  key={item.name}
                  {...linkProps}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.95 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.6, ease: "easeOut" },
                    },
                  }}
                  whileHover={{ y: -6 }}
                  className={`group relative block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F] ${
                    item.slug ? "cursor-pointer" : ""
                  }`}
                >
                  <img
                    src={item.banner}
                    alt={item.name}
                    loading="lazy"
                    className="h-24 w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:h-32 lg:h-36"
                  />

                  {item.slug && (
                    <>
                      {/* সবসময় দেখা যাওয়া ছোট তীর (মোবাইলে হোভার নেই) */}
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#EAF3F9] text-[#2D6F9F] transition group-hover:bg-[#2D6F9F] group-hover:text-white"
                      >
                        <ArrowUpRight size={14} />
                      </span>

                      {/* হোভারে নিচ থেকে উঠে আসা লেখা */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-[#142C3B] to-[#142C3B]/80 py-1.5 text-center text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0"
                      >
                        View details
                      </span>
                    </>
                  )}
                </Card>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default SisterConcern;
