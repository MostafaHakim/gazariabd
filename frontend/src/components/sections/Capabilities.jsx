import { motion } from "framer-motion";
import { capabilities } from "./shared";

const Capabilities = () => {
  return (
    <>
      <section
        id="services"
        className="relative overflow-hidden bg-[#142C3B] py-16 text-white md:py-24"
      >
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#2D6F9F]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#2D6F9F]/20 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-14 max-w-2xl text-center md:mb-20"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA] sm:text-sm">
              Our Capabilities
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl md:text-5xl">
              Manufacturing Excellence
            </h2>
            <p className="mt-5 text-sm leading-7 text-blue-100/70 sm:text-base sm:leading-8">
              Integrated production capabilities to support the complete textile
              elastic manufacturing process.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Desktop horizontal line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{ originX: 0 }}
              className="absolute left-0 right-0 top-8 hidden h-[2px] bg-gradient-to-r from-[#2D6F9F] via-[#7FC1EA] to-[#2D6F9F] lg:block"
            />

            {/* Mobile vertical line (আইকনের কেন্দ্রে) */}
            <div className="absolute bottom-0 left-8 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#2D6F9F] to-transparent lg:hidden" />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.25 } },
              }}
              className="grid gap-10 lg:grid-cols-4 lg:gap-8"
            >
              {capabilities.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: "easeOut" },
                    },
                  }}
                  className="group relative flex gap-5 lg:block lg:gap-0"
                >
                  <div className="relative z-10 shrink-0">
                    <motion.span
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeOut",
                        delay: index * 0.4,
                      }}
                      className="absolute inset-0 rounded-full bg-[#2D6F9F]"
                    />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#7FC1EA] bg-[#142C3B] text-[#7FC1EA] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#2D6F9F] group-hover:text-white">
                      <item.icon size={26} />
                    </div>
                  </div>

                  <div className="min-w-0 lg:mt-8">
                    <span className="text-xs font-bold tracking-[3px] text-[#7FC1EA]">
                      STEP 0{index + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-blue-100/70">
                      {item.desc}
                    </p>

                    <span className="mt-4 block h-[2px] w-8 bg-[#2D6F9F] transition-all duration-500 group-hover:w-full group-hover:bg-[#7FC1EA]" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Capabilities;
