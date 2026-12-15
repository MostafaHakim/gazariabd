import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  Search,
  SlidersHorizontal,
  X,
  Factory,
  ShieldCheck,
  Ruler,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Woven Elastic",
    category: "Woven",
    subtitle: "Strong, Durable & High Performance",
    description:
      "Premium woven elastic tapes designed for durability, stability and excellent recovery. Suitable for garments, underwear, sportswear and industrial applications.",
    image: "https://www.nitex-bg.com/files/about/about2.jpg",
    applications: ["Garments", "Underwear", "Sportswear", "Workwear"],
    features: [
      "Excellent dimensional stability",
      "High tensile strength",
      "Long-lasting elasticity",
      "Custom widths and colors",
    ],
  },
  {
    id: 2,
    name: "Knitted Elastic",
    category: "Knitted",
    subtitle: "Soft, Flexible & Comfortable",
    description:
      "Comfortable knitted elastic tapes with excellent flexibility and softness. Ideal for products requiring stretch, comfort and consistent performance.",
    image:
      "https://www.cnelasticband.com/cdn/shop/files/960d31dc159bd21df3667ad762458aeb.png?v=1652834826&width=1920",
    applications: ["Underwear", "Babywear", "Sportswear", "Fashion"],
    features: [
      "Soft and smooth texture",
      "Flexible construction",
      "Comfortable wearing experience",
      "Multiple design options",
    ],
  },
  {
    id: 3,
    name: "Jacquard Elastic",
    category: "Jacquard",
    subtitle: "Customized Design & Branding",
    description:
      "Custom-designed jacquard elastic tapes featuring woven patterns, logos and branding. A perfect solution for premium apparel and fashion products.",
    image:
      "https://static.wixstatic.com/media/1f6430_4cdf24693c2841df86c994d4a95e8a93~mv2.jpg/v1/fill/w_863%2Ch_575%2Cq_90%2Cenc_avif%2Cquality_auto/1f6430_4cdf24693c2841df86c994d4a95e8a93~mv2.jpg",
    applications: ["Fashion", "Underwear", "Sportswear", "Branding"],
    features: [
      "Customized logo weaving",
      "Premium appearance",
      "Multiple color combinations",
      "Unique pattern development",
    ],
  },
  {
    id: 4,
    name: "Printed Elastic",
    category: "Printed",
    subtitle: "Creative Prints & Custom Patterns",
    description:
      "Versatile printed elastic tapes with customized colors, patterns and branding options for fashion and garment applications.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200",
    applications: ["Fashion", "Garments", "Sportswear", "Accessories"],
    features: [
      "Custom print options",
      "Multiple color choices",
      "Attractive designs",
      "Flexible applications",
    ],
  },
  {
    id: 5,
    name: "Plush Elastic",
    category: "Special",
    subtitle: "Extra Soft & Skin Friendly",
    description:
      "Soft plush elastic tapes developed for applications where comfort and gentle contact with skin are important.",
    image:
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=1200",
    applications: ["Underwear", "Lingerie", "Babywear", "Fashion"],
    features: [
      "Soft brushed surface",
      "Comfortable texture",
      "Flexible stretch",
      "Suitable for premium garments",
    ],
  },
  {
    id: 6,
    name: "Special Elastic",
    category: "Special",
    subtitle: "Customized Textile Solutions",
    description:
      "Specialized elastic tape solutions developed according to customer specifications, design requirements and end-use applications.",
    image:
      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1200",
    applications: ["Industrial", "Medical textiles", "Garments", "Custom"],
    features: [
      "Custom specifications",
      "Application-based development",
      "Flexible production options",
      "Quality-focused manufacturing",
    ],
  },
];

