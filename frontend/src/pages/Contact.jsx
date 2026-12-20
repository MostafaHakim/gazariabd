// import { useEffect, useState } from "react";
// import {
//   Mail,
//   MailAlert,
//   MapPin,
//   MapPinCheck,
//   MessageCircle,
//   Phone,
//   PhoneCall,
// } from "lucide-react";
// import PageHeader from "../components/PageHeader";

// /* ============================================================
//    CONTACT DETAILS  -  replace the placeholders below
//    (same placeholders are still in Footer.jsx and Main.jsx)
// ============================================================ */
// const CONTACT = {
//   email: "info@company.com",
//   phoneText: "+880 1XXXXXXXXX",
//   phoneHref: "+8801XXXXXXXXX", // digits only, with country code
//   whatsapp: "", // e.g. "8801XXXXXXXXX" (digits only). Leave empty to hide the button.
//   address: "Company Address, Narayanganj, Bangladesh",
// };

// const PRODUCT_TYPES = [
//   "Woven elastic",
//   "Knitted elastic",
//   "Jacquard elastic",
//   "Printed elastic",
//   "Plush elastic",
//   "Special elastic",
//   "Not sure yet",
// ];

// const QUOTE_CHECKLIST = [
//   "Elastic type and width (in mm)",
//   "Colour, or a sample to match",
//   "Stretch and recovery you need",
//   "Quantity and the date you need it by",
//   "Whether you need a sample first",
// ];

// const emptyForm = {
//   name: "",
//   company: "",
//   email: "",
//   phone: "",
//   product: PRODUCT_TYPES[0],
//   message: "",
// };

// const inputClass =
//   "mt-1.5 block w-full rounded-md border border-[#C5D8E6] bg-white px-3.5 py-3 text-[#142C3B] placeholder:text-gray-400 focus:border-[#2D6F9F] focus:outline-none focus:ring-2 focus:ring-[#5BB9F0]/50 aria-[invalid=true]:border-red-600";

// const Field = ({ id, label, required, error, children }) => (
//   <div>
//     <label htmlFor={id} className="text-sm font-semibold text-[#142C3B]">
//       {label}
//       {required ? (
//         <span className="text-red-700" aria-hidden="true">
//           {" "}
//           *
//         </span>
//       ) : (
//         <span className="font-normal text-gray-500"> (optional)</span>
//       )}
//     </label>
//     {children}
//     {error && (
//       <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
//         {error}
//       </p>
//     )}
//   </div>
// );

// const Contact = () => {
//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});
//   const [sent, setSent] = useState(false);

//   useEffect(() => {
//     document.title = "Contact us - Gazaria Group Of Industries";
//   }, []);

//   const update = (e) => {
//     setSent(false);
//     setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
//   };

//   const validate = () => {
//     const e = {};
//     if (!form.name.trim()) e.name = "Enter your name.";
//     if (!form.email.trim()) e.email = "Enter your email address.";
//     else if (!/^\S+@\S+\.\S+$/.test(form.email))
//       e.email = "Enter a valid email address, like name@company.com.";
//     if (!form.message.trim())
//       e.message = "Describe what you need, even in a few words.";
//     return e;
//   };

//   // The enquiry text is shared by the email and WhatsApp buttons
//   const enquiryText = () =>
//     [
//       `Name: ${form.name}`,
//       form.company && `Company: ${form.company}`,
//       form.phone && `Phone: ${form.phone}`,
//       `Email: ${form.email}`,
//       `Product: ${form.product}`,
//       "",
//       form.message,
//     ]
//       .filter((l) => l !== "" && l !== false)
//       .join("\n");

//   const onSubmit = (ev) => {
//     ev.preventDefault();
//     const found = validate();
//     setErrors(found);
//     if (Object.keys(found).length) {
//       document.getElementById(Object.keys(found)[0])?.focus();
//       return;
//     }
//     const subject = `Enquiry: ${form.product}${
//       form.company ? ` - ${form.company}` : ""
//     }`;
//     window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
//       subject,
//     )}&body=${encodeURIComponent(enquiryText())}`;
//     setSent(true);
//   };

