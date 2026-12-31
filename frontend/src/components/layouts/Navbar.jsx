// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import Logo from "../../assets/logo.webp";

// import { Phone, Menu, X, ChevronRight } from "lucide-react";

// const MotionLink = motion.create(Link);

// const MENU = [
//   { label: "Home", path: "/", type: "route" },
//   { label: "Products", path: "/products", type: "route" },
//   { label: "News & Events", path: "/events", type: "anchor" },
//   { label: "About", path: "/about", type: "route" },
//   { label: "Contact", path: "/contact", type: "route" },
// ];

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.1,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: -15 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.4, ease: "easeOut" },
//   },
// };

// const mobileMenuVariants = {
//   hidden: {
//     opacity: 0,
//     height: 0,
//   },
//   visible: {
//     opacity: 1,
//     height: "auto",
//     transition: {
//       duration: 0.35,
//       ease: "easeInOut",
//       staggerChildren: 0.08,
//     },
//   },
//   exit: {
//     opacity: 0,
//     height: 0,
//     transition: {
//       duration: 0.25,
//       ease: "easeInOut",
//     },
//   },
// };

// const Navbar = () => {
//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   const isActive = (item) => {
//     if (item.type === "anchor") {
//       return (
//         location.pathname === "/" &&
//         location.hash === item.path.replace("/", "").replace("/", "#")
//       );
//     }

//     if (item.path === "/") {
//       return location.pathname === "/" && !location.hash;
//     }

//     return location.pathname.startsWith(item.path);
//   };

//   const handleClick = (item) => {
//     setOpen(false);

//     if (item.type === "anchor" && location.pathname === "/") {
//       const id = item.path.split("#")[1];

//       setTimeout(() => {
//         document.getElementById(id)?.scrollIntoView({
//           behavior: "smooth",
//         });
//       }, 100);
//     }
//   };

//   return (
//     <motion.nav
//       initial={{ opacity: 0, y: -30 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, ease: "easeOut" }}
//       className="sticky top-0 z-50 border-b border-[#DCE9F1] bg-white/80 shadow-sm backdrop-blur-lg"
//     >
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
//         {/* Desktop Logo */}
//         <Link to="/" className="hidden md:block">
//           <motion.img
//             src={Logo}
//             alt="Company Logo"
//             whileHover={{ scale: 1.04 }}
//             className="w-40 object-contain"
//           />
//         </Link>

//         {/* Mobile Logo */}
//         <Link to="/" className="md:hidden py-0.5">
//           <motion.img
//             src={Logo}
//             alt="Company Logo"
//             className="w-22 object-contain"
//           />
//         </Link>

//         {/* Desktop Navigation */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="hidden items-center gap-1 md:flex"
//         >
//           {MENU.map((item) => (
//             <MotionLink
//               key={item.path}
//               to={item.path}
//               variants={itemVariants}
//               onClick={() => handleClick(item)}
//               whileHover={{ y: -3 }}
//               className={`relative px-4 py-8 text-[15px] transition-colors ${
//                 isActive(item)
//                   ? "font-semibold text-[#2D6F9F]"
//                   : "text-[#5B7282] hover:text-[#1F3544]"
//               }`}
//             >
//               {item.label}

//               {isActive(item) && (
//                 <motion.span
//                   layoutId="activeNavbar"
//                   className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-orange-600"
//                   transition={{
//                     type: "spring",
//                     stiffness: 380,
//                     damping: 30,
//                   }}
//                 />
//               )}
//             </MotionLink>
//           ))}

//           {/* Contact Button */}
//           <MotionLink
//             to="/#contact"
//             whileHover={{
//               scale: 1.05,
//               boxShadow: "0 5px 15px rgba(45,111,159,0.25)",
//             }}
//             whileTap={{ scale: 0.95 }}
//             className="ml-4 flex items-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#235A82]"
//           >
//             <Phone size={16} />
//             Let's Connect
//           </MotionLink>
//         </motion.div>

