import SisImage01 from "../../assets/sis01.webp";
import SisImage02 from "../../assets/sis02.webp";
import SisImage03 from "../../assets/sis03.webp";
import SisImage04 from "../../assets/sis04.webp";
import SisImage05 from "../../assets/sis05.webp";
import SisImage06 from "../../assets/sis06.webp";
import SisImage07 from "../../assets/sis07.webp";
import SisImage08 from "../../assets/sis08.webp";
import Cer1 from "../../assets/cer1.webp";
import Cer2 from "../../assets/cer2.webp";
import Cer4 from "../../assets/cer5.png";
import Crs1 from "../../assets/crs1.webp";
import Crs2 from "../../assets/crs2.webp";
import Crs3 from "../../assets/crs3.webp";
import Crs4 from "../../assets/crs4.webp";
import Crs5 from "../../assets/crs5.webp";
import { Factory, Layers3, ShieldCheck, Truck, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const MotionLink = motion.create(Link);

export const certificates = [
  { title: "Global Recycled Standard (GRS) Scope Certificate", image: Cer1 },
  {
    title: "OEKO-TEX® Standard 100 (Class I – Safe for Baby Articles)",
    image: Cer2,
  },
  { title: "Certificate of Registration – ISO 9001:2015", image: Cer4 },
];

export const sisterBanners = [
  {
    name: "Gazaria Accessories Limited",
    slug: "gazaria-accessories",
    banner: SisImage01,
  },
  { name: "Gazaria Logistics", slug: "gazaria-logistics", banner: SisImage02 },
  { name: "MegaBox Limited", slug: "megabox", banner: SisImage03 },
  { name: "Gazaria Fashion Ltd", slug: "gazaria-fashion", banner: SisImage04 },
  {
    name: "Gazaria Elastic Industries",
    slug: "gazaria-elastic",
    banner: SisImage05,
  },
  { name: "Prisma Textile Ltd", slug: "prisma-textile", banner: SisImage06 },
  { name: "Renova Fashion Ltd", slug: "renova-fashion", banner: SisImage07 },
  {
    name: "Gazaria Yarn Dyeing",
    slug: "gazaria-yarn-dyeing",
    banner: SisImage08,
  },
];

export const products = [
  {
    title: "Woven Elastic",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798718419/WhatsApp_Image_2026-12-31_at_4.30.00_PM.jpg",
  },
  {
    title: "Jacquard Elastic",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798609577/jacquard-Elastic-300x300.jpg",
  },
  {
    title: "Woven Elastic",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798609822/woven_elastic.jpg",
  },
  {
    title: "Drawstring",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798609957/images.jpg",
  },
  {
    title: "Packaging-boxes",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798610086/images_1.jpg",
  },
  {
    title: "Printed Gum Tape",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798610177/gum-tape.webp",
  },
  {
    title: "Plen Elastic",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798610289/images_2.jpg",
  },
  {
    title: "Poly Bags",
    image:
      "https://res.cloudinary.com/n6kyfenu/image/upload/v1798718418/WhatsApp_Image_2026-12-31_at_4.30.05_PM.jpg",
  },
];

export const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Strict quality control at every stage of production.",
  },
  {
    icon: Settings,
    title: "Modern Technology",
    desc: "Advanced machinery for consistent product quality.",
  },
  {
    icon: Factory,
    title: "Manufacturing Expertise",
    desc: "Professional production processes and skilled teams.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    desc: "Committed to dependable service and timely delivery.",
  },
];

export const capabilities = [
  {
    icon: Layers3,
    title: "Knitting & Weaving",
    desc: "Precision elastic fabric manufacturing.",
  },
  {
    icon: Factory,
    title: "Elastic Production",
    desc: "Advanced production processes.",
  },
  {
    icon: Settings,
    title: "Dyeing & Finishing",
    desc: "Color consistency and finishing solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control",
    desc: "Quality inspection at every stage.",
  },
];

