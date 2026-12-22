// import SisImage01 from "../assets/sis01.webp";
// import SisImage02 from "../assets/sis02.webp";
// import SisImage03 from "../assets/sis03.webp";
// import SisImage04 from "../assets/sis04.webp";
// import SisImage05 from "../assets/sis05.webp";
// import SisImage06 from "../assets/sis06.webp";
// import SisImage07 from "../assets/sis07.webp";
// import SisImage08 from "../assets/sis08.webp";
// import Cer1 from "../assets/cer1.webp";
// import Cer2 from "../assets/cer2.webp";
// import Cer3 from "../assets/cer3.webp";
// import Cer4 from "../assets/cer4.webp";
// import Crs1 from "../assets/crs1.webp";
// import Crs2 from "../assets/crs2.webp";
// import Crs3 from "../assets/crs3.webp";
// import Crs4 from "../assets/crs4.webp";
// import Crs5 from "../assets/crs5.webp";

// import {
//   ArrowRight,
//   ArrowUpRight,
//   CheckCircle2,
//   Factory,
//   Layers3,
//   ShieldCheck,
//   Truck,
//   Award,
//   Settings,
//   Phone,
//   Target,
//   Eye,
//   BadgeCheck,
//   ZoomIn,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   HeartHandshake,
// } from "lucide-react";

// import Hero from "../assets/hero.webp";
// import Logo from "../assets/logo2.webp";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";

// /* ============================================================
//    DATA
// ============================================================ */

// const MotionLink = motion.create(Link);

// const certificates = [
//   { title: "Certificate One", image: Cer1 },
//   { title: "Certificate Two", image: Cer2 },
//   { title: "Certificate Three", image: Cer3 },
//   { title: "Certificate Four", image: Cer4 },
// ];

// // Row 1 (3) / Row 2 (5) / Row 3 (2)
// const sisterBanners = [
//   { name: "Gazaria Accessories Limited", slug: "gazaria-accessories", banner: SisImage01, span: "lg:col-span-2" },
//   { name: "Gazaria Logistics", slug: "gazaria-logistics", banner: SisImage02, span: "lg:col-span-2" },
//   { name: "MegaBox Limited", slug: "megabox", banner: SisImage03, span: "lg:col-span-2" },
//   { name: "Gazaria Fashion Ltd", slug: "gazaria-fashion", banner: SisImage04, span: "lg:col-span-1" },
//   { name: "Gazaria Elastic Industries", slug: "gazaria-elastic", banner: SisImage05, span: "lg:col-span-1" },
//   { name: "Prisma Textile Ltd", slug: "prisma-textile", banner: SisImage06, span: "lg:col-span-1" },
//   { name: "Renova Fashion Ltd", slug: "renova-fashion", banner: SisImage07, span: "lg:col-span-1" },
//   { name: "Gazaria Yarn Dyeing", slug: "gazaria-yarn-dyeing", banner: SisImage08, span: "lg:col-span-1" },
//   // TODO: এখানে আসল ৯ ও ১০ নম্বর ইমেজ বসান (এখন ডুপ্লিকেট)
//   { name: "Sister Concern 9", banner: SisImage02, span: "lg:col-span-3" },
//   { name: "Sister Concern 10", banner: SisImage06, span: "lg:col-span-3" },
// ];

// // TODO: আসল প্রোডাক্টের নাম ও ইমেজ বসান (এখন ডামি/ডুপ্লিকেট)
// const products = [
//   {
//     title: "Woven Elastic",
//     image: "https://www.nitex-bg.com/files/about/about2.jpg",
//   },
//   {
//     title: "Knitted Elastic",
//     image:
//       "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
//   },
//   {
//     title: "Knitted Elastic 2",
//     image:
//       "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
//   },
//   {
//     title: "Knitted Elastic 3",
//     image:
//       "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
//   },
//   {
//     title: "Knitted Elastic 4",
//     image:
//       "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
//   },
//   {
//     title: "Knitted Elastic 5",
//     image:
//       "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
//   },
//   {
//     title: "Knitted Elastic 6",
//     image:
//       "https://5.imimg.com/data5/SELLER/Default/2024/1/381890518/QK/XX/YN/15825814/colored-knitted-elastic-1000x1000.jpg",
//   },
//   {
//     title: "Jacquard Elastic",
//     image:
//       "https://static.wixstatic.com/media/1f6430_4cdf24693c2841df86c994d4a95e8a93~mv2.jpg/v1/fill/w_863%2Ch_575%2Cq_90%2Cenc_avif%2Cquality_auto/1f6430_4cdf24693c2841df86c994d4a95e8a93~mv2.jpg",
//   },
// ];

// const features = [
//   {
//     icon: ShieldCheck,
//     title: "Quality Assurance",
//     desc: "Strict quality control at every stage of production.",
//   },
//   {
//     icon: Settings,
//     title: "Modern Technology",
//     desc: "Advanced machinery for consistent product quality.",
//   },
//   {
//     icon: Factory,
//     title: "Manufacturing Expertise",
//     desc: "Professional production processes and skilled teams.",
//   },
//   {
//     icon: Truck,
//     title: "Reliable Delivery",
//     desc: "Committed to dependable service and timely delivery.",
//   },
// ];

// const capabilities = [
//   {
//     icon: Layers3,
//     title: "Knitting & Weaving",
//     desc: "Precision elastic fabric manufacturing.",
//   },
//   {
//     icon: Factory,
//     title: "Elastic Production",
//     desc: "Advanced production processes.",
//   },
//   {
//     icon: Settings,
//     title: "Dyeing & Finishing",
//     desc: "Color consistency and finishing solutions.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Quality Control",
//     desc: "Quality inspection at every stage.",
//   },
// ];

// // TODO: ডুপ্লিকেট ইমেজ আসল ফ্যাক্টরির ছবি দিয়ে বদলান
// const aboutImages = [
//   {
//     src: "https://catalog.wlimg.com/1/156065/full-images/our-infrastructure-3881270.jpg",
//     span: "col-span-3",
//   },
//   {
//     src: "https://images.pexels.com/photos/6634334/pexels-photo-6634334.jpeg",
//     span: "col-span-3",
//   },
//   {
//     src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
//     span: "col-span-2",
//   },
//   {
//     src: "https://images.pexels.com/photos/6634758/pexels-photo-6634758.jpeg",
//     span: "col-span-2",
//   },
//   {
//     src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
//     span: "col-span-2",
//   },
//   {
//     src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
//     span: "col-span-3",
//   },
//   {
//     src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
//     span: "col-span-3",
//   },
// ];

// const csrActivities = [
//   {
//     title: "Free Medical Camp",
//     category: "Healthcare",
//     desc: "Providing free health checkups and medicine to local community people.",
//     image: Crs1,
//   },
//   {
//     title: "Winter Clothes Distribution",
//     category: "Social Welfare",
//     desc: "Distributing warm clothes to underprivileged families every winter.",
//     image: Crs2,
//   },
//   {
//     title: "Education Support",
//     category: "Education",
//     desc: "Supporting students with books, uniforms and scholarships.",
//     image: Crs3,
//   },
//   {
//     title: "Tree Plantation Program",
//     category: "Environment",
//     desc: "Planting trees around our factory and community for a greener future.",
//     image: Crs4,
//   },
//   {
//     title: "Eid Gift For Workers",
//     category: "Employee Care",
//     desc: "Celebrating festivals together with our workers and their families.",
//     image: Crs5,
//   },
// ];

// const SLIDE_TIME = 5000; // ms

// /* ============================================================
//    ANIMATION VARIANTS & SHARED COMPONENTS
// ============================================================ */

// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// const SectionTitle = ({ subtitle, title, description }) => (
//   <motion.div
//     variants={fadeUp}
//     initial="hidden"
//     whileInView="visible"
//     viewport={{ once: true, amount: 0.3 }}
//     className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
//   >
//     <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#2D6F9F] sm:text-sm">
//       {subtitle}
//     </p>

//     <h2 className="text-2xl font-bold leading-tight text-[#142C3B] sm:text-3xl md:text-4xl">
//       {title}
//     </h2>

//     <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#2D6F9F]" />

//     <p className="text-sm leading-7 text-gray-500 sm:text-base">
//       {description}
//     </p>
//   </motion.div>
// );