//         {/* Mobile Toggle */}
//         <motion.button
//           whileTap={{ scale: 0.85 }}
//           onClick={() => setOpen(!open)}
//           className="rounded-lg border border-[#DCE9F1] p-2 text-[#1F3544] md:hidden"
//           aria-label="Toggle navigation"
//           aria-expanded={open}
//         >
//           <AnimatePresence mode="wait" initial={false}>
//             <motion.div
//               key={open ? "close" : "menu"}
//               initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
//               animate={{ opacity: 1, rotate: 0, scale: 1 }}
//               exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
//               transition={{ duration: 0.2 }}
//             >
//               {open ? <X size={25} /> : <Menu size={25} />}
//             </motion.div>
//           </AnimatePresence>
//         </motion.button>
//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             variants={mobileMenuVariants}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="overflow-hidden border-t border-[#DCE9F1] bg-white md:hidden"
//           >
//             <motion.div
//               variants={containerVariants}
//               className="mx-auto flex max-w-7xl flex-col px-5 py-4"
//             >
//               {MENU.map((item) => (
//                 <motion.div key={item.path} variants={itemVariants}>
//                   <MotionLink
//                     to={item.path}
//                     onClick={() => handleClick(item)}
//                     className={`flex items-center justify-between border-b border-gray-100 px-3 py-4 text-sm ${
//                       isActive(item)
//                         ? "font-bold text-[#2D6F9F]"
//                         : "text-[#5B7282]"
//                     }`}
//                   >
//                     {item.label}
//                     <ChevronRight size={17} />
//                   </MotionLink>
//                 </motion.div>
//               ))}

//               <motion.div variants={itemVariants}>
//                 <Link
//                   to="/#contact"
//                   onClick={() => setOpen(false)}
//                   className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 font-semibold text-white"
//                 >
//                   <Phone size={17} />
//                   Let's Connect
//                 </Link>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.nav>
//   );
// };

// export default Navbar;

// import React, { useState, useEffect, useRef } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import Logo from "../../assets/logo.webp";

// import { Phone, Menu, X, ChevronRight, ChevronDown } from "lucide-react";

// const MotionLink = motion.create(Link);

// const MENU = [
//   { label: "Home", path: "/" },
//   { label: "Products", path: "/products" },
//   {
//     label: "Products",
//     children: [
//       { label: "About Us", path: "/about" },
//       { label: "News & Events", path: "/events" },
//       { label: "Contact Us", path: "/contact" },
//     ],
//   },

//   {
//     label: "Explore Us",
//     children: [
//       { label: "About Us", path: "/about" },
//       { label: "News & Events", path: "/events" },
//       { label: "Contact Us", path: "/contact" },
//     ],
//   },
// ];

// const drawerVariants = {
//   hidden: { x: "-100%" },
//   visible: {
//     x: 0,
//     transition: { duration: 0.3, ease: "easeOut", staggerChildren: 0.06 },
//   },
//   exit: { x: "-100%", transition: { duration: 0.25, ease: "easeIn" } },
// };

// const itemVariants = {
//   hidden: { opacity: 0, x: -15 },
//   visible: { opacity: 1, x: 0 },
// };

// const Navbar = () => {
//   const [open, setOpen] = useState(false); // মোবাইল ড্রয়ার
//   const [exploreOpen, setExploreOpen] = useState(false); // ডেস্কটপ ড্রপডাউন
//   const [mobileExplore, setMobileExplore] = useState(false); // মোবাইল collapse
//   const exploreRef = useRef(null);
//   const location = useLocation();

//   const isActive = (item) => {
//     if (item.children) return item.children.some(isActive);
//     if (item.path === "/") return location.pathname === "/" && !location.hash;
//     return location.pathname.startsWith(item.path);
//   };

//   const closeAll = () => {
//     setOpen(false);
//     setExploreOpen(false);
//   };

//   // পেজ বদলালে মেনু বন্ধ হবে, আর #hash থাকলে সেখানে স্ক্রল করবে
//   useEffect(() => {
//     closeAll();
//     if (!location.hash) return;
//     const timer = setTimeout(() => {
//       document
//         .getElementById(location.hash.slice(1))
//         ?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//     return () => clearTimeout(timer);
//   }, [location]);

//   // Escape চাপলে বা বাইরে ক্লিক করলে বন্ধ
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && closeAll();
//     const onPointer = (e) => {
//       if (!exploreRef.current?.contains(e.target)) setExploreOpen(false);
//     };
//     document.addEventListener("keydown", onKey);
//     document.addEventListener("pointerdown", onPointer);
//     return () => {
//       document.removeEventListener("keydown", onKey);
//       document.removeEventListener("pointerdown", onPointer);
//     };
//   }, []);

//   // ড্রয়ার খোলা থাকলে পেছনের পেজ স্ক্রল হবে না
//   useEffect(() => {
//     if (!open) return;
//     const desktop = window.matchMedia("(min-width: 768px)");
//     const onResize = (e) => e.matches && setOpen(false);
//     document.body.style.overflow = "hidden";
//     desktop.addEventListener("change", onResize);
//     return () => {
//       document.body.style.overflow = "";
//       desktop.removeEventListener("change", onResize);
//     };
//   }, [open]);

