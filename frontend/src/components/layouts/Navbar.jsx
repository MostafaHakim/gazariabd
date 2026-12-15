import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../../assets/logo.png";
import MobileLogo from "../../assets/logo2.png";
import { Phone, Menu, X, ChevronRight } from "lucide-react";

const MotionLink = motion.create(Link);

const MENU = [
  { label: "Home", path: "/", type: "route" },
  { label: "Products", path: "/products", type: "route" },
  { label: "Work", path: "/#work", type: "anchor" },
  { label: "About", path: "/#about", type: "anchor" },
  { label: "Contact", path: "/#contact", type: "anchor" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const mobileMenuVariants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.35,
      ease: "easeInOut",
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.25,
      ease: "easeInOut",
    },
  },
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (item) => {
    if (item.type === "anchor") {
      return (
        location.pathname === "/" &&
        location.hash === item.path.replace("/", "").replace("/", "#")
      );
    }

    if (item.path === "/") {
      return location.pathname === "/" && !location.hash;
    }

    return location.pathname.startsWith(item.path);
  };

  const handleClick = (item) => {
    setOpen(false);

    if (item.type === "anchor" && location.pathname === "/") {
      const id = item.path.split("#")[1];

      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-[#DCE9F1] bg-white/95 shadow-sm backdrop-blur-lg"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Desktop Logo */}
        <Link to="/" className="hidden md:block">
          <motion.img
            src={Logo}
            alt="Company Logo"
            whileHover={{ scale: 1.04 }}
            className="w-40 object-contain"
          />
        </Link>

        {/* Mobile Logo */}
        <Link to="/" className="md:hidden py-0.5">
          <motion.img
            src={Logo}
            alt="Company Logo"
            className="w-22 object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hidden items-center gap-1 md:flex"
        >
          {MENU.map((item) => (
            <MotionLink
              key={item.path}
              to={item.path}
              variants={itemVariants}
              onClick={() => handleClick(item)}
              whileHover={{ y: -3 }}
              className={`relative px-4 py-8 text-[15px] transition-colors ${
                isActive(item)
                  ? "font-semibold text-[#2D6F9F]"
                  : "text-[#5B7282] hover:text-[#1F3544]"
              }`}
            >
              {item.label}

              {isActive(item) && (
                <motion.span
                  layoutId="activeNavbar"
                  className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-orange-600"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
            </MotionLink>
          ))}

          {/* Contact Button */}
          <MotionLink
            to="/#contact"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 5px 15px rgba(45,111,159,0.25)",
            }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 flex items-center gap-2 rounded-full bg-[#2D6F9F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#235A82]"
          >
            <Phone size={16} />
            Let's Connect
          </MotionLink>
        </motion.div>

        {/* Mobile Toggle */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-[#DCE9F1] p-2 text-[#1F3544] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={open ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X size={25} /> : <Menu size={25} />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden border-t border-[#DCE9F1] bg-white md:hidden"
          >
            <motion.div
              variants={containerVariants}
              className="mx-auto flex max-w-7xl flex-col px-5 py-4"
            >
              {MENU.map((item) => (
                <motion.div key={item.path} variants={itemVariants}>
                  <MotionLink
                    to={item.path}
                    onClick={() => handleClick(item)}
                    className={`flex items-center justify-between border-b border-gray-100 px-3 py-4 text-sm ${
                      isActive(item)
                        ? "font-bold text-[#2D6F9F]"
                        : "text-[#5B7282]"
                    }`}
                  >
                    {item.label}
                    <ChevronRight size={17} />
                  </MotionLink>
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