// import Brand1 from "../assets/brand1.jpeg";
// import Brand2 from "../assets/brand2.jpeg";
// import Brand3 from "../assets/brand3.jpeg";
// import Brand4 from "../assets/brand4.jpeg";
// import Brand5 from "../assets/brand5.jpeg";
// import Brand6 from "../assets/brand6.jpeg";

// import Vendor1 from "../assets/vendor6.jpeg";
// import Vendor2 from "../assets/vendor6.jpeg";
// import Vendor3 from "../assets/vendor6.jpeg";
// import Vendor4 from "../assets/vendor6.jpeg";
// import Vendor5 from "../assets/vendor6.jpeg";
// import Vendor6 from "../assets/vendor6.jpeg";

// const brands = [
//   { name: "Brand 1", logo: Brand1 },
//   { name: "Brand 2", logo: Brand2 },
//   { name: "Brand 3", logo: Brand3 },
//   { name: "Brand 4", logo: Brand4 },
//   { name: "Brand 5", logo: Brand5 },
//   { name: "Brand 6", logo: Brand6 },
// ];

// const vendors = [
//   { name: "Vendor 1", logo: Vendor1 },
//   { name: "Vendor 2", logo: Vendor2 },
//   { name: "Vendor 3", logo: Vendor3 },
//   { name: "Vendor 4", logo: Vendor4 },
//   { name: "Vendor 5", logo: Vendor5 },
//   { name: "Vendor 6", logo: Vendor6 },
// ];

// // একই লেআউট দুই পাশে ব্যবহারের জন্য
// const LogoPanel = ({ title, subtitle, items, className }) => (
//   <div className={`p-6 sm:p-10 ${className}`}>
//     <h3 className="text-xl font-bold text-[#142C3B] sm:text-2xl">{title}</h3>
//     <p className="mt-1 text-sm text-gray-500">{subtitle}</p>

//     <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
//       {items.map((item) => (
//         <motion.div
//           key={item.name}
//           variants={fadeUp}
//           className="group flex h-20 items-center justify-center rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:h-24"
//         >
//           <img
//             src={item.logo}
//             alt={item.name}
//             loading="lazy"
//             className="max-h-full max-w-full object-contain grayscale transition duration-300 group-hover:grayscale-0"
//           />
//         </motion.div>
//       ))}
//     </div>
//   </div>
// );
// // ==================Hero==========================

// import Hero2 from "../assets/hero2.jpeg"; // নতুন ইমেজ
// import Hero3 from "../assets/hero3.jpeg"; // নতুন ইমেজ

// const heroSlides = [
//   {
//     image: Hero,
//     lines: ["Innovation Woven", "Into Every"],
//     highlight: "Fiber.",
//     desc: "Delivering premium quality elastic products through advanced technology, skilled craftsmanship and international manufacturing standards.",
//   },
//   {
//     image: Hero2,
//     lines: ["Precision Built", "For Every"],
//     highlight: "Garment.",
//     desc: "From woven to knitted and jacquard elastic, we produce consistent quality for leading RMG brands.",
//   },
//   {
//     image: Hero3,
//     lines: ["Modern Machines,", "Skilled"],
//     highlight: "Hands.",
//     desc: "Our own factory in Narayangonj combines advanced machinery with an experienced production team.",
//   },
// ];

// const HERO_TIME = 6000; // ms

// /* ============================================================
//    MAIN
// ============================================================ */

// const Main = () => {
//   // Certificate lightbox
//   const [activeCert, setActiveCert] = useState(null);

//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && setActiveCert(null);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   // CSR slider
//   const [csrIndex, setCsrIndex] = useState(0);
//   const [csrDir, setCsrDir] = useState(1);
//   const [csrPaused, setCsrPaused] = useState(false);

//   const goTo = (i) => {
//     setCsrDir(i > csrIndex ? 1 : -1);
//     setCsrIndex(i);
//   };
//   const next = () => {
//     setCsrDir(1);
//     setCsrIndex((p) => (p + 1) % csrActivities.length);
//   };
//   const prev = () => {
//     setCsrDir(-1);
//     setCsrIndex((p) => (p - 1 + csrActivities.length) % csrActivities.length);
//   };

//   // Autoplay
//   useEffect(() => {
//     if (csrPaused) return;
//     const t = setTimeout(next, SLIDE_TIME);
//     return () => clearTimeout(t);
//   }, [csrIndex, csrPaused]);

//   // ====================HERO=====================
//   const [heroIndex, setHeroIndex] = useState(0);
//   const [heroPaused, setHeroPaused] = useState(false);

//   const heroNext = () => setHeroIndex((p) => (p + 1) % heroSlides.length);
//   const heroPrev = () =>
//     setHeroIndex((p) => (p - 1 + heroSlides.length) % heroSlides.length);

//   // সবসময় চলবে, কখনো থামবে না
//   useEffect(() => {
//     const t = setTimeout(heroNext, HERO_TIME);
//     return () => clearTimeout(t);
//   }, [heroIndex]);
//   const HERO_TIME = 6000;
//   return (
//     <main className="overflow-x-hidden">
//       {/* ================= HERO ================= */}
//       {/* <section
//         id="home"
//         className="relative flex min-h-[560px] items-center bg-cover bg-center md:bg-top md:py-40 bg-no-repeat  md:min-h-[650px]"
//         style={{ backgroundImage: `url(${Hero})` }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-r from-[#102B3B]/95 via-[#102B3B]/75 to-[#102B3B]/30" />

//         <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={stagger}
//             className="max-w-3xl"
//           >
//             <motion.h1
//               variants={fadeUp}
//               className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
//             >
//               Innovation Woven
//               <br />
//               Into Every
//               <span className="text-[#5BB9F0]"> Fiber.</span>
//             </motion.h1>

//             <motion.p
//               variants={fadeUp}
//               className="mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:text-base md:mt-7 md:text-lg md:leading-8"
//             >
//               Delivering premium quality elastic products through advanced
//               technology, skilled craftsmanship and international manufacturing
//               standards.
//             </motion.p>

//             <motion.div
//               variants={fadeUp}
//               className="mt-8 flex flex-wrap gap-3 sm:gap-4 md:mt-9"
//             >
//               <motion.a
//                 href="#products"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="flex items-center gap-3 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-7 sm:py-4 sm:text-base"
//               >
//                 Explore Products <ArrowRight size={19} />
//               </motion.a>

//               <motion.a
//                 href="#contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="flex items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#142C3B] sm:px-7 sm:py-4 sm:text-base"
//               >
//                 Get a Quote <ArrowUpRight size={19} />
//               </motion.a>
//             </motion.div>
//           </motion.div>
//         </div> */}

//       {/* Bottom label (মোবাইলে লুকানো) */}
//       {/* <div className="absolute bottom-0 left-0 right-0 hidden border-t border-white/20 bg-[#142C3B]/50 backdrop-blur-md sm:block">
//           <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-sm text-white">
//             <span>Precision Manufacturing</span>
//             <span>Quality Driven Production</span>
//             <span>Customer Focused Solutions</span>
//           </div>
//         </div>
//       </section> */}

//       {/* ================= HERO ================= */}
//       <section
//         id="home"
//         onMouseEnter={() => setHeroPaused(true)}
//         onMouseLeave={() => setHeroPaused(false)}
//         className="relative flex min-h-[560px] items-center overflow-hidden bg-[#102B3B] md:min-h-[650px] md:py-40"
//       >
//         {/* Background slides */}
//         <AnimatePresence initial={false}>
//           <motion.div
//             key={heroIndex}
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "-30%", opacity: 0 }}
//             transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
//             className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-top"
//             style={{ backgroundImage: `url(${heroSlides[heroIndex].image})` }}
//           />
//         </AnimatePresence>

//         <div className="absolute inset-0 bg-gradient-to-r from-[#102B3B]/95 via-[#102B3B]/75 to-[#102B3B]/30" />

//         {/* Content */}
//         <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={heroIndex}
//               initial="hidden"
//               animate="visible"
//               exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
//               variants={stagger}
//               className="max-w-3xl"
//             >
//               <motion.h1
//                 variants={fadeUp}
//                 className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
//               >
//                 {heroSlides[heroIndex].lines[0]}
//                 <br />
//                 {heroSlides[heroIndex].lines[1]}
//                 <span className="text-[#5BB9F0]">
//                   {" "}
//                   {heroSlides[heroIndex].highlight}
//                 </span>
//               </motion.h1>