//   const whatsappHref = CONTACT.whatsapp
//     ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
//         form.message
//           ? enquiryText()
//           : "Hello, I would like to ask about elastic.",
//       )}`
//     : null;

//   const details = [
//     { icon: MapPinCheck, label: "Factory", text: CONTACT.address },
//     {
//       icon: PhoneCall,
//       label: "Phone",
//       text: CONTACT.phoneText,
//       href: `tel:${CONTACT.phoneHref}`,
//     },
//     {
//       icon: MailAlert,
//       label: "Email",
//       text: CONTACT.email,
//       href: `mailto:${CONTACT.email}`,
//     },
//   ];

//   return (
//     <main>
//       <PageHeader
//         title="Send us your elastic requirement."
//         intro="Tell us the type, width and quantity you need. We will reply with what we can make for you and anything else we need to know."
//       />

//       <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
//         <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
//           {/* ============ FORM ============ */}
//           <form
//             onSubmit={onSubmit}
//             noValidate
//             className="space-y-5 lg:col-span-7"
//           >
//             <h2 className="text-2xl font-bold text-[#142C3B]">Your enquiry</h2>

//             <div className="grid gap-5 sm:grid-cols-2">
//               <Field id="name" label="Your name" required error={errors.name}>
//                 <input
//                   id="name"
//                   name="name"
//                   autoComplete="name"
//                   value={form.name}
//                   onChange={update}
//                   aria-invalid={!!errors.name}
//                   aria-describedby={errors.name ? "name-error" : undefined}
//                   className={inputClass}
//                 />
//               </Field>
//               <Field id="company" label="Company">
//                 <input
//                   id="company"
//                   name="company"
//                   autoComplete="organization"
//                   value={form.company}
//                   onChange={update}
//                   className={inputClass}
//                 />
//               </Field>
//               <Field id="email" label="Email" required error={errors.email}>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   value={form.email}
//                   onChange={update}
//                   aria-invalid={!!errors.email}
//                   aria-describedby={errors.email ? "email-error" : undefined}
//                   className={inputClass}
//                 />
//               </Field>
//               <Field id="phone" label="Phone or WhatsApp">
//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   autoComplete="tel"
//                   value={form.phone}
//                   onChange={update}
//                   className={inputClass}
//                 />
//               </Field>
//             </div>

//             <Field id="product" label="Elastic type" required>
//               <select
//                 id="product"
//                 name="product"
//                 value={form.product}
//                 onChange={update}
//                 className={inputClass}
//               >
//                 {PRODUCT_TYPES.map((t) => (
//                   <option key={t}>{t}</option>
//                 ))}
//               </select>
//             </Field>

//             <Field
//               id="message"
//               label="What do you need?"
//               required
//               error={errors.message}
//             >
//               <textarea
//                 id="message"
//                 name="message"
//                 rows={6}
//                 value={form.message}
//                 onChange={update}
//                 placeholder="Width, colour, quantity, delivery date..."
//                 aria-invalid={!!errors.message}
//                 aria-describedby={errors.message ? "message-error" : undefined}
//                 className={inputClass}
//               />
//             </Field>

//             <div className="flex flex-wrap items-center gap-3 pt-1">
//               <button
//                 type="submit"
//                 className="rounded-full bg-[#2D6F9F] px-7 py-3.5 font-semibold text-white transition hover:bg-[#235A82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
//               >
//                 Send enquiry by email
//               </button>
//               {whatsappHref && (
//                 <a
//                   href={whatsappHref}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="inline-flex items-center gap-2 rounded-full border border-[#2D6F9F] px-6 py-3.5 font-semibold text-[#2D6F9F] transition hover:bg-[#2D6F9F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
//                 >
//                   <MessageCircle size={18} /> Send on WhatsApp
//                 </a>
//               )}
//             </div>

