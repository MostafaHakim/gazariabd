// import React from "react";
// import { motion } from "framer-motion";
// import {
//   FaFacebookSquare,
//   FaLinkedin,
//   FaInstagramSquare,
// } from "react-icons/fa";
// import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";

// import Logo from "../../assets/logo.png";

// const quickLinks = [
//   { name: "Home", href: "#home" },
//   { name: "About Us", href: "#about" },
//   { name: "Our Services", href: "#services" },
//   { name: "Our Work", href: "#work" },
//   { name: "Contact Us", href: "#contact" },
// ];

// const services = [
//   "Elastic Manufacturing",
//   "Knitting & Weaving",
//   "Dyeing & Finishing",
//   "Quality Control",
//   "Custom Production",
// ];

// const Footer = () => {
//   return (
//     <footer className="bg-[#142C3B] text-white">
//       {/* Main Footer */}
//       <div className="mx-auto max-w-7xl px-6 py-16">
//         <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
//           {/* Company Info */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//           >
//             <img
//               src={Logo}
//               alt="Company Logo"
//               className="mb-6 w-40 rounded bg-white p-2 object-contain"
//             />

//             <p className="max-w-xs text-sm leading-7 text-gray-300">
//               We are committed to delivering premium quality elastic products
//               through innovation, advanced technology and international
//               manufacturing standards.
//             </p>

//             {/* Social Links */}
//             <div className="mt-6 flex gap-3">
//               {[
//                 { icon: FaFacebookSquare, href: "#" },
//                 { icon: FaLinkedin, href: "#" },
//                 { icon: FaInstagramSquare, href: "#" },
//               ].map((social, index) => (
//                 <motion.a
//                   key={index}
//                   href={social.href}
//                   whileHover={{ y: -5, scale: 1.1 }}
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-[#2D6F9F]"
//                 >
//                   <social.icon size={18} />
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//           >
//             <h3 className="mb-6 text-lg font-semibold">Quick Links</h3>

//             <ul className="space-y-4">
//               {quickLinks.map((link) => (
//                 <li key={link.name}>
//                   <a
//                     href={link.href}
//                     className="group flex items-center gap-2 text-sm text-gray-300 transition hover:text-white"
//                   >
//                     <ArrowUpRight
//                       size={15}
//                       className="text-[#3B9BD5] transition group-hover:translate-x-1"
//                     />
//                     {link.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Services */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             <h3 className="mb-6 text-lg font-semibold">Our Services</h3>

//             <ul className="space-y-4">
//               {services.map((service) => (
//                 <li
//                   key={service}
//                   className="text-sm text-gray-300 transition hover:translate-x-1 hover:text-white"
//                 >
//                   {service}
//                 </li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Contact Info */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//           >
//             <h3 className="mb-6 text-lg font-semibold">Contact Us</h3>

//             <div className="space-y-5">
//               <div className="flex gap-3">
//                 <MapPin className="mt-1 shrink-0 text-[#3B9BD5]" size={20} />
//                 <p className="text-sm leading-6 text-gray-300">
//                   Company Address, Narayanganj, Bangladesh
//                 </p>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Phone className="shrink-0 text-[#3B9BD5]" size={19} />
//                 <a
//                   href="tel:+8801XXXXXXXXX"
//                   className="text-sm text-gray-300 hover:text-white"
//                 >
//                   +880 1XXXXXXXXX
//                 </a>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Mail className="shrink-0 text-[#3B9BD5]" size={19} />
//                 <a
//                   href="mailto:info@company.com"
//                   className="break-all text-sm text-gray-300 hover:text-white"
//                 >
//                   info@company.com
//                 </a>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="border-t border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row">
//           <p className="text-sm text-gray-400">
//             © {new Date().getFullYear()} All Rights Reserved.
//           </p>

//           <div className="flex gap-6 text-sm text-gray-400">
//             <a href="#privacy" className="transition hover:text-white">
//               Privacy Policy
//             </a>

//             <a href="#terms" className="transition hover:text-white">
//               Terms & Conditions
//             </a>
//           </div>

//           <p className="text-sm text-gray-400">Designed with Excellence.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookSquare,
  FaLinkedin,
  FaInstagramSquare,
} from "react-icons/fa";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