//               <motion.p
//                 variants={fadeUp}
//                 className="mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:text-base md:mt-7 md:text-lg md:leading-8"
//               >
//                 {heroSlides[heroIndex].desc}
//               </motion.p>

//               <motion.div
//                 variants={fadeUp}
//                 className="mt-8 flex flex-wrap gap-3 sm:gap-4 md:mt-9"
//               >
//                 <motion.a
//                   href="#products"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="flex items-center gap-3 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-7 sm:py-4 sm:text-base"
//                 >
//                   Explore Products <ArrowRight size={19} />
//                 </motion.a>

//                 <motion.a
//                   href="#contact"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="flex items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#142C3B] sm:px-7 sm:py-4 sm:text-base"
//                 >
//                   Get a Quote <ArrowUpRight size={19} />
//                 </motion.a>
//               </motion.div>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* Arrows (ডেস্কটপে) */}
//         <button
//           onClick={heroPrev}
//           aria-label="Previous slide"
//           className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-[#2D6F9F] md:flex"
//         >
//           <ChevronLeft size={24} />
//         </button>
//         <button
//           onClick={heroNext}
//           aria-label="Next slide"
//           className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-[#2D6F9F] md:flex"
//         >
//           <ChevronRight size={24} />
//         </button>

//         {/* Dots */}
//         <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-24">
//           {heroSlides.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setHeroIndex(i)}
//               aria-label={`Go to slide ${i + 1}`}
//               className={`h-2 rounded-full transition-all duration-500 ${
//                 i === heroIndex ? "w-8 bg-[#5BB9F0]" : "w-2 bg-white/50"
//               }`}
//             />
//           ))}
//         </div>

//         {/* Bottom label (মোবাইলে লুকানো) */}
//         <div className="absolute bottom-0 left-0 right-0 z-10 hidden border-t border-white/20 bg-[#142C3B]/50 backdrop-blur-md sm:block">
//           <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-sm text-white">
//             <span>Precision Manufacturing</span>
//             <span>Quality Driven Production</span>
//             <span>Customer Focused Solutions</span>
//           </div>
//         </div>
//       </section>

//       {/* ================= ABOUT ================= */}
//       <section id="about" className="py-16 md:py-24">
//         <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-14">
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="relative pb-10"
//           >
//             <div className="grid grid-cols-6 gap-2 sm:gap-3">
//               {aboutImages.map((img, i) => (
//                 <motion.div
//                   key={i}
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.5, delay: i * 0.1 }}
//                   className={`${img.span} group overflow-hidden rounded-xl shadow-lg`}
//                 >
//                   <img
//                     src={img.src}
//                     alt={`Factory image ${i + 1}`}
//                     loading="lazy"
//                     className="h-24 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-36"
//                   />
//                 </motion.div>
//               ))}
//             </div>

//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, y: 30, scale: 0.9 }}
//               whileInView={{ opacity: 1, y: 0, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.5 }}
//               className="absolute bottom-0 right-0 sm:-right-6"
//             >
//               <motion.div
//                 animate={{ y: [0, -8, 0] }}
//                 transition={{
//                   duration: 3,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                 }}
//                 whileHover={{ scale: 1.05 }}
//                 className="flex items-center gap-3 rounded-xl border border-white/20 bg-[#2D6F9F]/80 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:px-5 sm:py-4"
//               >
//                 <div className="relative shrink-0">
//                   <motion.span
//                     animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
//                     transition={{
//                       duration: 2,
//                       repeat: Infinity,
//                       ease: "easeOut",
//                     }}
//                     className="absolute inset-0 rounded-full bg-white"
//                   />
//                   <img
//                     className="relative h-9 w-9 rounded-full bg-white object-contain p-1 sm:h-10 sm:w-10"
//                     src={Logo}
//                     alt="Logo"
//                   />
//                 </div>

//                 <div>
//                   <p className="text-base font-bold leading-tight sm:text-lg">
//                     Manufacturing
//                   </p>
//                   <p className="text-xs text-blue-100 sm:text-sm">
//                     Excellence & Innovation
//                   </p>
//                 </div>
//               </motion.div>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >
//             <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-[#2D6F9F]">
//               About Our Company
//             </p>

//             <h2 className="text-2xl font-bold leading-tight text-[#142C3B] sm:text-3xl lg:text-5xl">
//               Building Quality Through Innovation & Experience
//             </h2>

//             <p className="mt-6 text-justify text-sm leading-7 text-gray-500 sm:text-base sm:leading-8 line-clamp-3">
//               Gazaria Group Of Industries was established in the field of RMG
//               accessories in the year of 2017. It is located in our own premises
//               at Narayangonj near Dhaka, with modern state of art machinery. Our
//               company has a professional design and development team,
//               high-quality products, rich production experience, and strong
//               comprehensive services. Our products follow the eco-friendly
//               standard strictly of the brand. Our company is a professional
//               modern enterprise which is owned with all kinds of advanced
//               equipment. We are committed to delivering quality products with
//               our valuable customers’ standards and maximum satisfaction.
//               Sincerity First, Quality First, and Customer foremost is the basic
//               principle of our company. Meanwhile, it is the enterprise’s life
//               and the company’s footstone.
//             </p>

//             <p className="mt-4 text-justify text-sm leading-7 text-gray-500 sm:text-base sm:leading-8 line-clamp-2">
//               To keep on improving our products quality and rising production
//               capacity by introducing advance technology and motivated workforce
//               in production process to achieve customer satisfaction. With the
//               development of economic globalization, we constantly try to expand
//               the scale of the company in order to meet the needs of global
//               customers.
//             </p>

//             <div className="mt-7 space-y-4">
//               {[
//                 "Commitment to product quality",
//                 "Modern manufacturing technology",
//                 "Customized product solutions",
//                 "Professional production management",
//               ].map((item) => (
//                 <div key={item} className="flex items-center gap-3">
//                   <CheckCircle2 className="shrink-0 text-[#2D6F9F]" size={21} />
//                   <span className="text-sm font-medium text-[#142C3B]">
//                     {item}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <motion.a
//               href="#contact"
//               whileHover={{ x: 7 }}
//               className="mt-9 inline-flex items-center gap-3 font-bold text-[#2D6F9F]"
//             >
//               Discover More <ArrowRight size={19} />
//             </motion.a>
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= PRODUCTS ================= */}
//       <section
//         id="products"
//         className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
//       >
//         <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
//         <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#142C3B]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-6">
//           <SectionTitle
//             subtitle="Our Products"
//             title="Quality Products for Every Application"
//             description="Explore our range of elastic and textile products designed for quality, flexibility and durability."
//           />

//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             variants={{
//               hidden: {},
//               visible: { transition: { staggerChildren: 0.12 } },
//             }}
//             className="grid grid-cols-2 items-start gap-3 sm:gap-6 lg:grid-cols-4"
//           >
//             {products.slice(0, 8).map((product, index) => (
//               <motion.div
//                 key={`${product.title}-${index}`}
//                 variants={{
//                   hidden: {
//                     opacity: 0,
//                     y: 60,
//                     scale: 0.9,
//                     rotate: index % 2 === 0 ? -3 : 3,
//                   },
//                   visible: {
//                     opacity: 1,
//                     y: 0,
//                     scale: 1,
//                     rotate: 0,
//                     transition: { duration: 0.7, ease: "easeOut" },
//                   },
//                 }}
//                 whileHover={{ y: -12 }}
//                 className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-500 hover:shadow-2xl ${
//                   index % 2 === 1 ? "lg:mt-8" : ""
//                 }`}
//               >
//                 <div className="relative aspect-[3/4] overflow-hidden">
//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition duration-700 group-hover:rotate-2 group-hover:scale-110"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-[#142C3B]/90 via-[#142C3B]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

//                   <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#2D6F9F] sm:left-4 sm:top-4 sm:h-9 sm:w-9">
//                     0{index + 1}
//                   </span>

//                   <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
//                     <div className="mb-2 h-[3px] w-8 rounded-full bg-[#2D6F9F] transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
//                     <h3 className="text-sm font-bold text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-lg">
//                       {product.title}
//                     </h3>
//                   </div>

//                   <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= SISTER CONCERN ================= */}
//       <section id="sister-concern" className="bg-white py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-6">
//           <SectionTitle
//             subtitle="Our Sister Concern"
//             title="Growing Together With Our Group"
//             description="Our sister concerns work together to deliver complete solutions with the same commitment to quality and trust."
//           />

