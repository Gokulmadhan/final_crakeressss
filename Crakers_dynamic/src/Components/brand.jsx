import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/p1.png";
import image2 from "../assets/p2.png";
import image3 from "../assets/p3.png";
import image4 from "../assets/p4.png";
import image5 from "../assets/p5.png";


const marqueeImages = [image1, image2, image3, image4, image5, image1, image2, image3, image4, image5];

const ProductMarquee = () => {
  return (
    <div className="overflow-hidden w-full px-8 py-6">
      <h2 className="text-2xl font-bold mb-4 relative inline-block">
        Our Brands
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400"></span>
      </h2>

      <motion.div
        className="flex gap-10 items-center whitespace-nowrap"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
      >
        {marqueeImages.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt={`brand-${index}`}
            className="object-contain w-32 h-32"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default ProductMarquee;
