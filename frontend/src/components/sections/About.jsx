import { ArrowRight, CheckCircle2, Factory } from "lucide-react";
import Logo from "../../assets/logo2.webp";
import { motion } from "framer-motion";
import { products, aboutImages } from "./shared";

const About = () => {
  return (
    <>
      <section id="about" className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative pb-10"
          >
            <div className="grid grid-cols-6 gap-2 sm:gap-3">
              {aboutImages.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`${img.span} group overflow-hidden rounded-xl shadow-lg`}
                >
                  <img
                    src={img.src}
                    alt={`Factory image ${i + 1}`}
                    loading="lazy"
                    className="h-24 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-36"
                  />
                </motion.div>
              ))}
            </div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute bottom-0 right-0 sm:-right-6"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 rounded-xl border border-white/20 bg-[#2D6F9F]/80 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:px-5 sm:py-4"
              >
                <div className="relative shrink-0">
                  <motion.span
                    animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                  <img
                    className="relative h-9 w-9 rounded-full bg-white object-contain p-1 sm:h-10 sm:w-10"
                    src={Logo}
                    alt="Logo"
                  />
                </div>

                <div>
                  <p className="text-base font-bold leading-tight sm:text-lg">
                    Manufacturing
                  </p>
                  <p className="text-xs text-blue-100 sm:text-sm">
                    Excellence & Innovation
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-[#2D6F9F]">
              About Our Company
            </p>

            <h2 className="text-2xl font-bold leading-tight text-[#142C3B] sm:text-3xl lg:text-5xl">
              Building Quality Through Innovation & Experience
            </h2>

            <p className="mt-6 text-justify text-sm leading-7 text-gray-500 sm:text-base sm:leading-8 line-clamp-3">
              Gazaria Group Of Industries was established in the field of RMG
              accessories in the year of 2017. It is located in our own premises
              at Narayangonj near Dhaka, with modern state of art machinery. Our
              company has a professional design and development team,
              high-quality products, rich production experience, and strong
              comprehensive services. Our products follow the eco-friendly
              standard strictly of the brand. Our company is a professional
              modern enterprise which is owned with all kinds of advanced
              equipment. We are committed to delivering quality products with
              our valuable customers’ standards and maximum satisfaction.
              Sincerity First, Quality First, and Customer foremost is the basic
              principle of our company. Meanwhile, it is the enterprise’s life
              and the company’s footstone.
            </p>

            <p className="mt-4 text-justify text-sm leading-7 text-gray-500 sm:text-base sm:leading-8 line-clamp-2">
              To keep on improving our products quality and rising production
              capacity by introducing advance technology and motivated workforce
              in production process to achieve customer satisfaction. With the
              development of economic globalization, we constantly try to expand
              the scale of the company in order to meet the needs of global
              customers.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Commitment to product quality",
                "Modern manufacturing technology",
                "Customized product solutions",
                "Professional production management",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-[#2D6F9F]" size={21} />
                  <span className="text-sm font-medium text-[#142C3B]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ x: 7 }}
              className="mt-9 inline-flex items-center gap-3 font-bold text-[#2D6F9F]"
            >
              Discover More <ArrowRight size={19} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