//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             variants={{
//               hidden: {},
//               visible: { transition: { staggerChildren: 0.08 } },
//             }}
//             className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6"
//           >
//             {sisterBanners.map((item) => {
//               const Card = item.slug ? MotionLink : motion.div;
//               const linkProps = item.slug
//                 ? {
//                     to: `/concerns/${item.slug}`,
//                     "aria-label": `${item.name} - view details`,
//                   }
//                 : {};

//               return (
//                 <Card
//                   key={item.name}
//                   {...linkProps}
//                   variants={{
//                     hidden: { opacity: 0, y: 30, scale: 0.95 },
//                     visible: {
//                       opacity: 1,
//                       y: 0,
//                       scale: 1,
//                       transition: { duration: 0.6, ease: "easeOut" },
//                     },
//                   }}
//                   whileHover={{ y: -6 }}
//                   className={`group relative block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F] ${item.span} ${
//                     item.slug ? "cursor-pointer" : ""
//                   }`}
//                 >
//                   <img
//                     src={item.banner}
//                     alt={item.name}
//                     loading="lazy"
//                     className="h-24 w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:h-32 lg:h-36"
//                   />

//                   {item.slug && (
//                     <>
//                       {/* সবসময় দেখা যাওয়া ছোট তীর (মোবাইলে হোভার নেই) */}
//                       <span
//                         aria-hidden="true"
//                         className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#EAF3F9] text-[#2D6F9F] transition group-hover:bg-[#2D6F9F] group-hover:text-white"
//                       >
//                         <ArrowUpRight size={14} />
//                       </span>

//                       {/* হোভারে নিচ থেকে উঠে আসা লেখা */}
//                       <span
//                         aria-hidden="true"
//                         className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-[#142C3B] to-[#142C3B]/80 py-1.5 text-center text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0"
//                       >
//                         View details
//                       </span>
//                     </>
//                   )}
//                 </Card>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= SERVICES / CAPABILITIES ================= */}
//       <section
//         id="services"
//         className="relative overflow-hidden bg-[#142C3B] py-16 text-white md:py-24"
//       >
//         <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#2D6F9F]/30 blur-3xl" />
//         <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#2D6F9F]/20 blur-3xl" />
//         <div
//           className="pointer-events-none absolute inset-0 opacity-[0.06]"
//           style={{
//             backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
//             backgroundSize: "28px 28px",
//           }}
//         />

//         <div className="relative mx-auto max-w-7xl px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//             className="mx-auto mb-14 max-w-2xl text-center md:mb-20"
//           >
//             <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA] sm:text-sm">
//               Our Capabilities
//             </p>
//             <h2 className="text-2xl font-bold sm:text-3xl md:text-5xl">
//               Manufacturing Excellence
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-blue-100/70 sm:text-base sm:leading-8">
//               Integrated production capabilities to support the complete textile
//               elastic manufacturing process.
//             </p>
//           </motion.div>

//           {/* Timeline */}
//           <div className="relative">
//             {/* Desktop horizontal line */}
//             <motion.div
//               initial={{ scaleX: 0 }}
//               whileInView={{ scaleX: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 1.5, ease: "easeInOut" }}
//               style={{ originX: 0 }}
//               className="absolute left-0 right-0 top-8 hidden h-[2px] bg-gradient-to-r from-[#2D6F9F] via-[#7FC1EA] to-[#2D6F9F] lg:block"
//             />

//             {/* Mobile vertical line (আইকনের কেন্দ্রে) */}
//             <div className="absolute bottom-0 left-8 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#2D6F9F] to-transparent lg:hidden" />

//             <motion.div
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.2 }}
//               variants={{
//                 hidden: {},
//                 visible: { transition: { staggerChildren: 0.25 } },
//               }}
//               className="grid gap-10 lg:grid-cols-4 lg:gap-8"
//             >
//               {capabilities.map((item, index) => (
//                 <motion.div
//                   key={item.title}
//                   variants={{
//                     hidden: { opacity: 0, y: 40 },
//                     visible: {
//                       opacity: 1,
//                       y: 0,
//                       transition: { duration: 0.7, ease: "easeOut" },
//                     },
//                   }}
//                   className="group relative flex gap-5 lg:block lg:gap-0"
//                 >
//                   <div className="relative z-10 shrink-0">
//                     <motion.span
//                       animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
//                       transition={{
//                         duration: 2.2,
//                         repeat: Infinity,
//                         ease: "easeOut",
//                         delay: index * 0.4,
//                       }}
//                       className="absolute inset-0 rounded-full bg-[#2D6F9F]"
//                     />
//                     <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#7FC1EA] bg-[#142C3B] text-[#7FC1EA] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#2D6F9F] group-hover:text-white">
//                       <item.icon size={26} />
//                     </div>
//                   </div>

//                   <div className="min-w-0 lg:mt-8">
//                     <span className="text-xs font-bold tracking-[3px] text-[#7FC1EA]">
//                       STEP 0{index + 1}
//                     </span>
//                     <h3 className="mt-2 text-lg font-bold sm:text-xl">
//                       {item.title}
//                     </h3>
//                     <p className="mt-3 text-sm leading-7 text-blue-100/70">
//                       {item.desc}
//                     </p>

//                     <span className="mt-4 block h-[2px] w-8 bg-[#2D6F9F] transition-all duration-500 group-hover:w-full group-hover:bg-[#7FC1EA]" />
//                   </div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* ================= MISSION & VISION ================= */}
//       <section
//         id="mission"
//         className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
//       >
//         <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2D6F9F]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-6">
//           <SectionTitle
//             subtitle="Our Mission & Vision"
//             title="Driven By Purpose, Guided By Vision"
//             description="Our goals define who we are and where we are heading as a trusted name in the RMG accessories industry."
//           />

//           <div className="relative grid gap-6 md:gap-8 lg:grid-cols-2">
//             {/* Center logo (desktop only) */}
//             <motion.div
//               initial={{ scale: 0, rotate: -180 }}
//               whileInView={{ scale: 1, rotate: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
//               className="absolute left-1/2 top-1/2 z-10 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#F3F7FA] bg-[#2D6F9F] text-white shadow-xl lg:flex"
//             >
//               <motion.div
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
//                 className="absolute inset-1 rounded-full border border-dashed border-white/50"
//               />
//               <img
//                 src={Logo}
//                 alt=""
//                 className="h-10 w-10 rounded-full bg-white object-contain p-1"
//               />
//             </motion.div>

//             {/* MISSION */}
//             <motion.div
//               initial={{ opacity: 0, x: -80 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//               whileHover={{ y: -8 }}
//               className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg transition-shadow duration-500 hover:shadow-2xl sm:p-10 md:p-14"
//             >
//               <Target
//                 size={220}
//                 className="absolute -bottom-10 -right-10 text-[#2D6F9F]/5 transition-all duration-700 group-hover:rotate-12 group-hover:scale-110 group-hover:text-[#2D6F9F]/10"
//               />
//               <span className="absolute left-0 top-0 h-1.5 w-0 bg-gradient-to-r from-[#2D6F9F] to-[#7FC1EA] transition-all duration-700 group-hover:w-full" />

//               <div className="relative">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F3FA] text-[#2D6F9F] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#2D6F9F] group-hover:text-white sm:h-16 sm:w-16">
//                   <Target size={28} />
//                 </div>

//                 <p className="mt-6 text-xs font-bold uppercase tracking-[3px] text-[#2D6F9F] sm:mt-8">
//                   Our Mission
//                 </p>
//                 <h3 className="mt-3 text-xl font-bold text-[#142C3B] sm:text-2xl md:text-3xl">
//                   Quality Products, Satisfied Customers
//                 </h3>
//                 <p className="mt-4 text-sm leading-7 text-gray-500 sm:mt-5 sm:text-base sm:leading-8">
//                   To keep on improving our product quality and raising
//                   production capacity by introducing advanced technology and a
//                   motivated workforce, so that we can achieve complete customer
//                   satisfaction with sincerity and commitment.
//                 </p>
//               </div>
//             </motion.div>

//             {/* VISION */}
//             <motion.div
//               initial={{ opacity: 0, x: 80 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//               whileHover={{ y: -8 }}
//               className="group relative overflow-hidden rounded-3xl bg-[#142C3B] p-6 text-white shadow-lg transition-shadow duration-500 hover:shadow-2xl sm:p-10 md:p-14"
//             >
//               <Eye
//                 size={220}
//                 className="absolute -bottom-10 -right-10 text-white/5 transition-all duration-700 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-white/10"
//               />
//               <span className="absolute left-0 top-0 h-1.5 w-0 bg-gradient-to-r from-[#7FC1EA] to-[#2D6F9F] transition-all duration-700 group-hover:w-full" />

