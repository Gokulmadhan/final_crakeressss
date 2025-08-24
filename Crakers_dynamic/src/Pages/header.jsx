import React, { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { FaShoppingCart, FaPhone, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/logo.png";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for shadow styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle scrolling or navigation for in-page sections
  const handleScrollOrNavigate = (id) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  // Smooth scrolling on page load if state contains scrollTo
  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;
      const element = document.getElementById(sectionId); // Fixed: declared element here.
      if (element) {
        setTimeout(() => {
          const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  // Define menu items for reuse in both desktop and mobile navs.
  const menuItems = (
    <>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <span
          className="cursor-pointer capitalize py-1 rounded-md transition-colors hover:text-red-500 font-semibold"
          onClick={() => handleScrollOrNavigate("home")}
        >
          HOME
        </span>
      </motion.div>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <span
          className="cursor-pointer capitalize py-1 rounded-md transition-colors hover:text-red-500 font-semibold"
          onClick={() => handleScrollOrNavigate("about")}
        >
          ABOUT
        </span>
      </motion.div>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <span
          className="cursor-pointer capitalize py-1 rounded-md transition-colors hover:text-red-500 font-semibold"
          onClick={() => handleScrollOrNavigate("categories")}
        >
          CATEGORIES
        </span>
      </motion.div>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <RouterLink
          to="/All"
          className="cursor-pointer capitalize py-1 rounded-md transition-colors hover:text-red-500 font-semibold"
          onClick={() => setMenuOpen(false)}
        >
          PRODUCT
        </RouterLink>
      </motion.div>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <RouterLink
          to="/Contact"
          className="cursor-pointer capitalize py-1 rounded-md transition-colors hover:text-red-500 font-semibold"
          onClick={() => setMenuOpen(false)}
        >
          CONTACT
        </RouterLink>
      </motion.div>
      {/* <motion.a
        whileHover={{ scale: 1.05, color: "#ef4444" }}
        whileTap={{ scale: 0.95 }}
        href="/price.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer capitalize py-1 rounded-md transition-colors hover:text-red-500 font-semibold"
      >
        PRICE LIST
      </motion.a> */}
    </>
  );

  return (
    <header className={`w-full fixed top-0 left-0 z-50 ${scrolled ? "shadow-lg" : "shadow-md"}`}>
      {/* 🔴 Marquee Banner */}
      <div className="bg-red-600 text-white text-sm py-1">
        <marquee behavior="scroll" direction="left">
          Bulk Orders & Custom Combo Offers Available – Contact Us Now! &nbsp;&nbsp;&nbsp;
          100% Genuine Crackers – Trusted by Thousands Every Year! &nbsp;&nbsp;&nbsp;
          From Sparklers to Sky Shots – Explore Our Full Range of Crackers Today!
        </marquee>
      </div>

      {/* ⚪ Header Main */}
      <div className={`flex items-center justify-between px-4 md:px-6 py-3 bg-white transition-all duration-300 ${scrolled ? "py-2" : "py-3"}`}>
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center">
          <RouterLink to="/" onClick={() => setMenuOpen(false)}>
            <img src={Logo} alt="Logo" className="h-10 md:h-14 transition-all duration-300" />
          </RouterLink>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-4 lg:space-x-6 font-semibold text-black items-center">
          {menuItems}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center space-x-4 text-black text-lg">
          <motion.div
            whileHover={{ scale: 1.1, color: "#ef4444" }}
            whileTap={{ scale: 0.9 }}
            className="relative cursor-pointer"
            onClick={() => navigate("/All")}
          >
            <FaShoppingCart />
          </motion.div>
          <motion.a
            href="tel:+918610434533"
            whileHover={{ scale: 1.1, color: "#ef4444" }}
            whileTap={{ scale: 0.9 }}
            className="text-black hidden sm:block"
          >
            <FaPhone />
          </motion.a>
          <div className="md:hidden">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              {menuOpen ? (
                <FaTimes className="cursor-pointer" onClick={() => setMenuOpen(false)} />
              ) : (
                <FaBars className="cursor-pointer" onClick={() => setMenuOpen(true)} />
              )}
            </motion.div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-full left-0 w-full bg-white shadow-lg p-4 flex flex-col space-y-4 text-black md:hidden z-50"
            >
              {menuItems}
              
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg p-4 flex flex-col space-y-4 text-black md:hidden z-50"
          >
            {menuItems}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
