import AppRoutes from "./routes/AppRoutes";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

function App() {
  useEffect(() => {
    // যারা অ্যানিমেশন কমাতে চান, তাদের জন্য চালু হবে না
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1, // বাড়ালে আরও ধীর ও নরম
      anchors: true, // /#products-এর মতো লিংকে স্মুথ স্ক্রল
    });

    let id;
    const raf = (time) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return <AppRoutes />;
}

export default App;
