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
import Brand1 from "../../assets/brand1.jpeg";
import Brand2 from "../../assets/brand2.jpeg";
import Brand3 from "../../assets/brand3.jpeg";
import Brand4 from "../../assets/brand4.jpeg";
import Brand5 from "../../assets/brand5.jpeg";
import Brand6 from "../../assets/brand6.jpeg";
import Vendor1 from "../../assets/vendor6.jpeg";
import Vendor2 from "../../assets/vendor6.jpeg";
import Vendor3 from "../../assets/vendor6.jpeg";
import Vendor4 from "../../assets/vendor6.jpeg";
import Vendor5 from "../../assets/vendor6.jpeg";
import Vendor6 from "../../assets/vendor6.jpeg";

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
  // TODO: এখানে আসল ৯ ও ১০ নম্বর ইমেজ বসান (এখন ডুপ্লিকেট)
  { name: "Sister Concern 9", slug: "gazaria-logistics", banner: SisImage02 },
  { name: "Sister Concern 10", slug: "prisma-textile", banner: SisImage06 },
];

export const products = [
  {
    title: "Woven Elastic",
    image: "https://www.nitex-bg.com/files/about/about2.jpg",
  },
  {
    title: "Knitted Elastic",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
  },
  {
    title: "Knitted Elastic 2",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
  },
  {
    title: "Knitted Elastic 3",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
  },
  {
    title: "Knitted Elastic 4",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
  },
  {
    title: "Knitted Elastic 5",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
  },
  {
    title: "Knitted Elastic 6",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
  },
  {
    title: "Jacquard Elastic",
    image:
      "https://static.wixstatic.com/media/1f6430_4cdf24693c2841df86c994d4a95e8a93~mv2.jpg/v1/fill/w_863%2Ch_575%2Cq_90%2Cenc_avif%2Cquality_auto/1f6430_4cdf24693c2841df86c994d4a95e8a93~mv2.jpg",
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
  { name: "Brand 1", logo: Brand1 },
  { name: "Brand 2", logo: Brand2 },
  { name: "Brand 3", logo: Brand3 },
  { name: "Brand 4", logo: Brand4 },
  { name: "Brand 5", logo: Brand5 },
  { name: "Brand 6", logo: Brand6 },
];

export const vendors = [
  { name: "Vendor 1", logo: Vendor1 },
  { name: "Vendor 2", logo: Vendor2 },
  { name: "Vendor 3", logo: Vendor3 },
  { name: "Vendor 4", logo: Vendor4 },
  { name: "Vendor 5", logo: Vendor5 },
  { name: "Vendor 6", logo: Vendor6 },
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
            className="max-h-full max-w-full object-contain grayscale transition duration-300 group-hover:grayscale-0"
          />
        </motion.div>
      ))}
    </div>
  </div>
);
