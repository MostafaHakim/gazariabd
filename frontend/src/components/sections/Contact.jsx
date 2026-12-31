import { ArrowUpRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const Contact = () => {
  return (
    <>
      <section id="contact" className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-[#EAF3F9]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-5xl px-6 text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#2D6F9F] shadow">
            <Phone size={30} />
          </div>

          <p className="text-sm font-bold uppercase tracking-[3px] text-[#2D6F9F]">
            Let's Work Together
          </p>

          <h2 className="mt-5 text-2xl font-bold leading-tight text-[#142C3B] sm:text-3xl md:text-5xl">
            Looking for a Reliable Elastic Manufacturing Partner?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            Tell us about your requirements. Our team is ready to discuss your
            product specifications and provide a suitable manufacturing
            solution.
          </p>

          {/* TODO: আসল ইমেইল বসান */}
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#2D6F9F] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-8 sm:py-4"
          >
            Request a Quote <ArrowUpRight size={19} />
          </motion.a>
        </motion.div>
      </section>
    </>
  );
};

export default Contact;