//               <div className="relative">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#7FC1EA] transition-all duration-500 group-hover:-rotate-6 group-hover:bg-[#7FC1EA] group-hover:text-[#142C3B] sm:h-16 sm:w-16">
//                   <Eye size={28} />
//                 </div>

//                 <p className="mt-6 text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA] sm:mt-8">
//                   Our Vision
//                 </p>
//                 <h3 className="mt-3 text-xl font-bold sm:text-2xl md:text-3xl">
//                   A Global Name In Elastic Manufacturing
//                 </h3>
//                 <p className="mt-4 text-sm leading-7 text-blue-100/70 sm:mt-5 sm:text-base sm:leading-8">
//                   To expand the scale of our company with the development of
//                   economic globalization, and to become a trusted manufacturing
//                   partner that meets the needs of customers all over the world.
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* ================= CERTIFICATES ================= */}
//       <section
//         id="certificates"
//         className="relative overflow-hidden bg-white py-16 md:py-24"
//       >
//         <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
//         <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[#142C3B]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-6">
//           <SectionTitle
//             subtitle="Our Certificates"
//             title="Certified For Quality & Trust"
//             description="Our certifications reflect our commitment to quality, compliance and eco-friendly manufacturing standards."
//           />

//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.15 }}
//             variants={{
//               hidden: {},
//               visible: { transition: { staggerChildren: 0.15 } },
//             }}
//             className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4"
//           >
//             {certificates.map((cert, index) => (
//               <motion.div
//                 key={cert.title}
//                 variants={{
//                   hidden: {
//                     opacity: 0,
//                     y: 50,
//                     rotate: index % 2 === 0 ? -4 : 4,
//                   },
//                   visible: {
//                     opacity: 1,
//                     y: 0,
//                     rotate: 0,
//                     transition: { duration: 0.7, ease: "easeOut" },
//                   },
//                 }}
//                 whileHover={{ y: -12, rotate: index % 2 === 0 ? 1.5 : -1.5 }}
//                 onClick={() => setActiveCert(cert)}
//                 className="group relative cursor-pointer"
//               >
//                 <div className="relative overflow-hidden rounded-2xl border border-[#DCE9F1] bg-white p-2 shadow-md transition-all duration-500 group-hover:border-[#2D6F9F] group-hover:shadow-2xl sm:p-3">
//                   <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#F3F7FA]">
//                     <img
//                       src={cert.image}
//                       alt={cert.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
//                     />

//                     <div className="absolute inset-0 flex items-center justify-center bg-[#142C3B]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
//                       <span className="flex h-14 w-14 scale-50 items-center justify-center rounded-full bg-white text-[#2D6F9F] transition-transform duration-500 group-hover:scale-100">
//                         <ZoomIn size={24} />
//                       </span>
//                     </div>

//                     <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
//                   </div>

//                   <div className="mt-3 flex items-center justify-center gap-2 pb-1">
//                     <BadgeCheck size={16} className="shrink-0 text-[#2D6F9F]" />
//                     <h3 className="text-xs font-bold text-[#142C3B] sm:text-sm">
//                       {cert.title}
//                     </h3>
//                   </div>
//                 </div>

//                 <motion.span
//                   animate={{ y: [0, -5, 0] }}
//                   transition={{
//                     duration: 2.5,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                     delay: index * 0.3,
//                   }}
//                   className="absolute -right-1 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#2D6F9F] text-white shadow-lg transition-colors duration-500 group-hover:bg-[#142C3B] sm:-right-2 sm:h-10 sm:w-10"
//                 >
//                   <Award size={18} />
//                 </motion.span>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* LIGHTBOX */}
//         <AnimatePresence>
//           {activeCert && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setActiveCert(null)}
//               className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142C3B]/90 p-3 backdrop-blur-sm sm:p-4"
//             >
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0, y: 30 }}
//                 animate={{ scale: 1, opacity: 1, y: 0 }}
//                 exit={{ scale: 0.8, opacity: 0, y: 30 }}
//                 transition={{ type: "spring", damping: 25, stiffness: 250 }}
//                 onClick={(e) => e.stopPropagation()}
//                 className="relative max-h-[92vh] max-w-3xl rounded-2xl bg-white p-3 shadow-2xl"
//               >
//                 <img
//                   src={activeCert.image}
//                   alt={activeCert.title}
//                   className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
//                 />
//                 <p className="mt-3 text-center font-bold text-[#142C3B]">
//                   {activeCert.title}
//                 </p>

//                 <button
//                   onClick={() => setActiveCert(null)}
//                   className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#2D6F9F] text-white shadow-lg transition hover:rotate-90 hover:bg-[#142C3B]"
//                   aria-label="Close"
//                 >
//                   <X size={20} />
//                 </button>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </section>

//       {/* ================= CSR ACTIVITIES ================= */}
//       <section
//         id="csr"
//         className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
//       >
//         <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
//         <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#142C3B]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-6">
//           <SectionTitle
//             subtitle="CSR Activities"
//             title="Caring For Our Community"
//             description="Beyond manufacturing, we are committed to creating a positive impact on society, people and the environment."
//           />

//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: 0.8 }}
//             onMouseEnter={() => setCsrPaused(true)}
//             onMouseLeave={() => setCsrPaused(false)}
//           >
//             {/* MAIN SLIDER */}
//             <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#142C3B] shadow-2xl sm:h-[480px] sm:rounded-3xl lg:h-[560px]">
//               <AnimatePresence initial={false} custom={csrDir}>
//                 <motion.div
//                   key={csrIndex}
//                   custom={csrDir}
//                   variants={{
//                     enter: (d) => ({
//                       x: d > 0 ? "100%" : "-100%",
//                       opacity: 0.6,
//                     }),
//                     center: { x: 0, opacity: 1 },
//                     exit: (d) => ({ x: d > 0 ? "-40%" : "40%", opacity: 0 }),
//                   }}
//                   initial="enter"
//                   animate="center"
//                   exit="exit"
//                   transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}
//                   drag="x"
//                   dragConstraints={{ left: 0, right: 0 }}
//                   dragElastic={0.2}
//                   onDragEnd={(e, { offset }) => {
//                     if (offset.x < -80) next();
//                     else if (offset.x > 80) prev();
//                   }}
//                   className="absolute inset-0 cursor-grab active:cursor-grabbing"
//                 >
//                   <motion.img
//                     src={csrActivities[csrIndex].image}
//                     alt={csrActivities[csrIndex].title}
//                     draggable={false}
//                     initial={{ scale: 1.15 }}
//                     animate={{ scale: 1 }}
//                     transition={{ duration: 7, ease: "easeOut" }}
//                     className="h-full w-full select-none object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#142C3B]/90 via-[#142C3B]/20 to-transparent" />
//                 </motion.div>
//               </AnimatePresence>

//               {/* Counter */}
//               <div className="pointer-events-none absolute right-4 top-3 z-10 text-right text-white sm:right-10 sm:top-8">
//                 <span className="text-3xl font-black sm:text-5xl lg:text-7xl">
//                   0{csrIndex + 1}
//                 </span>
//                 <span className="text-sm font-bold text-white/60 sm:text-lg">
//                   {" "}
//                   / 0{csrActivities.length}
//                 </span>
//               </div>

//               {/* Caption */}
//               <div className="pointer-events-none absolute bottom-5 left-3 right-3 z-10 sm:bottom-10 sm:left-10 sm:right-auto sm:max-w-lg">
//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={csrIndex}
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -20 }}
//                     transition={{ duration: 0.5, delay: 0.2 }}
//                     className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:p-7"
//                   >
//                     <span className="inline-flex items-center gap-2 rounded-full bg-[#2D6F9F] px-3 py-1 text-xs font-bold">
//                       <HeartHandshake size={14} />
//                       {csrActivities[csrIndex].category}
//                     </span>
//                     <h3 className="mt-2 text-lg font-bold sm:mt-3 sm:text-3xl">
//                       {csrActivities[csrIndex].title}
//                     </h3>
//                     <p className="mt-2 hidden text-sm leading-7 text-blue-100/90 sm:block">
//                       {csrActivities[csrIndex].desc}
//                     </p>
//                   </motion.div>
//                 </AnimatePresence>
//               </div>

