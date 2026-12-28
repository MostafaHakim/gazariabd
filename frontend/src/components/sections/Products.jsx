import { motion } from "framer-motion";
import { products, SectionTitle } from "./shared";

const Products = () => {
  return (
    <>
      <section
        id="products"
        className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
      >
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#142C3B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Products"
            title="Quality Products for Every Application"
            description="Explore our range of elastic and textile products designed for quality, flexibility and durability."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="grid grid-cols-2 items-start gap-3 sm:gap-6 lg:grid-cols-4"
          >
            {products.slice(0, 8).map((product, index) => (
              <motion.div
                key={`${product.title}-${index}`}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 60,
                    scale: 0.9,
                    rotate: index % 2 === 0 ? -3 : 3,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotate: 0,
                    transition: { duration: 0.7, ease: "easeOut" },
                  },
                }}
                whileHover={{ y: -12 }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-500 hover:shadow-2xl ${
                  index % 2 === 1 ? "lg:mt-8" : ""
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:rotate-2 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#142C3B]/90 via-[#142C3B]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#2D6F9F] sm:left-4 sm:top-4 sm:h-9 sm:w-9">
                    0{index + 1}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    <div className="mb-2 h-[3px] w-8 rounded-full bg-[#2D6F9F] transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
                    <h3 className="text-sm font-bold text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-lg">
                      {product.title}
                    </h3>
                  </div>

                  <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Products;
