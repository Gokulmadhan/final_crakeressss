import React, { useEffect } from "react";
import { BrowserRouter as Router,Routes, Route, useLocation,} from "react-router-dom";
// import { BrowserRouter as Router,Routes, Route, useLocation,} from "react-router-dom";
// Global Layout Components
import Header from "./pages/header";
import Footer from "./Pages/footer";
import Categories from "./Components/categories";
import Hero from "./Components/hero.jsx";
import About from "./Components/about";

import AOS from "aos";
import "aos/dist/aos.css"; // You can also use <link> for styles
//  import Fireworks from "./Components/fireworks";
import Contact from "./Components/contact";
import TileGrid from "./Components/banner";
import PlaceOrder from "./Components/placeorder";
import ProductListing from "./Components/all";
import CartPage from "./Components/cartPage";

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname, state } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    if (state?.scrollTo) {
      const el = document.getElementById(state.scrollTo);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [pathname, state]);

  return null;
};

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Header />
      
      <Routes>
        {/* <Route path="/" element={<hero />} /> */}
        <Route path="/categories" element={<Categories />} />
        <Route path="/all" element={<ProductListing/>} />
        <Route path="/" element={<Hero />} />
        <Route path="/banner" element={<TileGrid/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
      
        {/* <Route path="/fireworks" element={<Fireworks/>} /> */}
        {/* Add more routes as needed */}
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