//   const desktopClass = (item) =>
//     `relative flex items-center gap-1 px-4 py-8 text-[15px] transition-colors ${
//       isActive(item)
//         ? "font-semibold text-[#2D6F9F]"
//         : "text-[#5B7282] hover:text-[#1F3544]"
//     }`;

//   const mobileClass = (item) =>
//     `flex w-full items-center justify-between border-b border-gray-100 px-3 py-4 text-sm ${
//       isActive(item) ? "font-bold text-[#2D6F9F]" : "text-[#5B7282]"
//     }`;

//   const underline = (
//     <motion.span
//       layoutId="activeNavbar"
//       className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-orange-600"
//       transition={{ type: "spring", stiffness: 380, damping: 30 }}
//     />
//   );

//   return (
//     <>
//       <motion.nav
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="sticky top-0 z-50 border-b border-[#DCE9F1] bg-white/80 shadow-sm backdrop-blur-lg"
//       >
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
//           <Link to="/" className="py-0.5 md:py-0">
//             <img
//               src={Logo}
//               alt="Company Logo"
//               className="w-22 object-contain md:w-40"
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden items-center gap-1 md:flex">
//             {MENU.map((item) =>
//               item.children ? (
//                 <div
//                   key={item.label}
//                   ref={exploreRef}
//                   className="relative"
//                   onPointerEnter={(e) =>
//                     e.pointerType === "mouse" && setExploreOpen(true)
//                   }
//                   onPointerLeave={(e) =>
//                     e.pointerType === "mouse" && setExploreOpen(false)
//                   }
//                   onBlur={(e) => {
//                     if (
//                       e.relatedTarget &&
//                       !e.currentTarget.contains(e.relatedTarget)
//                     )
//                       setExploreOpen(false);
//                   }}
//                 >
//                   <button
//                     type="button"
//                     onClick={(e) => {
//                       const mouse = e.nativeEvent.pointerType === "mouse";
//                       setExploreOpen((v) => (mouse ? true : !v));
//                     }}
//                     aria-expanded={exploreOpen}
//                     className={desktopClass(item)}
//                   >
//                     {item.label}
//                     <ChevronDown
//                       size={16}
//                       className={`transition-transform ${exploreOpen ? "rotate-180" : ""}`}
//                     />
//                     {isActive(item) && underline}
//                   </button>

//                   <AnimatePresence>
//                     {exploreOpen && (
//                       <motion.div
//                         initial={{ opacity: 0, y: -8 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -8 }}
//                         transition={{ duration: 0.18 }}
//                         className="absolute left-0 top-full w-52 rounded-xl border border-[#DCE9F1] bg-white p-2 shadow-lg"
//                       >
//                         {item.children.map((child) => (
//                           <Link
//                             key={child.path}
//                             to={child.path}
//                             onClick={() => setExploreOpen(false)}
//                             className={`block rounded-lg px-3 py-2.5 text-sm hover:bg-[#F1F7FB] ${
//                               isActive(child)
//                                 ? "font-semibold text-[#2D6F9F]"
//                                 : "text-[#5B7282]"
//                             }`}
//                           >
//                             {child.label}
//                           </Link>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               ) : (
//                 <MotionLink
//                   key={item.path}
//                   to={item.path}
//                   whileHover={{ y: -3 }}
//                   className={desktopClass(item)}
//                 >
//                   {item.label}
//                   {isActive(item) && underline}
//                 </MotionLink>
//               ),
//             )}

//             <MotionLink
//               to="/#contact"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="ml-4 flex items-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#235A82]"
//             >
//               <Phone size={16} />
//               Let's Connect
//             </MotionLink>
//           </div>

//           {/* Mobile Toggle */}
//           <motion.button
//             type="button"
//             whileTap={{ scale: 0.85 }}
//             onClick={() => setOpen(true)}
//             className="rounded-lg border border-[#DCE9F1] p-2 text-[#1F3544] md:hidden"
//             aria-label="Open navigation"
//             aria-expanded={open}
//           >
//             <Menu size={25} />
//           </motion.button>
//         </div>
//       </motion.nav>

//       {/* Mobile Drawer: nav-এর বাইরে রাখা হয়েছে, নাহলে backdrop-blur এর কারণে fixed কাজ করবে না */}
//       <AnimatePresence>
//         {open && (
//           <>
//             <motion.div
//               key="overlay"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setOpen(false)}
//               className="fixed inset-0 z-60 bg-black/40 md:hidden"
//             />