//             <p
//               role="status"
//               aria-live="polite"
//               className={`text-sm leading-6 text-[#142C3B] ${sent ? "" : "hidden"}`}
//             >
//               Your email app should open with this enquiry filled in. If nothing
//               opens, write to us at{" "}
//               <a
//                 className="font-semibold underline"
//                 href={`mailto:${CONTACT.email}`}
//               >
//                 {CONTACT.email}
//               </a>
//               .
//             </p>
//           </form>

//           {/* ============ DETAILS ============ */}
//           <aside className="space-y-10 lg:col-span-5">
//             <div>
//               <h2 className="text-2xl font-bold text-[#142C3B]">
//                 Reach us directly
//               </h2>
//               <ul className="mt-6 divide-y divide-[#DCE9F1] border-y border-[#DCE9F1]">
//                 {details.map(({ icon: Icon, label, text, href }) => (
//                   <li key={label} className="flex gap-4 py-4">
//                     <Icon
//                       size={20}
//                       className="mt-0.5 shrink-0 text-[#2D6F9F]"
//                     />
//                     <div>
//                       <p className="text-sm font-semibold text-[#142C3B]">
//                         {label}
//                       </p>
//                       {href ? (
//                         <a
//                           href={href}
//                           className="text-gray-600 underline-offset-4 hover:text-[#2D6F9F] hover:underline"
//                         >
//                           {text}
//                         </a>
//                       ) : (
//                         <p className="text-gray-600">{text}</p>
//                       )}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="border-t-4 border-[#142C3B] bg-[#F3F7FA] p-6">
//               <h3 className="text-lg font-bold text-[#142C3B]">
//                 For a faster quote, include
//               </h3>
//               <ul className="mt-4 space-y-2.5 text-sm leading-6 text-gray-700">
//                 {QUOTE_CHECKLIST.map((item) => (
//                   <li key={item} className="flex gap-3">
//                     <span
//                       aria-hidden="true"
//                       className="mt-2 h-1.5 w-4 shrink-0 rounded-full bg-[#5BB9F0]"
//                     />
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </aside>
//         </div>
//       </section>

//       {/* ============ MAP ============ */}
//       <section
//         aria-label="Factory location"
//         className="border-t border-[#DCE9F1]"
//       >
//         <iframe
//           title="Gazaria factory location map"
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7310.10391271544!2d90.52345813671637!3d23.638310283669195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b389e8718e8b%3A0x9a764765d4ba6cd!2sGazaria%20Elastic%20Industries%20ltd!5e0!3m2!1sen!2sus!4v1797688537152!5m2!1sen!2sus"
//           loading="lazy"
//           referrerPolicy="no-referrer-when-downgrade"
//           className="block h-80 w-full border-0 md:h-96"
//         />
//       </section>
//     </main>
//   );
// };

// export default Contact;

import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  MailAlert,
  MapPinCheck,
  MessageCircle,
  PhoneCall,
  MapPin,
  ExternalLink,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import PageHeader from "../components/PageHeader";

/* ============================================================
   LEAFLET DEFAULT MARKER ICON FIX
============================================================ */

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

/* ============================================================
   CONTACT DETAILS
============================================================ */

const CONTACT = {
  email: "info@company.com",
  phoneText: "+880 1XXXXXXXXX",
  phoneHref: "+8801XXXXXXXXX",
  whatsapp: "",
  address: "Company Address, Narayanganj, Bangladesh",
};

/* ============================================================
   COMPANY LOCATIONS
============================================================ */