//               {/* Arrows */}
//               <button
//                 onClick={prev}
//                 aria-label="Previous"
//                 className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#2D6F9F] sm:left-3 sm:h-12 sm:w-12"
//               >
//                 <ChevronLeft size={22} />
//               </button>
//               <button
//                 onClick={next}
//                 aria-label="Next"
//                 className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#2D6F9F] sm:right-3 sm:h-12 sm:w-12"
//               >
//                 <ChevronRight size={22} />
//               </button>

//               {/* Progress bar */}
//               <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-white/20">
//                 <motion.div
//                   key={`${csrIndex}-${csrPaused}`}
//                   initial={{ width: 0 }}
//                   animate={{ width: csrPaused ? 0 : "100%" }}
//                   transition={{
//                     duration: csrPaused ? 0.3 : SLIDE_TIME / 1000,
//                     ease: "linear",
//                   }}
//                   className="h-full bg-gradient-to-r from-[#2D6F9F] to-[#7FC1EA]"
//                 />
//               </div>
//             </div>

//             {/* Thumbnails */}
//             <div className="mt-4 grid grid-cols-5 gap-2 sm:mt-5 sm:gap-5">
//               {csrActivities.map((item, i) => (
//                 <motion.button
//                   key={item.title}
//                   onClick={() => goTo(i)}
//                   whileHover={{ y: -5 }}
//                   aria-label={item.title}
//                   className={`group relative aspect-[4/3] overflow-hidden rounded-lg transition-all duration-500 sm:rounded-xl ${
//                     i === csrIndex
//                       ? "ring-2 ring-[#2D6F9F] ring-offset-2 ring-offset-[#F3F7FA] sm:ring-4"
//                       : "opacity-60 hover:opacity-100"
//                   }`}
//                 >
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
//                   />
//                   <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#142C3B]/90 to-transparent p-2 text-left text-[11px] font-semibold text-white sm:block">
//                     {item.title}
//                   </span>
//                 </motion.button>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>
//       {/* ================= PARTNERS ================= */}
//       <section id="partners" className="bg-white py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-6">
//           <SectionTitle
//             subtitle="Our Partners"
//             title="Trusted By Brands, Backed By Partners"
//             description="We work with leading brands and rely on dependable vendors to deliver consistent quality."
//           />

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.15 }}
//             className="grid overflow-hidden rounded-3xl border border-[#DCE9F1] lg:grid-cols-2"
//           >
//             <LogoPanel
//               title="Brands We Work With"
//               subtitle="Global and local brands that trust our products."
//               items={brands}
//               className="border-b border-[#DCE9F1] bg-[#F3F7FA] lg:border-b-0 lg:border-r"
//             />

//             <LogoPanel
//               title="Our Trusted Vendors"
//               subtitle="Suppliers who help us maintain quality and delivery."
//               items={vendors}
//               className="bg-white"
//             />
//           </motion.div>
//         </div>
//       </section>
//       {/* ================= WHY CHOOSE US ================= */}
//       <section className="bg-[#142C3B] py-16 text-white md:py-24">
//         <div className="mx-auto max-w-7xl px-6">
//           <motion.div
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.3 }}
//             className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
//           >
//             <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA] sm:text-sm">
//               Why Choose Us
//             </p>
//             <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
//               Your Trusted Manufacturing Partner
//             </h2>
//             <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#7FC1EA]" />
//             <p className="text-sm leading-7 text-blue-100/70 sm:text-base">
//               Our approach combines manufacturing expertise, product quality and
//               customer-focused service.
//             </p>
//           </motion.div>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4"
//           >
//             {features.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 variants={fadeUp}
//                 className="group border-b border-white/10 p-6 transition-colors duration-300 last:border-b-0 hover:bg-white/5 sm:p-8 sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(-n+2)]:border-b sm:[&:nth-child(n+3)]:border-b-0 sm:border-r lg:border-b-0 lg:border-r lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:last:border-r-0"
//               >
//                 <div className="flex items-center justify-between">
//                   <item.icon
//                     size={32}
//                     className="text-[#5BB9F0] transition-transform duration-300 group-hover:scale-110"
//                   />
//                   <span className="text-sm font-semibold text-white/30">
//                     0{index + 1}
//                   </span>
//                 </div>

//                 <h3 className="mt-6 text-lg font-bold sm:mt-8">{item.title}</h3>

//                 <p className="mt-3 text-sm leading-7 text-gray-300">
//                   {item.desc}
//                 </p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= CTA ================= */}
//       <section id="contact" className="relative overflow-hidden py-16 md:py-24">
//         <div className="absolute inset-0 bg-[#EAF3F9]" />

//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="relative mx-auto max-w-5xl px-6 text-center"
//         >
//           <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#2D6F9F] shadow">
//             <Phone size={30} />
//           </div>

//           <p className="text-sm font-bold uppercase tracking-[3px] text-[#2D6F9F]">
//             Let's Work Together
//           </p>

//           <h2 className="mt-5 text-2xl font-bold leading-tight text-[#142C3B] sm:text-3xl md:text-5xl">
//             Looking for a Reliable Elastic Manufacturing Partner?
//           </h2>

//           <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
//             Tell us about your requirements. Our team is ready to discuss your
//             product specifications and provide a suitable manufacturing
//             solution.
//           </p>

//           {/* TODO: আসল ইমেইল বসান */}
//           <motion.a
//             href="mailto:info@company.com"
//             whileHover={{ scale: 1.06 }}
//             whileTap={{ scale: 0.95 }}
//             className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#2D6F9F] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-8 sm:py-4"
//           >
//             Request a Quote <ArrowUpRight size={19} />
//           </motion.a>
//         </motion.div>
//       </section>
//     </main>
//   );
// };

// export default Main;

import SisImage01 from "../assets/sis01.webp";
import SisImage02 from "../assets/sis02.webp";
import SisImage03 from "../assets/sis03.webp";
import SisImage04 from "../assets/sis04.webp";
import SisImage05 from "../assets/sis05.webp";
import SisImage06 from "../assets/sis06.webp";
import SisImage07 from "../assets/sis07.webp";
import SisImage08 from "../assets/sis08.webp";
import Cer1 from "../assets/cer1.webp";
import Cer2 from "../assets/cer2.webp";
import Cer3 from "../assets/cer3.webp";
import Cer4 from "../assets/cer4.webp";
import Crs1 from "../assets/crs1.webp";
import Crs2 from "../assets/crs2.webp";
import Crs3 from "../assets/crs3.webp";
import Crs4 from "../assets/crs4.webp";
import Crs5 from "../assets/crs5.webp";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Factory,
  Layers3,
  ShieldCheck,
  Truck,
  Award,
  Settings,
  Phone,
  Target,
  Eye,
  BadgeCheck,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
} from "lucide-react";

import Hero from "../assets/hero.webp";
import Logo from "../assets/logo2.webp";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

/* ============================================================
   DATA
============================================================ */

const MotionLink = motion.create(Link);

const certificates = [
  { title: "Certificate One", image: Cer1 },
  { title: "Certificate Two", image: Cer2 },
  { title: "Certificate Three", image: Cer3 },
  { title: "Certificate Four", image: Cer4 },
];