//             <motion.aside
//               key="drawer"
//               variants={drawerVariants}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className="fixed inset-y-0 left-0 z-70 flex w-[80%] max-w-xs flex-col overflow-y-auto bg-white px-5 py-4 shadow-xl md:hidden"
//             >
//               <div className="mb-3 flex items-center justify-between">
//                 <Link to="/" onClick={() => setOpen(false)}>
//                   <img src={Logo} alt="Company Logo" className="w-22" />
//                 </Link>
//                 <button
//                   type="button"
//                   onClick={() => setOpen(false)}
//                   aria-label="Close navigation"
//                   className="rounded-lg border border-[#DCE9F1] p-2 text-[#1F3544]"
//                 >
//                   <X size={22} />
//                 </button>
//               </div>

//               {MENU.map((item) => (
//                 <motion.div key={item.label} variants={itemVariants}>
//                   {item.children ? (
//                     <>
//                       <button
//                         type="button"
//                         onClick={() => setMobileExplore((v) => !v)}
//                         aria-expanded={mobileExplore}
//                         className={mobileClass(item)}
//                       >
//                         {item.label}
//                         <ChevronDown
//                           size={17}
//                           className={`transition-transform ${mobileExplore ? "rotate-180" : ""}`}
//                         />
//                       </button>

//                       <AnimatePresence initial={false}>
//                         {mobileExplore && (
//                           <motion.div
//                             initial={{ height: 0, opacity: 0 }}
//                             animate={{ height: "auto", opacity: 1 }}
//                             exit={{ height: 0, opacity: 0 }}
//                             transition={{ duration: 0.25 }}
//                             className="overflow-hidden pl-4"
//                           >
//                             {item.children.map((child) => (
//                               <Link
//                                 key={child.path}
//                                 to={child.path}
//                                 onClick={() => setOpen(false)}
//                                 className={mobileClass(child)}
//                               >
//                                 {child.label}
//                                 <ChevronRight size={16} />
//                               </Link>
//                             ))}
//                           </motion.div>
//                         )}
//                       </AnimatePresence>
//                     </>
//                   ) : (
//                     <Link
//                       to={item.path}
//                       onClick={() => setOpen(false)}
//                       className={mobileClass(item)}
//                     >
//                       {item.label}
//                       <ChevronRight size={17} />
//                     </Link>
//                   )}
//                 </motion.div>
//               ))}

//               <motion.div variants={itemVariants}>
//                 <Link
//                   to="/#contact"
//                   onClick={() => setOpen(false)}
//                   className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 font-semibold text-white"
//                 >
//                   <Phone size={17} />
//                   Let's Connect
//                 </Link>
//               </motion.div>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Navbar;
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../../assets/logo.webp";

import { Phone, Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import AnimatedLogo from "./AnimatedLogo";

const MotionLink = motion.create(Link);

const MENU = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  {
    label: "Explore Us",
    children: [
      { label: "About Us", path: "/about" },
      { label: "News & Events", path: "/events" },
      { label: "Contact Us", path: "/contact" },
      { label: "Our Team", path: "/team" },
    ],
  },
  { label: "Gallery", path: "/gallery" },
];