const COMPANY_LOCATIONS = [
  {
    id: 1,
    name: "Gazaria Elastic Industries Ltd.",
    type: "Elastic Manufacturing",
    position: [23.64145224680292, 90.53051771004017],
    address: "Narayanganj, Bangladesh",
  },
  {
    id: 2,
    name: "Gazaria Accessories Ltd.",
    type: "Accessories Manufacturing",
    position: [23.640197279834332, 90.53105528344611],

    address: "Narayanganj, Bangladesh",
  },
  {
    id: 3,
    name: "MegaBox Limited",
    type: "Packaging & Manufacturing",
    position: [23.64712122751918, 90.53774300655783],
    address: "Narayanganj, Bangladesh",
  },
  {
    id: 4,
    name: "Prisma Textile Limited",
    type: "Garments & Textile",
    position: [23.624571769958298, 90.60477490167479],
    address: "Narayanganj, Bangladesh",
  },
];

/* ============================================================
   ANIMATION VARIANTS
============================================================ */

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const slideFromLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

const slideFromRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

const stagger = (delay = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: 0.1 } },
});

const viewportOnce = { once: true, amount: 0.2 };

/* ============================================================
   AUTO FIT ALL COMPANY LOCATIONS
============================================================ */

const MapAutoFit = () => {
  const map = useMap();

  useEffect(() => {
    const bounds = L.latLngBounds(
      COMPANY_LOCATIONS.map((company) => company.position),
    );

    map.fitBounds(bounds, {
      padding: [60, 60],
      maxZoom: 15,
    });
  }, [map]);

  return null;
};

/* ============================================================
   COMPANY MAP
============================================================ */

