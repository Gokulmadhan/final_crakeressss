import React, { useState } from "react";
import "../App.css";
import Img1 from "../assets/bg.jpg";
import Img from "../assets/bnr.jpg";

const TileGrid = () => {
  const [activeTile, setActiveTile] = useState(null);

  return (
    <div className="flex flex-col md:flex-row gap-4 sm:gap-6 p-4 sm:p-6 md:p-12 transition-all duration-500">
      {/* Rectangle - 60% */}
      <div
        className={`w-full md:w-[60%] relative overflow-hidden aspect-[3/2] md:aspect-auto group ${
          activeTile === "left" ? "hover" : ""
        }`}
        onClick={() => setActiveTile(activeTile === "left" ? null : "left")}
      >
        <div className="card w-full h-full">
          <img
            src={Img1}
            alt="Rectangle Tile"
            className={`w-full h-full object-cover rounded-[15px] transform transition-all duration-700 ease-in-out shadow-lg ${
              activeTile === "left" ? "scale-105 rotate-1" : ""
            }`}
          />
          <div
            className={`absolute inset-0 bg-black transition-all duration-500 rounded-[15px] ${
              activeTile === "left" ? "bg-opacity-30" : "bg-opacity-0"
            }`}
          />
        </div>
      </div>

      {/* Square - 40% */}
      <div
        className={`w-full md:w-[40%] relative overflow-hidden aspect-square md:aspect-auto group ${
          activeTile === "right" ? "hover" : ""
        }`}
        onClick={() => setActiveTile(activeTile === "right" ? null : "right")}
      >
        <div className="card w-full h-full">
          <img
            src={Img}
            alt="Square Tile"
            className={`w-full h-full object-cover rounded-[15px] transform transition-all duration-700 ease-in-out shadow-lg ${
              activeTile === "right" ? "scale-110 -rotate-2" : ""
            }`}
          />
          <div
            className={`absolute inset-0 bg-black transition-all duration-500 rounded-[15px] ${
              activeTile === "right" ? "bg-opacity-30" : "bg-opacity-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default TileGrid;
