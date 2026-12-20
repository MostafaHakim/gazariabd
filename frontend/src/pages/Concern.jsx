import { useEffect, useRef } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Check,
  ClipboardCheck,
  Droplets,
  ExternalLink,
  FlaskConical,
  Gauge,
  Handshake,
  Layers,
  Leaf,
  MapPin,
  Package,
  Palette,
  PenTool,
  Route,
  Ruler,
  Scissors,
  ShieldCheck,
  Shirt,
  Sparkles,
  Timer,
  Truck,
  Warehouse,
} from "lucide-react";

import { CONCERNS, getConcern } from "../data/concerns";

/* ============================================================
   SHARED BITS
============================================================ */

const NAVY = "#142C3B";
const EASE = [0.22, 1, 0.36, 1];

const ICONS = {
  Boxes,
  ClipboardCheck,
  Droplets,
  FlaskConical,
  Gauge,
  Handshake,
  Layers,
  Leaf,
  Package,
  Palette,
  PenTool,
  Route,
  Ruler,
  Scissors,
  ShieldCheck,
  Shirt,
  Sparkles,
  Timer,
  Truck,
  Warehouse,
};

// hex রঙ অন্য রঙের সাথে মিশিয়ে হালকা/গাঢ় করে (গাঢ় ব্যাকগ্রাউন্ডে ব্যবহারের জন্য)
const mix = (hex, withHex, t) => {
  const parts = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = parts(hex);
  const b = parts(withHex);
  return (
    "#" +
    a
      .map((v, i) =>
        Math.round(v + (b[i] - v) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
};

const reveal = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const fromLeft = {
  hidden: { opacity: 0, x: -36 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

const fromRight = {
  hidden: { opacity: 0, x: 36 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

const stagger = (gap = 0.1, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const inView = { once: true, amount: 0.2 };

// হোমের Sister Concern সেকশনে ফিরে যাওয়ার জন্য
const useBackToConcerns = () => {
  const navigate = useNavigate();

  return (e) => {
    e.preventDefault();
    navigate("/");
    setTimeout(() => {
      document
        .getElementById("sister-concern")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 350);
  };
};

const Eyebrow = ({ children, color, center }) => (
  <p
    className={`mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] sm:text-sm ${
      center ? "justify-center" : ""
    }`}
    style={{ color }}
  >
    <span
      aria-hidden="true"
      className="h-0.5 w-8 rounded-full"
      style={{ backgroundColor: color }}
    />
    {children}
  </p>
);

/* ============================================================
   PAGE PROGRESS BAR (পেইজের উপরে সরু লাইন)
============================================================ */

const ProgressBar = ({ color }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, backgroundColor: color }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
    />
  );
};

/* ============================================================
   LOGO CARD (মাউসের সাথে হালকা টিল্ট + ভাসমান + শাইন)
============================================================ */

const LogoCard = ({ c }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 180,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 18,
  });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
      className="relative mx-auto w-full max-w-md"
      style={{ perspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* পেছনের রঙিন স্ল্যাব */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [5, 8, 5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] opacity-40"
        style={{ backgroundColor: c.accent }}
      />

      <motion.div style={{ rotateX, rotateY }}>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-black/5 sm:p-10"
        >
          <img
            src={c.logo}
            alt={`${c.name} logo`}
            className="mx-auto max-h-56 w-full object-contain"
          />

          {/* শাইন */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-130%" }}
            animate={{ x: "130%" }}
            transition={{
              duration: 1.6,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 3.4,
              delay: 1.2,
            }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/* ============================================================
   HERO
============================================================ */

const Hero = ({ c }) => {
  const ref = useRef(null);
  const goBack = useBackToConcerns();
  const light = mix(c.accent, "#ffffff", 0.4);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const words = c.name.split(" ");

  return (
    <header ref={ref}>
      <div
        className="relative overflow-hidden text-white"
        style={{
          backgroundColor: NAVY,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 5px)",
        }}
      >
        {/* ভাসমান রঙিন আলো */}
        <motion.div
          aria-hidden="true"
          style={{ y: blobY, backgroundColor: c.accent }}
          className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full opacity-25 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#2D6F9F] opacity-30 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-8">
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-7"
          >
            {/* ব্রেডক্রাম্ব */}
            <motion.nav
              aria-label="Breadcrumb"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[#C9DCE8]"
            >
              <Link to="/" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <a
                href="/#sister-concern"
                onClick={goBack}
                className="hover:text-white"
              >
                Sister Concerns
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-white">{c.short}</span>
            </motion.nav>

            {/* ক্যাটাগরি পিল
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[2px] backdrop-blur"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: light }}
              />
              {c.category}
            </motion.span> */}

            {/* টাইটেল - শব্দ ধরে ধরে ওপরে উঠে আসে */}
            <h1 className="mt-6 flex flex-wrap gap-x-[0.28em] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {words.map((w, i) => (
                <span
                  key={`${w}-${i}`}
                  className="inline-block overflow-hidden pb-1"
                >
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.75,
                      ease: EASE,
                      delay: 0.2 + i * 0.09,
                    }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
              className="mt-6 max-w-xl text-base leading-7 text-[#C9DCE8] md:text-lg md:leading-8"
            >
              {c.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link
                to={c.cta?.to || "/contact"}
                className="group inline-flex items-center gap-2 rounded-full bg-[#5BB9F0] px-6 py-3 text-sm font-semibold text-[#102B3B] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {c.cta?.label || "Send an enquiry"}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="/#sister-concern"
                onClick={goBack}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#142C3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                All sister concerns
              </a>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-5">
            <LogoCard c={c} />
          </div>
        </div>

        {/* ইলাস্টিক টেপের মতো চলমান রঙিন ডোরা */}
        <motion.div
          aria-hidden="true"
          animate={{ backgroundPositionX: ["0px", "28px"] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          className="h-1.5 w-full"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, ${c.accent} 0 14px, transparent 14px 20px)`,
            backgroundSize: "28px 100%",
          }}
        />
      </div>

      {/* স্ক্যালপ্ড কিনারা (PageHeader এর মতো) */}
      <div
        aria-hidden="true"
        style={{
          height: 7,
          backgroundImage: `radial-gradient(circle at 50% 0, ${NAVY} 0 6px, transparent 6.5px)`,
          backgroundSize: "12px 7px",
          backgroundRepeat: "repeat-x",
        }}
      />
    </header>
  );
};

/* ============================================================
   OVERVIEW
============================================================ */

const Overview = ({ c }) => {
  const facts = [
    ["Company", c.name],
    ["Industry", c.category],
    ["Group", "Gazaria Group Of Industries"],
    ["Location", c.location.address],
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="lg:col-span-7"
        >
          <motion.div variants={fromLeft}>
            <Eyebrow color={c.accentDark}>About {c.short}</Eyebrow>
          </motion.div>

          <motion.h2
            variants={reveal}
            className="text-3xl font-bold leading-tight text-[#142C3B] md:text-4xl"
          >
            {c.tagline}
          </motion.h2>

          {c.about.map((p) => (
            <motion.p
              key={p.slice(0, 24)}
              variants={reveal}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              {p}
            </motion.p>
          ))}

          <motion.ul variants={stagger(0.1)} className="mt-8 space-y-3">
            {c.highlights.map((h) => (
              <motion.li
                key={h}
                variants={fromLeft}
                className="flex items-center gap-3 font-semibold text-[#142C3B]"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: c.accentDark }}
                >
                  <Check size={16} strokeWidth={3} />
                </span>
                {h}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* At a glance */}
        <motion.aside
          variants={fromRight}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="lg:col-span-5"
        >
          <div
            className="border-t-4 bg-[#F3F7FA] p-6 sm:p-8 lg:sticky lg:top-28"
            style={{ borderColor: c.accent }}
          >
            <h3 className="text-lg font-bold text-[#142C3B]">At a glance</h3>

            <motion.dl
              variants={stagger(0.1, 0.2)}
              className="mt-5 divide-y divide-[#DCE9F1]"
            >
              {facts.map(([k, v]) => (
                <motion.div key={k} variants={reveal} className="py-3.5">
                  <dt className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
                    {k}
                  </dt>
                  <dd className="mt-1 font-semibold text-[#142C3B]">{v}</dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

/* ============================================================
   SERVICES
============================================================ */

const Services = ({ c }) => (
  <section className="border-y border-[#DCE9F1] bg-[#F7FAFC] py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
      >
        <motion.div variants={reveal}>
          <Eyebrow color={c.accentDark} center>
            What we do
          </Eyebrow>
        </motion.div>
        <motion.h2
          variants={reveal}
          className="text-3xl font-bold text-[#142C3B] md:text-4xl"
        >
          Capabilities at {c.short}
        </motion.h2>
        <motion.div
          variants={reveal}
          className="mx-auto mt-5 h-1 w-16 rounded-full"
          style={{ backgroundColor: c.accent }}
        />
      </motion.div>

      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {c.services.map((s) => {
          const Icon = ICONS[s.icon] || Sparkles;

          return (
            <motion.article
              key={s.title}
              variants={reveal}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-xl border border-[#DCE9F1] bg-white p-6 shadow-sm hover:shadow-xl"
            >
              {/* হোভারে বাড়তে থাকা উপরের লাইন */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: c.accent }}
              />

              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="flex h-12 w-12 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: `${c.accent}1F`,
                  color: c.accentDark,
                }}
              >
                <Icon size={24} />
              </motion.div>

              <h3 className="mt-5 text-lg font-bold text-[#142C3B]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{s.text}</p>
            </motion.article>
          );
        })}
      </motion.div>
    </div>
  </section>
);

/* ============================================================
   PROCESS (স্ক্রলের সাথে আঁকা লাইন)
============================================================ */

const Process = ({ c }) => {
  const ref = useRef(null);
  const light = mix(c.accent, "#ffffff", 0.4);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#142C3B] py-16 text-white md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: c.accent }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mx-auto mb-14 max-w-2xl text-center md:mb-20"
        >
          <motion.div variants={reveal}>
            <Eyebrow color={light} center>
              How it works
            </Eyebrow>
          </motion.div>
          <motion.h2
            variants={reveal}
            className="text-3xl font-bold md:text-4xl"
          >
            From your brief to your door
          </motion.h2>
        </motion.div>

        <div className="relative">
          {/* লাইন - বড় স্ক্রিনে আড়াআড়ি */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-0.5 bg-white/15 lg:block"
          >
            <motion.div
              style={{ scaleX: progress, backgroundColor: light }}
              className="h-full origin-left"
            />
          </div>

          {/* লাইন - ছোট স্ক্রিনে লম্বালম্বি */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-0.5 bg-white/15 lg:hidden"
          >
            <motion.div
              style={{ scaleY: progress, backgroundColor: light }}
              className="h-full origin-top"
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {c.process.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                className="relative pl-20 lg:pl-0 lg:pt-20"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                    delay: 0.15 + i * 0.08,
                  }}
                  className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-[#142C3B] text-lg font-bold lg:left-0"
                  style={{ borderColor: light, color: light }}
                >
                  {i + 1}
                </motion.span>

                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-blue-100/75">
                  {step.text}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ============================================================
   CTA + LOCATION
============================================================ */

const CallToAction = ({ c }) => {
  const coords = c.location.coords;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative overflow-hidden rounded-3xl p-8 text-white md:p-14"
        style={{
          backgroundColor: NAVY,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 5px)",
        }}
      >
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: c.accent }}
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Work with {c.short} and the whole Gazaria Group.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#C9DCE8]">
              Tell us what you need and we will reply with what we can do for
              you, and anything else we need to know.
            </p>

            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="mt-8 inline-block"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#5BB9F0] px-7 py-3.5 font-semibold text-[#102B3B] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact us
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
              <div className="flex items-start gap-4">
                <motion.span
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#142C3B]"
                >
                  <MapPin size={22} />
                </motion.span>

                <div>
                  <p className="text-sm font-semibold text-[#C9DCE8]">
                    Find us
                  </p>
                  <p className="mt-1 font-bold">{c.name}</p>
                  <p className="text-sm text-[#C9DCE8]">{c.location.address}</p>
                </div>
              </div>

              {coords ? (
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5BB9F0] hover:text-white"
                >
                  Get Directions
                  <ExternalLink size={15} />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5BB9F0] hover:text-white"
                >
                  Ask us for directions
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ============================================================
   OTHER CONCERNS + PREV / NEXT
============================================================ */

const OtherConcerns = ({ c }) => {
  const i = CONCERNS.findIndex((x) => x.slug === c.slug);
  const prev = CONCERNS[(i - 1 + CONCERNS.length) % CONCERNS.length];
  const next = CONCERNS[(i + 1) % CONCERNS.length];
  const others = CONCERNS.filter((x) => x.slug !== c.slug);

  return (
    <section className="border-t border-[#DCE9F1] bg-[#F7FAFC] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mb-10 text-center"
        >
          <motion.div variants={reveal}>
            <Eyebrow color="#2D6F9F" center>
              Gazaria Group
            </Eyebrow>
          </motion.div>
          <motion.h2
            variants={reveal}
            className="text-2xl font-bold text-[#142C3B] md:text-3xl"
          >
            Explore our other concerns
          </motion.h2>
        </motion.div>

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
        >
          {others.map((o) => (
            <motion.div
              key={o.slug}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.95 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: EASE },
                },
              }}
              whileHover={{ y: -6 }}
            >
              <Link
                to={`/concerns/${o.slug}`}
                className="group block overflow-hidden rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
              >
                <img
                  src={o.logo}
                  alt={o.name}
                  loading="lazy"
                  className="h-24 w-full object-contain transition-transform duration-500 group-hover:scale-105 sm:h-28"
                />
                <p className="mt-1 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-[#2D6F9F] opacity-80 transition group-hover:opacity-100">
                  {o.short}
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* আগের / পরের */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <Link
            to={`/concerns/${prev.slug}`}
            className="group flex items-center gap-4 rounded-xl border border-[#DCE9F1] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
          >
            <ArrowLeft
              size={22}
              className="shrink-0 text-[#2D6F9F] transition-transform group-hover:-translate-x-1.5"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
                Previous
              </p>
              <p className="truncate font-bold text-[#142C3B]">{prev.name}</p>
            </div>
          </Link>

          <Link
            to={`/concerns/${next.slug}`}
            className="group flex items-center justify-end gap-4 rounded-xl border border-[#DCE9F1] bg-white p-5 text-right transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6F9F]"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
                Next
              </p>
              <p className="truncate font-bold text-[#142C3B]">{next.name}</p>
            </div>
            <ArrowRight
              size={22}
              className="shrink-0 text-[#2D6F9F] transition-transform group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ============================================================
   PAGE
============================================================ */

const ConcernPage = ({ c }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.title = `${c.name} - Gazaria Group Of Industries`;
  }, [c]);

  return (
    <MotionConfig reducedMotion="user">
      <ProgressBar color={c.accent} />

      <motion.main
        key={c.slug}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Hero c={c} />
        <Overview c={c} />
        <Services c={c} />
        <Process c={c} />
        <CallToAction c={c} />
        <OtherConcerns c={c} />
      </motion.main>
    </MotionConfig>
  );
};

const Concern = () => {
  const { slug } = useParams();
  const concern = getConcern(slug);

  if (!concern) return <Navigate to="/" replace />;

  return <ConcernPage key={concern.slug} c={concern} />;
};

export default Concern;
