import { useEffect, useState } from "react";
import {
  Mail,
  MailAlert,
  MapPin,
  MapPinCheck,
  MessageCircle,
  Phone,
  PhoneCall,
} from "lucide-react";
import PageHeader from "../components/PageHeader";

/* ============================================================
   CONTACT DETAILS  -  replace the placeholders below
   (same placeholders are still in Footer.jsx and Main.jsx)
============================================================ */
const CONTACT = {
  email: "info@company.com",
  phoneText: "+880 1XXXXXXXXX",
  phoneHref: "+8801XXXXXXXXX", // digits only, with country code
  whatsapp: "", // e.g. "8801XXXXXXXXX" (digits only). Leave empty to hide the button.
  address: "Company Address, Narayanganj, Bangladesh",
};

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

const Field = ({ id, label, required, error, children }) => (
  <div>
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
    {error && (
      <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
        {error}
      </p>
    )}
  </div>
);

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = "Contact us - Gazaria Group Of Industries";
  }, []);

  const update = (e) => {
    setSent(false);
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter your name.";
    if (!form.email.trim()) e.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Enter a valid email address, like name@company.com.";
    if (!form.message.trim())
      e.message = "Describe what you need, even in a few words.";
    return e;
  };

  // The enquiry text is shared by the email and WhatsApp buttons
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
    { icon: MapPinCheck, label: "Factory", text: CONTACT.address },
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
    <main>
      <PageHeader
        title="Send us your elastic requirement."
        intro="Tell us the type, width and quantity you need. We will reply with what we can make for you and anything else we need to know."
      />

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ============ FORM ============ */}
          <form
            onSubmit={onSubmit}
            noValidate
            className="space-y-5 lg:col-span-7"
          >
            <h2 className="text-2xl font-bold text-[#142C3B]">Your enquiry</h2>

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
                aria-describedby={errors.message ? "message-error" : undefined}
                className={inputClass}
              />
            </Field>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="rounded-full bg-[#2D6F9F] px-7 py-3.5 font-semibold text-white transition hover:bg-[#235A82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
              >
                Send enquiry by email
              </button>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2D6F9F] px-6 py-3.5 font-semibold text-[#2D6F9F] transition hover:bg-[#2D6F9F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
                >
                  <MessageCircle size={18} /> Send on WhatsApp
                </a>
              )}
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`text-sm leading-6 text-[#142C3B] ${sent ? "" : "hidden"}`}
            >
              Your email app should open with this enquiry filled in. If nothing
              opens, write to us at{" "}
              <a
                className="font-semibold underline"
                href={`mailto:${CONTACT.email}`}
              >
                {CONTACT.email}
              </a>
              .
            </p>
          </form>

          {/* ============ DETAILS ============ */}
          <aside className="space-y-10 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold text-[#142C3B]">
                Reach us directly
              </h2>
              <ul className="mt-6 divide-y divide-[#DCE9F1] border-y border-[#DCE9F1]">
                {details.map(({ icon: Icon, label, text, href }) => (
                  <li key={label} className="flex gap-4 py-4">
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
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t-4 border-[#142C3B] bg-[#F3F7FA] p-6">
              <h3 className="text-lg font-bold text-[#142C3B]">
                For a faster quote, include
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-gray-700">
                {QUOTE_CHECKLIST.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-4 shrink-0 rounded-full bg-[#5BB9F0]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ MAP ============ */}
      <section
        aria-label="Factory location"
        className="border-t border-[#DCE9F1]"
      >
        <iframe
          title="Gazaria factory location map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7310.10391271544!2d90.52345813671637!3d23.638310283669195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b389e8718e8b%3A0x9a764765d4ba6cd!2sGazaria%20Elastic%20Industries%20ltd!5e0!3m2!1sen!2sus!4v1797688537152!5m2!1sen!2sus"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-80 w-full border-0 md:h-96"
        />
      </section>
    </main>
  );
};

export default Contact;