const drawerVariants = {
  hidden: { x: "-100%" },
  visible: {
    x: 0,
    transition: { duration: 0.3, ease: "easeOut", staggerChildren: 0.06 },
  },
  exit: { x: "-100%", transition: { duration: 0.25, ease: "easeIn" } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: { opacity: 1, x: 0 },
};

const Navbar = () => {
  const [open, setOpen] = useState(false); // মোবাইল ড্রয়ার
  const [openMenu, setOpenMenu] = useState(null); // কোন ডেস্কটপ ড্রপডাউন খোলা
  const [mobileMenu, setMobileMenu] = useState(null); // কোন মোবাইল collapse খোলা
  const location = useLocation();

  const isActive = (item) => {
    if (item.children) return item.children.some(isActive);
    if (item.path === "/") return location.pathname === "/" && !location.hash;
    return location.pathname.startsWith(item.path);
  };

  const closeAll = () => {
    setOpen(false);
    setOpenMenu(null);
  };

  // পেজ বদলালে মেনু বন্ধ হবে, আর #hash থাকলে সেখানে স্ক্রল করবে
  useEffect(() => {
    closeAll();
    if (!location.hash) return;
    const timer = setTimeout(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => clearTimeout(timer);
  }, [location]);

  // Escape চাপলে বা বাইরে ক্লিক করলে বন্ধ
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeAll();
    const onPointer = (e) => {
      if (!e.target.closest("[data-dropdown]")) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // ড্রয়ার খোলা থাকলে পেছনের পেজ স্ক্রল হবে না
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = (e) => e.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const desktopClass = (item) =>
    `relative flex items-center gap-1 px-4 py-8 text-[15px] transition-colors ${
      isActive(item)
        ? "font-semibold text-[#2D6F9F]"
        : "text-[#5B7282] hover:text-[#1F3544]"
    }`;

  const mobileClass = (item) =>
    `flex w-full items-center justify-between border-b border-gray-100 px-3 py-4 text-sm ${
      isActive(item) ? "font-bold text-[#2D6F9F]" : "text-[#5B7282]"
    }`;

  const underline = (
    <motion.span
      layoutId="activeNavbar"
      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-orange-600"
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
    />
  );

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b border-[#DCE9F1] bg-white/80 shadow-sm backdrop-blur-lg"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/" className="py-0.5 md:py-0">
            <AnimatedLogo src={Logo} className="w-22 md:w-40" />
            {/* <img
              src={Logo}
              alt="Company Logo"
              className="w-22 object-contain md:w-40"
            /> */}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {MENU.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  data-dropdown
                  className="relative"
                  onPointerEnter={(e) =>
                    e.pointerType === "mouse" && setOpenMenu(item.label)
                  }
                  onPointerLeave={(e) =>
                    e.pointerType === "mouse" && setOpenMenu(null)
                  }
                  onBlur={(e) => {
                    if (
                      e.relatedTarget &&
                      !e.currentTarget.contains(e.relatedTarget)
                    )
                      setOpenMenu(null);
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      const mouse = e.nativeEvent.pointerType === "mouse";
                      setOpenMenu((v) =>
                        !mouse && v === item.label ? null : item.label,
                      );
                    }}
                    aria-expanded={openMenu === item.label}
                    className={desktopClass(item)}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${openMenu === item.label ? "rotate-180" : ""}`}
                    />
                    {isActive(item) && underline}
                  </button>

                  <AnimatePresence>
                    {openMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full w-52 rounded-xl border border-[#DCE9F1] bg-white p-2 shadow-lg"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            onClick={() => setOpenMenu(null)}
                            className={`block rounded-lg px-3 py-2.5 text-sm hover:bg-[#F1F7FB] ${
                              isActive(child)
                                ? "font-semibold text-[#2D6F9F]"
                                : "text-[#5B7282]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <MotionLink
                  key={item.path}
                  to={item.path}
                  whileHover={{ y: -3 }}
                  className={desktopClass(item)}
                >
                  {item.label}
                  {isActive(item) && underline}
                </MotionLink>
              ),
            )}
          </div>
          <MotionLink
            to="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 md:flex items-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#235A82] hidden "
          >
            <Phone size={16} />
            Let's Connect
          </MotionLink>
          {/* Mobile Toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => setOpen(true)}
            className="rounded-lg border border-[#DCE9F1] p-2 text-[#1F3544] md:hidden"
            aria-label="Open navigation"
            aria-expanded={open}
          >
            <Menu size={25} />
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Drawer: nav-এর বাইরে রাখা হয়েছে, নাহলে backdrop-blur এর কারণে fixed কাজ করবে না */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-60 bg-black/40 md:hidden"
            />

            <motion.aside
              key="drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 left-0 z-70 flex w-[80%] max-w-xs flex-col overflow-y-auto bg-white px-5 py-4 shadow-xl md:hidden"
            >
              <div className="mb-3 flex items-center justify-between">
                <Link to="/" onClick={() => setOpen(false)}>
                  <AnimatedLogo src={Logo} className="w-22" />
                </Link>
                {/* <Link to="/" onClick={() => setOpen(false)}>
                  <img src={Logo} alt="Company Logo" className="w-22" />
                </Link> */}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation"
                  className="rounded-lg border border-[#DCE9F1] p-2 text-[#1F3544]"
                >
                  <X size={22} />
                </button>
              </div>

              {MENU.map((item) => (
                <motion.div key={item.label} variants={itemVariants}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileMenu((v) =>
                            v === item.label ? null : item.label,
                          )
                        }
                        aria-expanded={mobileMenu === item.label}
                        className={mobileClass(item)}
                      >
                        {item.label}
                        <ChevronDown
                          size={17}
                          className={`transition-transform ${mobileMenu === item.label ? "rotate-180" : ""}`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileMenu === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden pl-4"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                onClick={() => setOpen(false)}
                                className={mobileClass(child)}
                              >
                                {child.label}
                                <ChevronRight size={16} />
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className={mobileClass(item)}
                    >
                      {item.label}
                      <ChevronRight size={17} />
                    </Link>
                  )}
                </motion.div>
              ))}

              <motion.div variants={itemVariants}>
                <Link
                  to="/#contact"
                  onClick={() => setOpen(false)}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 font-semibold text-white"
                >
                  <Phone size={17} />
                  Let's Connect
                </Link>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
