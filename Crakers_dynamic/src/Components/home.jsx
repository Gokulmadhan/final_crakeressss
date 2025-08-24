import React from "react";
import { motion } from "framer-motion";
import "../App.css";
import Video from "../assets/v1.mp4";

const textVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: (custom) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: custom * 0.3,
      duration: 1,
      ease: "easeOut",
    },
  }),
};

const Slider = () => {
  return (
    <div className="relative mt-24 w-full overflow-hidden" id="home" 
         style={{ height: 'clamp(300px, 60vh, 800px)' }}>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={Video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-10" />

      {/* Content Container */}
      <div className="relative z-20 flex items-center h-full px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="text-white space-y-2 sm:space-y-3 md:space-y-4 w-full max-w-md sm:max-w-lg">
          <motion.h2
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold leading-snug sm:leading-normal"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
           Your Festival<br></br> Our Fireworks!
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl font-light"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            Fireworks and Crackers to Accompany Your Celebrations
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default Slider;