import HeroSection from "./Hero";
import About from "./sections/About";
import Products from "./sections/Products";
import SisterConcern from "./sections/SisterConcern";
import Capabilities from "./sections/Capabilities";
import MissionVision from "./sections/MissionVision";
import Certificates from "./sections/Certificates";
import Csr from "./sections/Csr";
import Partners from "./sections/Partners";
import WhyChooseUs from "./sections/WhyChooseUs";
import Contact from "./sections/Contact";

const Main = () => (
  <main className="overflow-x-hidden">
    <HeroSection />
    <About />
    <Products />
    <SisterConcern />
    <Capabilities />
    <MissionVision />
    <Certificates />
    <Csr />
    <Partners />
    <WhyChooseUs />
    <Contact />
  </main>
);

export default Main;
