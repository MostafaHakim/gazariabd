import { motion } from "framer-motion";
import { products, stagger, SectionTitle, brands, vendors, LogoPanel } from "./shared";

const Partners = () => {
  return (
    <>
      <section id="partners" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Partners"
            title="Trusted By Brands, Backed By Partners"
            description="We work with leading brands and rely on dependable vendors to deliver consistent quality."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid overflow-hidden rounded-3xl border border-[#DCE9F1] lg:grid-cols-2"
          >
            <LogoPanel
              title="Brands We Work With"
              subtitle="Global and local brands that trust our products."
              items={brands}
              className="border-b border-[#DCE9F1] bg-[#F3F7FA] lg:border-b-0 lg:border-r"
            />

            <LogoPanel
              title="Our Trusted Vendors"
              subtitle="Suppliers who help us maintain quality and delivery."
              items={vendors}
              className="bg-white"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Partners;