export const aboutImages = [
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798354781/gazariabd/q09rojlxkgkw2d7mmczw.jpg",
    span: "col-span-3",
  },
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798354630/gazariabd/vdxnwjkird0yflhjiixb.jpg",
    span: "col-span-3",
  },
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798369169/gazariabd/xqhz0qp8bnz3srrowrgb.jpg",
    span: "col-span-2",
  },
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798369318/gazariabd/d3tlskdomh9skvlplf2i.jpg",
    span: "col-span-2",
  },
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798369256/gazariabd/e7opzjrsccy2mfpi3jh3.jpg",
    span: "col-span-2",
  },
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798369482/gazariabd/rjjuzwodk4x67thw7aqg.jpg",
    span: "col-span-3",
  },
  {
    src: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798369540/gazariabd/ihxdamycimdonrb4xeux.jpg",
    span: "col-span-3",
  },
];

export const csrActivities = [
  {
    title: "Free Medical Camp",
    category: "Healthcare",
    desc: "Providing free health checkups and medicine to local community people.",
    image: Crs1,
  },
  {
    title: "Winter Clothes Distribution",
    category: "Social Welfare",
    desc: "Distributing warm clothes to underprivileged families every winter.",
    image: Crs2,
  },
  {
    title: "Education Support",
    category: "Education",
    desc: "Supporting students with books, uniforms and scholarships.",
    image: Crs3,
  },
  {
    title: "Tree Plantation Program",
    category: "Environment",
    desc: "Planting trees around our factory and community for a greener future.",
    image: Crs4,
  },
  {
    title: "Eid Gift For Workers",
    category: "Employee Care",
    desc: "Celebrating festivals together with our workers and their families.",
    image: Crs5,
  },
];

export const SLIDE_TIME = 5000; // ms

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export const SectionTitle = ({ subtitle, title, description }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
  >
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#2D6F9F] sm:text-sm">
      {subtitle}
    </p>

    <h2 className="text-2xl font-bold leading-tight text-[#142C3B] sm:text-3xl md:text-4xl">
      {title}
    </h2>

    <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#2D6F9F]" />

    <p className="text-sm leading-7 text-gray-500 sm:text-base">
      {description}
    </p>
  </motion.div>
);

export const brands = [
  {
    name: "Brand 1",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720405/brand4.webp",
  },
  {
    name: "Brand 2",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720403/brand1.webp",
  },
  {
    name: "Brand 3",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720407/brand7.webp",
  },
  {
    name: "Brand 4",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720404/brand2.webp",
  },
  {
    name: "Brand 5",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720406/brand6.webp",
  },
  {
    name: "Brand 6",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720406/brand5.webp",
  },
];

export const vendors = [
  {
    name: "Vendor 1",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720111/Gemini_Generated_Image_8.jpg",
  },
  {
    name: "Vendor 2",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720109/Gemini_Generated_Image_10.jpg",
  },
  {
    name: "Vendor 3",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720109/Gemini_Generated_Image_9.jpg",
  },
  {
    name: "Vendor 4",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720110/Gemini_Generated_Image_e1c2043ba2fd078a.jpg",
  },
  {
    name: "Vendor 5",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720273/Gemini_Generated_Image_13.jpg",
  },
  {
    name: "Vendor 6",
    logo: "https://res.cloudinary.com/n6kyfenu/image/upload/v1798720273/Gemini_Generated_Image_13.jpg",
  },
];

export const LogoPanel = ({ title, subtitle, items, className }) => (
  <div className={`p-6 sm:p-10 ${className}`}>
    <h3 className="text-xl font-bold text-[#142C3B] sm:text-2xl">{title}</h3>
    <p className="mt-1 text-sm text-gray-500">{subtitle}</p>

    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {items.map((item) => (
        <motion.div
          key={item.name}
          variants={fadeUp}
          className="group flex h-20 items-center justify-center rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:h-24"
        >
          <img
            src={item.logo}
            alt={item.name}
            loading="lazy"
            className="max-h-full max-w-full object-contain  transition duration-300 "
          />
        </motion.div>
      ))}
    </div>
  </div>
);
