import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Image imports
import Img from "../assets/a1.jpg";
import Img1 from "../assets/a2.jpg";
import Img2 from "../assets/a3.jpg";
import Img3 from "../assets/a4.jpg";
import Img4 from "../assets/a5.jpg";
import Img5 from "../assets/a6.webp";

// Carousel data
const images = [
  { src: Img2, alt: "Rocket", label: "Rocket", target: "Rocket-section" },
  { src: Img1, alt: " Hand Torches", label: "Hand Torches", target: "Colorful pencils" },
  { src: Img, alt: "Sparklers", label: "Sparklers", target: "sparklers-section" },
  { src: Img3, alt: "Bombs", label: "Bombs", target: "smoke-section" },
  { src: Img4, alt: "Ground Chakkar", label: "Ground Chakkar", target: "Ground Chakkar" },
  { src: Img5, alt: "Flower Pot", label: "Flower Pot", target: "Flower Pot" },
];

const Slide = () => {
  const [visibleCount, setVisibleCount] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  // Handle responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCount(2);
      else if (window.innerWidth < 768) setVisibleCount(3);
      else setVisibleCount(4);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll to section on image click
  const scrollToSection = (target) => {
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Carousel navigation
  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % (images.length - visibleCount + 1));
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + (images.length - visibleCount + 1)) % (images.length - visibleCount + 1));
  };

  const goToSlide = (index) => {
    setStartIndex(index);
  };

  const renderItems = () => {
    return Array.from({ length: visibleCount }).map((_, i) => {
      const index = (startIndex + i) % images.length;
      const { src, alt, label, target } = images[index];

      return (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="flex flex-col items-center px-2 sm:px-3 md:px-4 cursor-pointer overflow-visible"
          onClick={() => scrollToSection(target)}
        >
          <div className="rounded-full border border-gray-300 shadow-lg overflow-hidden w-[100px] sm:w-[120px] md:w-[140px] lg:w-[160px] aspect-square flex items-center justify-center bg-white">
            <img
              src={src}
              alt={alt}
              className="object-cover w-full h-full transition-transform duration-500 ease-in-out hover:scale-110"
            />
          </div>
          <p className="mt-2 text-sm sm:text-base text-center text-gray-700 font-medium">{label}</p>
        </motion.div>
      );
    });
  };

  return (
    <div className="relative w-full mt-8 max-w-6xl mx-auto px-4 py-4">

      {/* Arrows */}
      <div className="flex justify-between items-center mb-4 px-2 sm:px-4">
        <motion.button
          whileTap={{ scale: 0.85 }}
          whileHover={{ x: -3 }}
          onClick={handlePrev}
          className="text-xl text-gray-500 hover:text-blue-500"
        >
          <FaChevronLeft />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.85 }}
          whileHover={{ x: 3 }}
          onClick={handleNext}
          className="text-xl text-gray-500 hover:text-blue-500"
        >
          <FaChevronRight />
        </motion.button>
      </div>

      {/* Carousel */}
      <div className="flex justify-center overflow-hidden">
        <div className="flex justify-center gap-4 md:gap-6 w-full">
          <AnimatePresence initial={false}>{renderItems()}</AnimatePresence>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: images.length - visibleCount + 1 }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full ${
              index === startIndex ? "bg-blue-500 scale-110" : "bg-gray-300"
            } transition-all`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </div>
  );
};

export default Slide;
