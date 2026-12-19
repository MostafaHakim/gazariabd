// Shared header for inner pages (About, Contact).
// The ribbed texture and the scalloped bottom edge imitate a woven elastic
// tape, so the page header looks like the product the company makes.

const NAVY = "#142C3B";

const ribs = {
  backgroundColor: NAVY,
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 5px)",
};

const picotEdge = {
  height: 7,
  backgroundImage: `radial-gradient(circle at 50% 0, ${NAVY} 0 6px, transparent 6.5px)`,
  backgroundSize: "12px 7px",
  backgroundRepeat: "repeat-x",
};

const PageHeader = ({ title, intro, children }) => (
  <header>
    <div style={ribs} className="text-white">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-14 md:pb-20 md:pt-20">
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-xl text-base leading-7 text-[#C9DCE8] md:text-lg md:leading-8">
            {intro}
          </p>
        )}
        {children}
      </div>
    </div>
    <div aria-hidden="true" style={picotEdge} />
  </header>
);

export default PageHeader;