const CompanyMap = () => {
  return (
    <MapContainer
      center={[23.642, 90.53]}
      zoom={14}
      scrollWheelZoom={false}
      zoomControl={true}
      className="h-[450px] w-full rounded-xl z-0"
    >
      {/* GOOGLE MAPS STYLE TILE LAYER */}

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />

      {/* COMPANY MARKERS */}

      {COMPANY_LOCATIONS.map((company) => (
        <Marker key={company.id} position={company.position}>
          {/* ALWAYS VISIBLE COMPANY NAME */}

          <Tooltip
            permanent
            direction="right"
            offset={[12, -5]}
            opacity={1}
            className="company-map-label"
          >
            <span>{company.name}</span>
          </Tooltip>

          {/* MARKER POPUP */}

          <Popup>
            <div className="min-w-[190px]">
              <h3 className="font-bold text-[#142C3B]">{company.name}</h3>

              <p className="mt-1 text-sm text-gray-600">{company.type}</p>

              <p className="mt-1 text-xs text-gray-500">{company.address}</p>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${company.position[0]},${company.position[1]}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#2D6F9F]"
              >
                Get Directions
                <ExternalLink size={13} />
              </a>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* AUTO FIT ALL MARKERS */}

      <MapAutoFit />
    </MapContainer>
  );
};

/* ============================================================
   PRODUCT TYPES
============================================================ */

const PRODUCT_TYPES = [
  "Woven elastic",
  "Knitted elastic",
  "Jacquard elastic",
  "Printed elastic",
  "Plush elastic",
  "Special elastic",
  "Not sure yet",
];

const QUOTE_CHECKLIST = [
  "Elastic type and width (in mm)",
  "Colour, or a sample to match",
  "Stretch and recovery you need",
  "Quantity and the date you need it by",
  "Whether you need a sample first",
];

const emptyForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: PRODUCT_TYPES[0],
  message: "",
};

const inputClass =
  "mt-1.5 block w-full rounded-md border border-[#C5D8E6] bg-white px-3.5 py-3 text-[#142C3B] placeholder:text-gray-400 focus:border-[#2D6F9F] focus:outline-none focus:ring-2 focus:ring-[#5BB9F0]/50 aria-[invalid=true]:border-red-600";

/* ============================================================
   FORM FIELD
============================================================ */

const Field = ({ id, label, required, error, children }) => (
  <motion.div variants={fadeUp}>
    <label htmlFor={id} className="text-sm font-semibold text-[#142C3B]">
      {label}

      {required ? (
        <span className="text-red-700" aria-hidden="true">
          {" "}
          *
        </span>
      ) : (
        <span className="font-normal text-gray-500"> (optional)</span>
      )}
    </label>

    {children}

    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          key="error"
          id={`${id}-error`}
          initial={{ opacity: 0, y: -6, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -6, height: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1.5 overflow-hidden text-sm text-red-700"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </motion.div>
);

/* ============================================================
   CONTACT PAGE
============================================================ */

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = "Contact us - Gazaria Group Of Industries";
  }, []);

  const update = (e) => {
    setSent(false);

    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    const e = {};

    if (!form.name.trim()) {
      e.name = "Enter your name.";
    }

    if (!form.email.trim()) {
      e.email = "Enter your email address.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      e.email = "Enter a valid email address, like name@company.com.";
    }

    if (!form.message.trim()) {
      e.message = "Describe what you need, even in a few words.";
    }

    return e;
  };

  const enquiryText = () =>
    [
      `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      form.phone && `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Product: ${form.product}`,
      "",
      form.message,
    ]
      .filter((l) => l !== "" && l !== false)
      .join("\n");

  const onSubmit = (ev) => {
    ev.preventDefault();

    const found = validate();
    setErrors(found);

    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    const subject = `Enquiry: ${form.product}${
      form.company ? ` - ${form.company}` : ""
    }`;

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(enquiryText())}`;

    setSent(true);
  };

  const whatsappHref = CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
        form.message
          ? enquiryText()
          : "Hello, I would like to ask about elastic.",
      )}`
    : null;

  const details = [
    {
      icon: MapPinCheck,
      label: "Factory",
      text: CONTACT.address,
    },
    {
      icon: PhoneCall,
      label: "Phone",
      text: CONTACT.phoneText,
      href: `tel:${CONTACT.phoneHref}`,
    },
    {
      icon: MailAlert,
      label: "Email",
      text: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <PageHeader
          title="Send us your elastic requirement."
          intro="Tell us the type, width and quantity you need. We will reply with what we can make for you and anything else we need to know."
        />

        {/* =====================================================
            CONTACT FORM AND DETAILS
        ===================================================== */}

        <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* CONTACT FORM */}

            <motion.form
              onSubmit={onSubmit}
              noValidate
              className="space-y-5 lg:col-span-7"
              variants={stagger(0.07)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <motion.h2
                variants={slideFromLeft}
                className="text-2xl font-bold text-[#142C3B]"
              >
                Your enquiry
              </motion.h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your name" required error={errors.name}>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass}
                  />
                </Field>

                <Field id="company" label="Company">
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    value={form.company}
                    onChange={update}
                    className={inputClass}
                  />
                </Field>

                <Field id="email" label="Email" required error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass}
                  />
                </Field>

                <Field id="phone" label="Phone or WhatsApp">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update}
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field id="product" label="Elastic type" required>
                <select
                  id="product"
                  name="product"
                  value={form.product}
                  onChange={update}
                  className={inputClass}
                >
                  {PRODUCT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>

              <Field
                id="message"
                label="What do you need?"
                required
                error={errors.message}
              >
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="Width, colour, quantity, delivery date..."
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={inputClass}
                />
              </Field>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="rounded-full bg-[#2D6F9F] px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#235A82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
                >
                  Send enquiry by email
                </motion.button>

                {whatsappHref && (
                  <motion.a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#2D6F9F] px-6 py-3.5 font-semibold text-[#2D6F9F] transition-colors hover:bg-[#2D6F9F] hover:text-white"
                  >
                    <MessageCircle size={18} />
                    Send on WhatsApp
                  </motion.a>
                )}
              </motion.div>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    key="sent"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden text-sm leading-6 text-[#142C3B]"
                  >
                    Your email app should open with this enquiry filled in. If
                    nothing opens, write to us at{" "}
                    <a
                      className="font-semibold underline"
                      href={`mailto:${CONTACT.email}`}
                    >
                      {CONTACT.email}
                    </a>
                    .
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>

            {/* CONTACT DETAILS */}

            <motion.aside
              className="space-y-10 lg:col-span-5"
              variants={stagger(0.12)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <motion.div variants={slideFromRight}>
                <h2 className="text-2xl font-bold text-[#142C3B]">
                  Reach us directly
                </h2>

                <motion.ul
                  variants={stagger(0.1)}
                  className="mt-6 divide-y divide-[#DCE9F1] border-y border-[#DCE9F1]"
                >
                  {details.map(({ icon: Icon, label, text, href }) => (
                    <motion.li
                      key={label}
                      variants={fadeUp}
                      className="flex gap-4 py-4"
                    >
                      <Icon
                        size={20}
                        className="mt-0.5 shrink-0 text-[#2D6F9F]"
                      />

                      <div>
                        <p className="text-sm font-semibold text-[#142C3B]">
                          {label}
                        </p>

                        {href ? (
                          <a
                            href={href}
                            className="text-gray-600 underline-offset-4 hover:text-[#2D6F9F] hover:underline"
                          >
                            {text}
                          </a>
                        ) : (
                          <p className="text-gray-600">{text}</p>
                        )}
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              <motion.div
                variants={slideFromRight}
                className="border-t-4 border-[#142C3B] bg-[#F3F7FA] p-6"
              >
                <h3 className="text-lg font-bold text-[#142C3B]">
                  For a faster quote, include
                </h3>

                <motion.ul
                  variants={stagger(0.08)}
                  className="mt-4 space-y-2.5 text-sm leading-6 text-gray-700"
                >
                  {QUOTE_CHECKLIST.map((item) => (
                    <motion.li
                      key={item}
                      variants={fadeUp}
                      className="flex gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-4 shrink-0 rounded-full bg-[#5BB9F0]"
                      />
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.aside>
          </div>
        </section>

        {/* =====================================================
            ALL COMPANY LOCATIONS MAP
        ===================================================== */}

        <section
          aria-label="Company locations"
          className="border-t border-[#DCE9F1] bg-[#F7FAFC] py-16"
        >
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              className="mb-8 text-center"
              variants={stagger(0.12)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <motion.span
                variants={fadeUp}
                className="block text-sm font-bold uppercase tracking-[0.2em] text-[#2D6F9F]"
              >
                Our Locations
              </motion.span>

              <motion.h2
                variants={fadeUp}
                className="mt-3 text-3xl font-bold text-[#142C3B] md:text-4xl"
              >
                Find Our Companies
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mx-auto mt-3 max-w-2xl text-gray-600"
              >
                Explore the locations of our companies on the map. Select any
                marker to view company details and directions.
              </motion.p>
            </motion.div>

            {/* MAP */}

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="overflow-hidden rounded-xl border border-[#DCE9F1] bg-white shadow-lg"
            >
              <CompanyMap />
            </motion.div>

            {/* COMPANY LOCATION CARDS */}

            <motion.div
              className="mt-8 grid gap-5 md:grid-cols-3"
              variants={stagger(0.15)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              {COMPANY_LOCATIONS.map((company) => (
                <motion.div
                  key={company.id}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="rounded-xl border border-[#DCE9F1] bg-white p-6 shadow-sm hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F9] text-[#2D6F9F]">
                      <MapPin size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#142C3B]">
                        {company.name}
                      </h3>

                      <p className="mt-1 text-sm text-[#2D6F9F]">
                        {company.type}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-gray-500">
                    {company.address}
                  </p>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${company.position[0]},${company.position[1]}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2D6F9F] hover:text-[#142C3B]"
                  >
                    Get Directions
                    <ExternalLink size={15} />
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
};

export default Contact;
