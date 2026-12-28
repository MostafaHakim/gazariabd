import { Target, Eye } from "lucide-react";
import Logo from "../../assets/logo2.webp";
import { motion } from "framer-motion";
import { SectionTitle } from "./shared";

const MissionVision = () => {
  return (
    <>
      <section
        id="mission"
        className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2D6F9F]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Mission & Vision"
            title="Driven By Purpose, Guided By Vision"
            description="Our goals define who we are and where we are heading as a trusted name in the RMG accessories industry."
          />

          <div className="relative grid gap-6 md:gap-8 lg:grid-cols-2">
            {/* Center logo (desktop only) */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
              className="absolute left-1/2 top-1/2 z-10 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#F3F7FA] bg-[#2D6F9F] text-white shadow-xl lg:flex"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-1 rounded-full border border-dashed border-white/50"
              />
              <img
                src={Logo}
                alt=""
                className="h-10 w-10 rounded-full bg-white object-contain p-1"
              />
            </motion.div>

            {/* MISSION */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg transition-shadow duration-500 hover:shadow-2xl sm:p-10 md:p-14"
            >
              <Target
                size={220}
                className="absolute -bottom-10 -right-10 text-[#2D6F9F]/5 transition-all duration-700 group-hover:rotate-12 group-hover:scale-110 group-hover:text-[#2D6F9F]/10"
              />
              <span className="absolute left-0 top-0 h-1.5 w-0 bg-gradient-to-r from-[#2D6F9F] to-[#7FC1EA] transition-all duration-700 group-hover:w-full" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F3FA] text-[#2D6F9F] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#2D6F9F] group-hover:text-white sm:h-16 sm:w-16">
                  <Target size={28} />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[3px] text-[#2D6F9F] sm:mt-8">
                  Our Mission
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#142C3B] sm:text-2xl md:text-3xl">
                  Quality Products, Satisfied Customers
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-500 sm:mt-5 sm:text-base sm:leading-8">
                  To keep on improving our product quality and raising
                  production capacity by introducing advanced technology and a
                  motivated workforce, so that we can achieve complete customer
                  satisfaction with sincerity and commitment.
                </p>
              </div>
            </motion.div>

            {/* VISION */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl bg-[#142C3B] p-6 text-white shadow-lg transition-shadow duration-500 hover:shadow-2xl sm:p-10 md:p-14"
            >
              <Eye
                size={220}
                className="absolute -bottom-10 -right-10 text-white/5 transition-all duration-700 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-white/10"
              />
              <span className="absolute left-0 top-0 h-1.5 w-0 bg-gradient-to-r from-[#7FC1EA] to-[#2D6F9F] transition-all duration-700 group-hover:w-full" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#7FC1EA] transition-all duration-500 group-hover:-rotate-6 group-hover:bg-[#7FC1EA] group-hover:text-[#142C3B] sm:h-16 sm:w-16">
                  <Eye size={28} />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA] sm:mt-8">
                  Our Vision
                </p>
                <h3 className="mt-3 text-xl font-bold sm:text-2xl md:text-3xl">
                  A Global Name In Elastic Manufacturing
                </h3>
                <p className="mt-4 text-sm leading-7 text-blue-100/70 sm:mt-5 sm:text-base sm:leading-8">
                  To expand the scale of our company with the development of
                  economic globalization, and to become a trusted manufacturing
                  partner that meets the needs of customers all over the world.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MissionVision;
