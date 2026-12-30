import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Concern from "../pages/Concern";
import Events from "../pages/Events";
import Gallery from "../pages/Gallery";
import Team from "../pages/Team";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="products" element={<Products />} />
          <Route path="about" element={<About />} />
          <Route path="events" element={<Events />} />
          <Route path="contact" element={<Contact />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="team" element={<Team />} />
          <Route path="concerns/:slug" element={<Concern />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
