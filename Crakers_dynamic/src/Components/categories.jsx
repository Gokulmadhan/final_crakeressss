import React from "react";
import { motion } from "framer-motion";
import Img1 from "../assets/k4.png";
import Img2 from "../assets/k2.jpg";
import Img3 from "../assets/k3.png";
import Img4 from "../assets/k1.png";
import Img5 from "../assets/k5.png";

const promoCards = [
  {
    title: "Childrens Colourful Crackers",
    desc: "Discount 80% On Products",
    img: Img1,
    bg: "bg-gradient-to-r from-green-400 via-blue-500 to-purple-600",
  },
  {
    title: "Day Time Crackers",
    desc: "Discount 80% On Products",
    img: Img2,
    bg: "bg-gradient-to-r from-blue-900 via-indigo-500 to-pink-500",
  },
  {
    title: "Night Time Crackers",
    desc: "Discount 80% On Products",
    img: Img3,
    bg: "bg-gradient-to-r from-rose-500 via-orange-500 to-yellow-500",
  },
  {
    title: "Festival Special Crackers",
    desc: "Discount 80% Off, with Assured Quality",
    img: Img4,
    bg: "bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400",
    sub: "Best seller Products",
  },
  {
    title: "Gift Boxes",
    desc: "Order Quickly to get 10% Offer",
    img: Img5,
    bg: "bg-gradient-to-r from-purple-700 via-red-500 to-orange-400",
    sub: "Celebrate with our family packs",
  },
];

const PromoCardGrid = () => {
  const handleShopNow = () => {
    window.location.href = "/all";
  };

  return (
    <div className="p-4 sm:p-6 lg:p-10" id="categories">
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-yellow-400 inline-block">
        New Arrivals
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promoCards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              rotate: [0, 1, -1, 0],
            }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`${card.bg} text-white p-4 rounded-lg flex justify-between items-center h-48 overflow-hidden shadow-lg cursor-pointer`}
          >
            <div className="w-1/2">
              {card.sub && (
                <p className="text-sm text-yellow-300 font-semibold mb-1">
                  {card.sub}
                </p>
              )}
              <h3 className="text-lg font-bold">{card.title}</h3>
              <p className="text-sm mt-1">{card.desc}</p>
              <button
                className="mt-3 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-all"
                onClick={handleShopNow}
              >
                Shop Now
              </button>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 3 }}
              transition={{ duration: 0.3 }}
              className="w-1/2 flex justify-end"
            >
              <img
                src={card.img}
                alt={card.title}
                className="h-32 object-contain drop-shadow-xl"
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PromoCardGrid;
