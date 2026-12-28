import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, X } from "lucide-react";

const BASE =
  "https://res.cloudinary.com/n6kyfenu/image/upload/f_auto,q_auto,w_1200/";

// নমুনা ডাটা: আসল খবর, তারিখ ও ছবি বসান
const items = [
  {
    id: 1,
    type: "Event",
    title: "Annual Staff Gathering",
    date: "2027-01-15",
    place: "Factory Premises, Narayanganj",
    image: BASE + "v1798354781/gazariabd/q09rojlxkgkw2d7mmczw.jpg",
    text: "A day for our team to come together, celebrate achievements and share plans for the new year.",
  },
  {
    id: 2,
    type: "News",
    title: "Production Capacity Update",
    date: "2026-12-10",
    place: "Narayanganj",
    image: BASE + "v1798354630/gazariabd/vdxnwjkird0yflhjiixb.jpg",
    text: "New machinery supports our continued focus on consistent quality and timely delivery.",
  },
  {
    id: 3,
    type: "Event",
    title: "Fire Safety Training",
    date: "2026-11-20",
    place: "Factory Floor",
    image: BASE + "v1798369169/gazariabd/xqhz0qp8bnz3srrowrgb.jpg",
    text: "Practical fire drill and safety awareness session for our workers.",
  },
  {
    id: 4,
    type: "News",
    title: "Commitment to Quality",
    date: "2026-10-05",
    place: "Head Office",
    image: BASE + "v1798369318/gazariabd/d3tlskdomh9skvlplf2i.jpg",
    text: "Our teams continue to strengthen quality checks at every stage of production.",
  },
];

const filters = ["All", "News", "Event"];

const formatDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const Meta = ({ item }) => (
  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500 sm:text-sm">
    <span className="flex items-center gap-1.5">
      <CalendarDays size={15} className="text-[#2D6F9F]" />
      {formatDate(item.date)}
    </span>
    <span className="flex items-center gap-1.5">
      <MapPin size={15} className="text-[#2D6F9F]" />
      {item.place}
    </span>
  </div>
);

const Events = () => {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const list = items
    .filter((i) => filter === "All" || i.type === filter)
    .sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = list;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="bg-[#F3F7FA]">
      <header className="bg-[#142C3B] px-6 py-16 text-center text-white md:py-24">
        <p className="text-xs font-bold uppercase tracking-[3px] text-[#7FC1EA]">
          Gazaria Group
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-5xl">News & Events</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
          The latest updates, activities and occasions from our group.
        </p>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                filter === f
                  ? "bg-[#2D6F9F] text-white shadow-lg"
                  : "bg-white text-[#142C3B] hover:bg-[#E8F3FA]"
              }`}
            >
              {f === "Event" ? "Events" : f}
            </button>
          ))}
        </div>

        {!featured && (
          <p className="text-center text-gray-500">Nothing here yet.</p>
        )}

        {featured && (
          <motion.article
            key={featured.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 grid overflow-hidden rounded-3xl bg-white shadow-lg lg:grid-cols-2"
          >
            <img
              src={featured.image}
              alt={featured.title}
              className="h-60 w-full object-cover sm:h-80 lg:h-full"
            />
            <div className="p-6 sm:p-10">
              <span className="rounded-full bg-[#E8F3FA] px-3 py-1 text-xs font-bold text-[#2D6F9F]">
                Latest {featured.type}
              </span>
              <h2 className="mt-5 mb-3 text-2xl font-bold text-[#142C3B] sm:text-3xl">
                {featured.title}
              </h2>
              <Meta item={featured} />
              <p className="mt-5 leading-8 text-gray-500">{featured.text}</p>
              <button
                onClick={() => setActive(featured)}
                className="mt-7 flex items-center gap-2 font-bold text-[#2D6F9F]"
              >
                Read more <ArrowRight size={18} />
              </button>
            </div>
          </motion.article>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => setActive(item)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-md hover:shadow-xl"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#2D6F9F] px-3 py-1 text-xs font-bold text-white">
                  {item.type}
                </span>
              </div>
              <div className="p-5">
                <h3 className="mb-3 text-lg font-bold text-[#142C3B]">
                  {item.title}
                </h3>
                <Meta item={item} />
                <p className="mt-3 line-clamp-2 text-sm leading-7 text-gray-500">
                  {item.text}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142C3B]/90 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white"
            >
              <img
                src={active.image}
                alt={active.title}
                className="h-56 w-full object-cover sm:h-80"
              />
              <div className="p-6 sm:p-8">
                <h2 className="mb-3 text-2xl font-bold text-[#142C3B]">
                  {active.title}
                </h2>
                <Meta item={active} />
                <p className="mt-5 leading-8 text-gray-600">{active.text}</p>
              </div>
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#2D6F9F] text-white"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Events;
