import { motion } from "framer-motion";
import { features, fadeUp, stagger } from "./shared";

const WhyChooseUs = () => {
  return (
    <>
      <section className="bg-[#142C3B] py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA] sm:text-sm">
              Why Choose Us
            </p>
            <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
              Your Trusted Manufacturing Partner
            </h2>
            <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#7FC1EA]" />
            <p className="text-sm leading-7 text-blue-100/70 sm:text-base">
              Our approach combines manufacturing expertise, product quality and
              customer-focused service.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group border-b border-white/10 p-6 transition-colors duration-300 last:border-b-0 hover:bg-white/5 sm:p-8 sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(-n+2)]:border-b sm:[&:nth-child(n+3)]:border-b-0 sm:border-r lg:border-b-0 lg:border-r lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:last:border-r-0"
              >
                <div className="flex items-center justify-between">
                  <item.icon
                    size={32}
                    className="text-[#5BB9F0] transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-sm font-semibold text-white/30">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold sm:mt-8">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
