import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";

import Main from "../components/Main";
import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";
import { useLocation } from "react-router";

const Home = () => {
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <div className="overflow-hidden bg-white">
      <Navbar />

      {isHome ? <Main /> : <Outlet />}

      <Footer />
    </div>
  );
};

export default Home;