import Logo from "../../assets/logo.png";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Services", href: "#services" },
  { name: "Our Work", href: "#work" },
  { name: "Contact Us", href: "#contact" },
];

const services = [
  "Elastic Manufacturing",
  "Knitting & Weaving",
  "Dyeing & Finishing",
  "Quality Control",
  "Custom Production",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const headingVariants = {
  hidden: { width: 0 },
  visible: {
    width: "45px",
    transition: {
      duration: 0.7,
      delay: 0.3,
    },
  },
};

const Footer = () => {
  return (
    <footer className="overflow-hidden bg-[#142C3B] text-white">
      {/* Main Footer */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <motion.img
              src={Logo}
              alt="Company Logo"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.04 }}
              className="mb-6 w-40 rounded bg-white p-2 object-contain"
            />

            <p className="max-w-xs text-sm leading-7 text-gray-300">
              We are committed to delivering premium quality elastic products
              through innovation, advanced technology and international
              manufacturing standards.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {[
                { icon: FaFacebookSquare, href: "#", label: "Facebook" },
                { icon: FaLinkedin, href: "#", label: "LinkedIn" },
                { icon: FaInstagramSquare, href: "#", label: "Instagram" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.4 + index * 0.15,
                    type: "spring",
                    stiffness: 200,
                  }}
                  whileHover={{
                    y: -7,
                    rotate: 8,
                    scale: 1.15,
                    backgroundColor: "#2D6F9F",
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-2 text-lg font-semibold">Quick Links</h3>

            <motion.div
              variants={headingVariants}
              className="mb-6 h-[2px] bg-[#3B9BD5]"
            />

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 7 }}
                    className="group flex items-center gap-2 text-sm text-gray-300 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={15}
                      className="text-[#3B9BD5] transition-transform group-hover:rotate-45"
                    />
                    {link.name}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-2 text-lg font-semibold">Our Services</h3>

            <motion.div
              variants={headingVariants}
              className="mb-6 h-[2px] bg-[#3B9BD5]"
            />

            <ul className="space-y-4">
              {services.map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + index * 0.1 }}
                  whileHover={{ x: 7, color: "#FFFFFF" }}
                  className="cursor-pointer text-sm text-gray-300"
                >
                  {service}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-2 text-lg font-semibold">Contact Us</h3>

            <motion.div
              variants={headingVariants}
              className="mb-6 h-[2px] bg-[#3B9BD5]"
            />

            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  text: "Company Address, Narayanganj, Bangladesh",
                  href: null,
                },
                {
                  icon: Phone,
                  text: "+880 1XXXXXXXXX",
                  href: "tel:+8801XXXXXXXXX",
                },
                {
                  icon: Mail,
                  text: "info@company.com",
                  href: "mailto:info@company.com",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.15 }}
                  whileHover={{ x: 5 }}
                  className="flex gap-3"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="mt-1 shrink-0 text-[#3B9BD5]"
                  >
                    <item.icon size={20} />
                  </motion.div>

                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm leading-6 text-gray-300 transition hover:text-white"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-sm leading-6 text-gray-300">
                      {item.text}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-t border-white/10"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-400">
            <motion.a
              href="#privacy"
              whileHover={{ color: "#FFFFFF", y: -2 }}
              className="transition"
            >
              Privacy Policy
            </motion.a>

            <motion.a
              href="#terms"
              whileHover={{ color: "#FFFFFF", y: -2 }}
              className="transition"
            >
              Terms & Conditions
            </motion.a>
          </div>

          <p className="text-sm text-gray-400">Designed with Excellence.</p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
