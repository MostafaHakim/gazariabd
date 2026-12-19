import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Showroom from "../assets/hero3.webp";

/* ---------------- DATA (all from the existing website copy) ---------------- */

const dataSheet = [
  ["Established", "2017"],
  ["Industry", "RMG accessories"],
  ["Location", "Our own premises at Narayangonj, near Dhaka"],
  ["Products", "Woven, knitted, jacquard, printed, plush and special elastic"],
  ["Team", "In-house design and development team"],
  ["Standard", "Follows each brand's eco-friendly requirements strictly"],
];

const principles = [
  {
    title: "Sincerity first",
    text: "We keep our word to every buyer, on quality, on specification and on delivery.",
  },
  {
    title: "Quality first",
    text: "Products follow each brand's eco-friendly standard, made on modern machinery.",
  },
  {
    title: "Customer foremost",
    text: "Every order is made to the customer's own specification, until they are satisfied.",
  },
];

const products = [
  ["Woven Elastic", "Woven"],
  ["Knitted Elastic", "Knitted"],
  ["Jacquard Elastic", "Jacquard"],
  ["Printed Elastic", "Printed"],
  ["Plush Elastic", "Special"],
  ["Special Elastic", "Special"],
];

/* ---------------- PAGE ---------------- */

const About = () => {
  useEffect(() => {
    document.title = "About us - Gazaria Group Of Industries";
  }, []);

  return (
    <main>
      <PageHeader
        title="Elastic for RMG brands, made in our own factory in Narayangonj."
        intro="Gazaria Group Of Industries has made RMG accessories since 2017, with modern machinery and a team that designs, develops and produces under one roof."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#5BB9F0] px-6 py-3 text-sm font-semibold text-[#102B3B] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            See our products <ArrowRight size={17} />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#142C3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact us
          </Link>
        </div>
      </PageHeader>

      {/* ============ WHO WE ARE ============ */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Story */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#142C3B] sm:text-3xl">
              Building quality through innovation and experience
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 leading-8 text-gray-600">
              <p>
                Gazaria Group Of Industries was established in 2017 in the field
                of RMG accessories. We work from our own premises at Narayangonj
                near Dhaka, with modern machinery and a professional design and
                development team.
              </p>
              <p>
                Our products follow the eco-friendly standard of each brand
                strictly. We combine rich production experience with strong
                service, so our customers get products that match their
                standards and leave them satisfied.
              </p>
              <p>
                We keep improving product quality and raising production
                capacity by bringing in advanced technology and a motivated
                workforce.
              </p>
            </div>
            <img
              src={Showroom}
              alt="Elastic tape rolls and garment forms in the Gazaria sample room"
              width="1344"
              height="756"
              loading="lazy"
              decoding="async"
              className="mt-10 aspect-[16/9] w-full rounded-lg object-cover"
            />
          </div>

          {/* Data sheet */}
          <aside className="lg:col-span-5">
            <div className="border-t-4 border-[#142C3B] bg-[#F3F7FA] p-6 md:p-8 lg:sticky lg:top-28">
              <h3 className="text-lg font-bold text-[#142C3B]">
                Company data sheet
              </h3>
              <dl className="mt-5 divide-y divide-[#DCE9F1]">
                {dataSheet.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[7rem_1fr] gap-4 py-3.5 text-sm"
                  >
                    <dt className="font-semibold text-[#2D6F9F]">{label}</dt>
                    <dd className="text-[#142C3B]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ PRINCIPLES ============ */}
      <section className="border-y border-[#DCE9F1] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <h2 className="max-w-xl text-2xl font-bold text-[#142C3B] sm:text-3xl">
            The principles our company is built on
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className={`md:px-8 ${
                  i === 0 ? "md:pl-0" : "md:border-l md:border-[#DCE9F1]"
                } ${i === principles.length - 1 ? "md:pr-0" : ""}`}
              >
                <h3 className="text-xl font-bold text-[#142C3B]">{p.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MISSION & VISION ============ */}
      <section className="bg-[#F3F7FA]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:gap-0 md:py-20">
          <div className="md:pr-12">
            <h2 className="text-sm font-semibold text-[#2D6F9F]">Our mission</h2>
            <p className="mt-3 text-2xl font-bold leading-snug text-[#142C3B]">
              Quality products, satisfied customers
            </p>
            <p className="mt-4 max-w-md leading-8 text-gray-600">
              To keep improving our product quality and raising production
              capacity by introducing advanced technology and a motivated
              workforce, so that we achieve complete customer satisfaction with
              sincerity and commitment.
            </p>
          </div>
          <div className="md:border-l md:border-[#CFE0EC] md:pl-12">
            <h2 className="text-sm font-semibold text-[#2D6F9F]">Our vision</h2>
            <p className="mt-3 text-2xl font-bold leading-snug text-[#142C3B]">
              A global name in elastic manufacturing
            </p>
            <p className="mt-4 max-w-md leading-8 text-gray-600">
              To expand the scale of our company with the development of
              economic globalization, and to become a trusted manufacturing
              partner that meets the needs of customers all over the world.
            </p>
          </div>
        </div>
      </section>

      {/* ============ WHAT WE MAKE ============ */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold text-[#142C3B] sm:text-3xl">
              What we make
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Six elastic families for garment makers. Open the products page to
              see the details of each.
            </p>
          </div>
          <ul className="divide-y divide-[#DCE9F1] border-y border-[#DCE9F1] lg:col-span-8">
            {products.map(([name, type]) => (
              <li key={name}>
                <Link
                  to="/products"
                  className="group flex items-center justify-between gap-4 py-5 text-[#142C3B] transition hover:bg-[#F3F7FA] focus-visible:outline-2 focus-visible:outline-[#2D6F9F] sm:px-3"
                >
                  <span className="text-lg font-semibold">{name}</span>
                  <span className="flex items-center gap-3 text-sm text-gray-500">
                    {type}
                    <ArrowRight
                      size={17}
                      className="text-[#2D6F9F] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-[#142C3B]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Have a specification? Send it to us.
            </h2>
            <p className="mt-2 text-[#C9DCE8]">
              Tell us the elastic type, width and quantity you need.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#5BB9F0] px-7 py-3.5 font-semibold text-[#102B3B] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request a quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