// সব কার্ড সমান সাইজ: মোবাইলে ২ কলাম, ডেস্কটপে ৫ কলাম (১০টা = ২ সারি)
const sisterBanners = [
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

// TODO: আসল প্রোডাক্টের নাম ও ইমেজ বসান (এখন ডামি/ডুপ্লিকেট)
const products = [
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

const features = [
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

const capabilities = [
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

// TODO: ডুপ্লিকেট ইমেজ আসল ফ্যাক্টরির ছবি দিয়ে বদলান
const aboutImages = [
  {
    src: "https://catalog.wlimg.com/1/156065/full-images/our-infrastructure-3881270.jpg",
    span: "col-span-3",
  },
  {
    src: "https://images.pexels.com/photos/6634334/pexels-photo-6634334.jpeg",
    span: "col-span-3",
  },
  {
    src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
    span: "col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/6634758/pexels-photo-6634758.jpeg",
    span: "col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
    span: "col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
    span: "col-span-3",
  },
  {
    src: "https://images.pexels.com/photos/6634265/pexels-photo-6634265.jpeg",
    span: "col-span-3",
  },
];

const csrActivities = [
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

const SLIDE_TIME = 5000; // ms

/* ============================================================
   ANIMATION VARIANTS & SHARED COMPONENTS
============================================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const SectionTitle = ({ subtitle, title, description }) => (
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

import Brand1 from "../assets/brand1.jpeg";
import Brand2 from "../assets/brand2.jpeg";
import Brand3 from "../assets/brand3.jpeg";
import Brand4 from "../assets/brand4.jpeg";
import Brand5 from "../assets/brand5.jpeg";
import Brand6 from "../assets/brand6.jpeg";

import Vendor1 from "../assets/vendor6.jpeg";
import Vendor2 from "../assets/vendor6.jpeg";
import Vendor3 from "../assets/vendor6.jpeg";
import Vendor4 from "../assets/vendor6.jpeg";
import Vendor5 from "../assets/vendor6.jpeg";
import Vendor6 from "../assets/vendor6.jpeg";

const brands = [
  { name: "Brand 1", logo: Brand1 },
  { name: "Brand 2", logo: Brand2 },
  { name: "Brand 3", logo: Brand3 },
  { name: "Brand 4", logo: Brand4 },
  { name: "Brand 5", logo: Brand5 },
  { name: "Brand 6", logo: Brand6 },
];

const vendors = [
  { name: "Vendor 1", logo: Vendor1 },
  { name: "Vendor 2", logo: Vendor2 },
  { name: "Vendor 3", logo: Vendor3 },
  { name: "Vendor 4", logo: Vendor4 },
  { name: "Vendor 5", logo: Vendor5 },
  { name: "Vendor 6", logo: Vendor6 },
];

// একই লেআউট দুই পাশে ব্যবহারের জন্য
const LogoPanel = ({ title, subtitle, items, className }) => (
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
// ==================Hero==========================

import Hero2 from "../assets/hero2.jpeg"; // নতুন ইমেজ
import Hero3 from "../assets/hero3.jpeg"; // নতুন ইমেজ
import HeroVideo from "./HeroVideo";
const heroSlides = [
  {
    youtube: "https://www.youtube.com/watch?v=WqIWKTUD8C8", // আপনার লিংক
    image: Hero, // ভিডিও লোড হওয়ার আগে এটা দেখাবে
    lines: ["Modern Machines,", "Skilled"],
    highlight: "Hands.",
    desc: "Our own factory in Narayangonj combines advanced machinery with an experienced production team.",
  },
  {
    image: Hero,
    lines: ["Innovation Woven", "Into Every"],
    highlight: "Fiber.",
    desc: "Delivering premium quality elastic products through advanced technology, skilled craftsmanship and international manufacturing standards.",
  },
  {
    image: Hero2,
    lines: ["Precision Built", "For Every"],
    highlight: "Garment.",
    desc: "From woven to knitted and jacquard elastic, we produce consistent quality for leading RMG brands.",
  },
  {
    image: Hero3,
    lines: ["Modern Machines,", "Skilled"],
    highlight: "Hands.",
    desc: "Our own factory in Narayangonj combines advanced machinery with an experienced production team.",
  },
];

const HERO_TIME = 6000; // ms

/* ============================================================
   MAIN
============================================================ */

const Main = () => {
  // Certificate lightbox
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActiveCert(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // CSR slider
  const [csrIndex, setCsrIndex] = useState(0);
  const [csrDir, setCsrDir] = useState(1);
  const [csrPaused, setCsrPaused] = useState(false);

  const goTo = (i) => {
    setCsrDir(i > csrIndex ? 1 : -1);
    setCsrIndex(i);
  };
  const next = () => {
    setCsrDir(1);
    setCsrIndex((p) => (p + 1) % csrActivities.length);
  };
  const prev = () => {
    setCsrDir(-1);
    setCsrIndex((p) => (p - 1 + csrActivities.length) % csrActivities.length);
  };

  // Autoplay
  useEffect(() => {
    if (csrPaused) return;
    const t = setTimeout(next, SLIDE_TIME);
    return () => clearTimeout(t);
  }, [csrIndex, csrPaused]);

  // ====================HERO=====================
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const heroNext = () => setHeroIndex((p) => (p + 1) % heroSlides.length);
  const heroPrev = () =>
    setHeroIndex((p) => (p - 1 + heroSlides.length) % heroSlides.length);

  // সবসময় চলবে, কখনো থামবে না
  // useEffect(() => {
  //   const t = setTimeout(heroNext, HERO_TIME);
  //   return () => clearTimeout(t);
  // }, [heroIndex]);

  useEffect(() => {
    if (heroPaused || heroSlides[heroIndex].youtube) return; // ভিডিও স্লাইডে টাইমার বন্ধ

    const timer = setTimeout(() => {
      setHeroIndex((i) => (i + 1) % heroSlides.length);
    }, 5000); // আপনার আগের সময় দিন

    return () => clearTimeout(timer);
  }, [heroIndex, heroPaused]);

  const HERO_TIME = 6000;
  return (
    <main className="overflow-x-hidden">
      {/* ================= HERO ================= */}
      {/* <section
        id="home"
        className="relative flex min-h-[560px] items-center bg-cover bg-center md:bg-top md:py-40 bg-no-repeat  md:min-h-[650px]"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B3B]/95 via-[#102B3B]/75 to-[#102B3B]/30" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.h1
              variants={fadeUp}
              className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Innovation Woven
              <br />
              Into Every
              <span className="text-[#5BB9F0]"> Fiber.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:text-base md:mt-7 md:text-lg md:leading-8"
            >
              Delivering premium quality elastic products through advanced
              technology, skilled craftsmanship and international manufacturing
              standards.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-3 sm:gap-4 md:mt-9"
            >
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-7 sm:py-4 sm:text-base"
              >
                Explore Products <ArrowRight size={19} />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#142C3B] sm:px-7 sm:py-4 sm:text-base"
              >
                Get a Quote <ArrowUpRight size={19} />
              </motion.a>
            </motion.div>
          </motion.div>
        </div> */}

      {/* Bottom label (মোবাইলে লুকানো) */}
      {/* <div className="absolute bottom-0 left-0 right-0 hidden border-t border-white/20 bg-[#142C3B]/50 backdrop-blur-md sm:block">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-sm text-white">
            <span>Precision Manufacturing</span>
            <span>Quality Driven Production</span>
            <span>Customer Focused Solutions</span>
          </div>
        </div>
      </section> */}

      {/* ================= HERO ================= */}
      <section
        id="home"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative flex min-h-[560px] items-center overflow-hidden bg-[#102B3B] md:min-h-[650px] md:py-40"
      >
        {/* Background slides */}
        <AnimatePresence initial={false}>
          {/* <motion.div
            key={heroIndex}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-30%", opacity: 0 }}
            transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-top"
            style={{ backgroundImage: `url(${heroSlides[heroIndex].image})` }}
          /> */}
          <motion.div
            key={heroIndex}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-30%", opacity: 0 }}
            transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-top"
            style={{ backgroundImage: `url(${heroSlides[heroIndex].image})` }}
          >
            {heroSlides[heroIndex].youtube && (
              <HeroVideo
                url={heroSlides[heroIndex].youtube}
                poster={heroSlides[heroIndex].image}
                onEnd={() => setHeroIndex((i) => (i + 1) % heroSlides.length)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#102B3B]/95 via-[#102B3B]/75 to-[#102B3B]/30" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
              variants={stagger}
              className="max-w-3xl"
            >
              <motion.h1
                variants={fadeUp}
                className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {heroSlides[heroIndex].lines[0]}
                <br />
                {heroSlides[heroIndex].lines[1]}
                <span className="text-[#5BB9F0]">
                  {" "}
                  {heroSlides[heroIndex].highlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:text-base md:mt-7 md:text-lg md:leading-8"
              >
                {heroSlides[heroIndex].desc}
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-3 sm:gap-4 md:mt-9"
              >
                <motion.a
                  href="#products"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-7 sm:py-4 sm:text-base"
                >
                  Explore Products <ArrowRight size={19} />
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#142C3B] sm:px-7 sm:py-4 sm:text-base"
                >
                  Get a Quote <ArrowUpRight size={19} />
                </motion.a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Arrows (ডেস্কটপে) */}
        <button
          onClick={heroPrev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-[#2D6F9F] md:flex"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={heroNext}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-[#2D6F9F] md:flex"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-24">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === heroIndex ? "w-8 bg-[#5BB9F0]" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Bottom label (মোবাইলে লুকানো) */}
        <div className="absolute bottom-0 left-0 right-0 z-10 hidden border-t border-white/20 bg-[#142C3B]/50 backdrop-blur-md sm:block">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-sm text-white">
            <span>Precision Manufacturing</span>
            <span>Quality Driven Production</span>
            <span>Customer Focused Solutions</span>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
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

      {/* ================= PRODUCTS ================= */}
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

      {/* ================= SISTER CONCERN ================= */}
      <section id="sister-concern" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Sister Concern"
            title="Growing Together With Our Group"
            description="Our sister concerns work together to deliver complete solutions with the same commitment to quality and trust."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5"
          >
            {sisterBanners.map((item) => {
              const Card = item.slug ? MotionLink : motion.div;
              const linkProps = item.slug
                ? {
                    to: `/concerns/${item.slug}`,
                    "aria-label": `${item.name} - view details`,
                  }
                : {};

              return (
                <Card
                  key={item.name}
                  {...linkProps}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.95 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.6, ease: "easeOut" },
                    },
                  }}
                  whileHover={{ y: -6 }}
                  className={`group relative block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F] ${
                    item.slug ? "cursor-pointer" : ""
                  }`}
                >
                  <img
                    src={item.banner}
                    alt={item.name}
                    loading="lazy"
                    className="h-24 w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:h-32 lg:h-36"
                  />

                  {item.slug && (
                    <>
                      {/* সবসময় দেখা যাওয়া ছোট তীর (মোবাইলে হোভার নেই) */}
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#EAF3F9] text-[#2D6F9F] transition group-hover:bg-[#2D6F9F] group-hover:text-white"
                      >
                        <ArrowUpRight size={14} />
                      </span>

                      {/* হোভারে নিচ থেকে উঠে আসা লেখা */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-[#142C3B] to-[#142C3B]/80 py-1.5 text-center text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0"
                      >
                        View details
                      </span>
                    </>
                  )}
                </Card>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES / CAPABILITIES ================= */}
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

      {/* ================= MISSION & VISION ================= */}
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

      {/* ================= CERTIFICATES ================= */}
      <section
        id="certificates"
        className="relative overflow-hidden bg-white py-16 md:py-24"
      >
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[#142C3B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="Our Certificates"
            title="Certified For Quality & Trust"
            description="Our certifications reflect our commitment to quality, compliance and eco-friendly manufacturing standards."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4"
          >
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 50,
                    rotate: index % 2 === 0 ? -4 : 4,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    transition: { duration: 0.7, ease: "easeOut" },
                  },
                }}
                whileHover={{ y: -12, rotate: index % 2 === 0 ? 1.5 : -1.5 }}
                onClick={() => setActiveCert(cert)}
                className="group relative cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl border border-[#DCE9F1] bg-white p-2 shadow-md transition-all duration-500 group-hover:border-[#2D6F9F] group-hover:shadow-2xl sm:p-3">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#F3F7FA]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-[#142C3B]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="flex h-14 w-14 scale-50 items-center justify-center rounded-full bg-white text-[#2D6F9F] transition-transform duration-500 group-hover:scale-100">
                        <ZoomIn size={24} />
                      </span>
                    </div>

                    <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  </div>

                  <div className="mt-3 flex items-center justify-center gap-2 pb-1">
                    <BadgeCheck size={16} className="shrink-0 text-[#2D6F9F]" />
                    <h3 className="text-xs font-bold text-[#142C3B] sm:text-sm">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <motion.span
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  className="absolute -right-1 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#2D6F9F] text-white shadow-lg transition-colors duration-500 group-hover:bg-[#142C3B] sm:-right-2 sm:h-10 sm:w-10"
                >
                  <Award size={18} />
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {activeCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142C3B]/90 p-3 backdrop-blur-sm sm:p-4"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 250 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] max-w-3xl rounded-2xl bg-white p-3 shadow-2xl"
              >
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
                />
                <p className="mt-3 text-center font-bold text-[#142C3B]">
                  {activeCert.title}
                </p>

                <button
                  onClick={() => setActiveCert(null)}
                  className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#2D6F9F] text-white shadow-lg transition hover:rotate-90 hover:bg-[#142C3B]"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ================= CSR ACTIVITIES ================= */}
      <section
        id="csr"
        className="relative overflow-hidden bg-[#F3F7FA] py-16 md:py-24"
      >
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#2D6F9F]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#142C3B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            subtitle="CSR Activities"
            title="Caring For Our Community"
            description="Beyond manufacturing, we are committed to creating a positive impact on society, people and the environment."
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            onMouseEnter={() => setCsrPaused(true)}
            onMouseLeave={() => setCsrPaused(false)}
          >
            {/* MAIN SLIDER */}
            <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#142C3B] shadow-2xl sm:h-[480px] sm:rounded-3xl lg:h-[560px]">
              <AnimatePresence initial={false} custom={csrDir}>
                <motion.div
                  key={csrIndex}
                  custom={csrDir}
                  variants={{
                    enter: (d) => ({
                      x: d > 0 ? "100%" : "-100%",
                      opacity: 0.6,
                    }),
                    center: { x: 0, opacity: 1 },
                    exit: (d) => ({ x: d > 0 ? "-40%" : "40%", opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset }) => {
                    if (offset.x < -80) next();
                    else if (offset.x > 80) prev();
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <motion.img
                    src={csrActivities[csrIndex].image}
                    alt={csrActivities[csrIndex].title}
                    draggable={false}
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 7, ease: "easeOut" }}
                    className="h-full w-full select-none object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142C3B]/90 via-[#142C3B]/20 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Counter */}
              <div className="pointer-events-none absolute right-4 top-3 z-10 text-right text-white sm:right-10 sm:top-8">
                <span className="text-3xl font-black sm:text-5xl lg:text-7xl">
                  0{csrIndex + 1}
                </span>
                <span className="text-sm font-bold text-white/60 sm:text-lg">
                  {" "}
                  / 0{csrActivities.length}
                </span>
              </div>

              {/* Caption */}
              <div className="pointer-events-none absolute bottom-5 left-3 right-3 z-10 sm:bottom-10 sm:left-10 sm:right-auto sm:max-w-lg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={csrIndex}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:p-7"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#2D6F9F] px-3 py-1 text-xs font-bold">
                      <HeartHandshake size={14} />
                      {csrActivities[csrIndex].category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold sm:mt-3 sm:text-3xl">
                      {csrActivities[csrIndex].title}
                    </h3>
                    <p className="mt-2 hidden text-sm leading-7 text-blue-100/90 sm:block">
                      {csrActivities[csrIndex].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Arrows */}
              <button
                onClick={prev}
                aria-label="Previous"
                className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#2D6F9F] sm:left-3 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#2D6F9F] sm:right-3 sm:h-12 sm:w-12"
              >
                <ChevronRight size={22} />
              </button>

              {/* Progress bar */}
              <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-white/20">
                <motion.div
                  key={`${csrIndex}-${csrPaused}`}
                  initial={{ width: 0 }}
                  animate={{ width: csrPaused ? 0 : "100%" }}
                  transition={{
                    duration: csrPaused ? 0.3 : SLIDE_TIME / 1000,
                    ease: "linear",
                  }}
                  className="h-full bg-gradient-to-r from-[#2D6F9F] to-[#7FC1EA]"
                />
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-5 gap-2 sm:mt-5 sm:gap-5">
              {csrActivities.map((item, i) => (
                <motion.button
                  key={item.title}
                  onClick={() => goTo(i)}
                  whileHover={{ y: -5 }}
                  aria-label={item.title}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-lg transition-all duration-500 sm:rounded-xl ${
                    i === csrIndex
                      ? "ring-2 ring-[#2D6F9F] ring-offset-2 ring-offset-[#F3F7FA] sm:ring-4"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#142C3B]/90 to-transparent p-2 text-left text-[11px] font-semibold text-white sm:block">
                    {item.title}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      {/* ================= PARTNERS ================= */}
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
      {/* ================= WHY CHOOSE US ================= */}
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

      {/* ================= CTA ================= */}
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
            href="mailto:info@company.com"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#2D6F9F] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#235A82] sm:px-8 sm:py-4"
          >
            Request a Quote <ArrowUpRight size={19} />
          </motion.a>
        </motion.div>
      </section>
    </main>
  );
};

export default Main;