const categories = [
  "All Products",
  "Woven",
  "Knitted",
  "Jacquard",
  "Printed",
  "Special",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  return (
    <main className="bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#142C3B] py-24 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://www.myohoelastics.com/img/banner-4.jpg"
            alt="Elastic manufacturing"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#142C3B] via-[#142C3B]/95 to-[#142C3B]/60" />

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[4px] text-[#5BB9F0]"
            >
              <span className="h-[2px] w-10 bg-[#5BB9F0]" />
              Our Products
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl"
            >
              Engineered for
              <span className="block text-[#5BB9F0]">
                Stretch & Performance.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg"
            >
              Discover our comprehensive range of elastic products, manufactured
              with precision, quality and innovation to meet modern textile
              industry requirements.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="#product-list"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#2D6F9F] px-8 py-4 font-semibold text-white transition hover:bg-[#235A82]"
            >
              Explore Our Products
              <ArrowRight size={19} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-[#2D6F9F]">
              Product Excellence
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#142C3B] md:text-4xl">
              Quality Elastic Solutions for Every Industry
            </h2>

            <div className="my-6 h-1 w-16 rounded-full bg-[#2D6F9F]" />

            <p className="leading-8 text-gray-500">
              We offer a diverse range of elastic products designed to support
              the evolving requirements of garment, textile and fashion
              manufacturers.
            </p>

            <p className="mt-4 leading-8 text-gray-500">
              From standard elastic tapes to customized designs, our focus
              remains on product consistency, flexibility and customer
              satisfaction.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#2D6F9F]" size={28} />
                <span className="text-sm font-semibold text-[#142C3B]">
                  Quality Focused
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Factory className="text-[#2D6F9F]" size={28} />
                <span className="text-sm font-semibold text-[#142C3B]">
                  Modern Production
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://catalog.wlimg.com/1/156065/full-images/our-infrastructure-3881270.jpg"
              alt="Elastic product manufacturing"
              className="h-[380px] w-full rounded-2xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 -left-5 rounded-xl bg-[#2D6F9F] p-6 text-white shadow-xl">
              <Layers3 size={30} />
              <p className="mt-3 text-lg font-bold">Product Solutions</p>
              <p className="text-sm text-blue-100">Designed for Performance</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section id="product-list" className="bg-[#F3F7FA] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#2D6F9F]">
              Our Collection
            </p>

            <h2 className="text-3xl font-bold text-[#142C3B] md:text-4xl">
              Explore Our Product Range
            </h2>

            <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#2D6F9F]" />

            <p className="mx-auto max-w-2xl leading-7 text-gray-500">
              Explore our collection of elastic products and find the right
              solution for your manufacturing needs.
            </p>
          </motion.div>

          {/* FILTER AND SEARCH */}
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "bg-[#142C3B] text-white shadow-lg"
                      : "bg-white text-gray-600 hover:bg-[#DCE9F1] hover:text-[#142C3B]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={19}
              />

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-[#DCE9F1] bg-white py-3 pl-12 pr-5 text-sm outline-none transition focus:border-[#2D6F9F]"
              />
            </div>
          </div>

          {/* PRODUCTS GRID */}
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div
                key={activeCategory + search}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -8 }}
                    className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#142C3B]/70 to-transparent" />

                      <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#142C3B]">
                        {product.category}
                      </span>

                      <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2D6F9F]">
                        <Layers3 size={20} />
                      </span>
                    </div>

                    <div className="p-7">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#2D6F9F]">
                        {product.subtitle}
                      </p>

                      <h3 className="mt-3 text-xl font-bold text-[#142C3B]">
                        {product.name}
                      </h3>

                      <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                        {product.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#2D6F9F] transition hover:gap-4"
                        >
                          View Details
                          <ArrowRight size={17} />
                        </button>

                        <a
                          href={`mailto:info@company.com?subject=${encodeURIComponent(
                            `Enquiry for ${product.name}`,
                          )}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3F9] text-[#2D6F9F] transition hover:bg-[#2D6F9F] hover:text-white"
                          aria-label={`Enquire about ${product.name}`}
                        >
                          <ArrowUpRight size={19} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="rounded-2xl bg-white py-20 text-center">
                <Search className="mx-auto mb-4 text-gray-300" size={40} />
                <h3 className="text-xl font-bold text-[#142C3B]">
                  No Products Found
                </h3>
                <p className="mt-2 text-gray-500">
                  Try another product name or category.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All Products");
                  }}
                  className="mt-6 rounded-full bg-[#2D6F9F] px-6 py-3 text-sm font-semibold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* PRODUCT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1D28]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#142C3B] shadow-lg"
                aria-label="Close product details"
              >
                <X size={20} />
              </button>

              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-64 w-full object-cover sm:h-80"
              />

              <div className="p-7 sm:p-10">
                <p className="text-sm font-bold uppercase tracking-wider text-[#2D6F9F]">
                  {selectedProduct.category} Elastic
                </p>

                <h2 className="mt-2 text-3xl font-bold text-[#142C3B]">
                  {selectedProduct.name}
                </h2>

                <p className="mt-4 leading-8 text-gray-500">
                  {selectedProduct.description}
                </p>

                <h3 className="mb-4 mt-8 font-bold text-[#142C3B]">
                  Key Features
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedProduct.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-[#2D6F9F]"
                      />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <h3 className="mb-4 mt-8 font-bold text-[#142C3B]">
                  Applications
                </h3>

                <div className="flex flex-wrap gap-2">
                  {selectedProduct.applications.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#EAF3F9] px-4 py-2 text-sm font-medium text-[#2D6F9F]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={`mailto:info@company.com?subject=${encodeURIComponent(
                    `Enquiry for ${selectedProduct.name}`,
                  )}`}
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#2D6F9F] px-7 py-4 font-semibold text-white transition hover:bg-[#235A82]"
                >
                  Request Product Information
                  <ArrowUpRight size={19} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUSTOM SOLUTION CTA */}
      <section className="relative overflow-hidden bg-[#142C3B] py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[50px] border-white/5" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Ruler className="mx-auto mb-6 text-[#5BB9F0]" size={45} />

          <p className="font-bold uppercase tracking-[3px] text-[#5BB9F0]">
            Customized Solutions
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">
            Looking for a Custom Elastic Product?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
            Share your product specifications, design requirements and
            application needs. Our team can help you explore suitable elastic
            manufacturing solutions.
          </p>

          <a
            href="/#contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#2D6F9F] px-8 py-4 font-semibold text-white transition hover:bg-[#235A82]"
          >
            Discuss Your Requirements
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Products;
