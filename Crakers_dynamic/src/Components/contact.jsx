import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Video from "../assets/v1.mp4"; // Make sure this path is correct

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.3,
      duration: 1,
      ease: "easeOut",
    },
  }),
};

const EnquirySection = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        "service_117iapp",         // ✅ Your actual EmailJS Service ID
        "template_kymi56b",     // ✅ Replace with your actual Template ID
        formRef.current,           // The form DOM element
        "_47tlM_Npy-dsRJz0"        // ✅ Your EmailJS Public Key
      )
      .then(
        (result) => {
          setStatus("Message Sent Successfully!");
          formRef.current.reset();
          console.log("Email successfully sent:", result.text);
        },
        (error) => {
          setStatus("Failed to Send Message.");
          console.error("Email send error:", error);
        }
      );
  };

  return (
    <div className="w-full mt-16">
      {/* Hero Section with Background Video */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={Video}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 z-10" />
        <div className="relative z-20 flex items-center h-full px-6 md:px-16">
          <div className="text-white space-y-4 max-w-2xl">
            <motion.h2
              className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 bg-clip-text text-transparent"
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              custom={1}
            >
              Celebrate with Colorful Fireworks
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl font-light"
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              custom={2}
            >
              Order premium crackers for your special occasions.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Enquiry Form + Map */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-16 py-12 bg-white">
        {/* Form */}
        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          className="space-y-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.h3
            className="text-2xl font-bold text-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Enquiry Form
          </motion.h3>

          <motion.input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            whileFocus={{ scale: 1.02 }}
          />

          <motion.textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            required
            className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            whileFocus={{ scale: 1.02 }}
          ></motion.textarea>

          <motion.button
            type="submit"
            className="bg-amber-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-amber-600 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Enquiry
          </motion.button>

          {status && <p className="text-sm mt-2 text-green-600">{status}</p>}
        </motion.form>

        {/* Google Map */}
        <motion.div
          className="w-full h-96 rounded-md overflow-hidden shadow-lg"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <iframe
            title="Map Location"
            className="w-full h-full border-none"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.305169059093!2d76.95424647484488!3d11.008547454067404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857e5e8d2b267%3A0xa91ea14dc7e61b4a!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1652704194973!5m2!1sen!2sin"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
};

export default EnquirySection;
