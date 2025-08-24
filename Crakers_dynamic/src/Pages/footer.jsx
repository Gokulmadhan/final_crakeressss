import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'; // Update the path to your logo image if needed
import Img from "../assets/k2.jpg";
import Img1 from "../assets/k8.jpg";
import Img2 from "../assets/k6.jpg";
import Img3 from "../assets/k7.jpg";
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";

const Footer = () => {
  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <footer className="bg-black overflow-hidden text-white pt-16 pb-6 px-6 md:px-16">
      <div className="flex flex-wrap gap-y-10 justify-between">
        {/* Logo and Info */}
        <div className="max-w-xs flex-shrink-0">
          <a href="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Mariamman Logo"
              className="w-10 h-10 transition-all duration-300 cursor-pointer"
            />
            <span className="text-xl font-bold text-white">SRIMARIAMMAN CRACKERS</span>
          </a>
          <p className="mt-6 text-gray-400 text-sm leading-relaxed">
            Celebrate every festival with the vibrant sparkle of SriMariamman Crackers! We offer a wide range of high-quality, safe, and eco-friendly fireworks to light up your special moments. Trusted by families for generations, our crackers bring joy, excitement, and unforgettable memories to every occasion.
          </p>
          <ul className="mt-8 space-y-4 text-xs text-gray-400">
            <li className="flex items-center gap-2">
              <i className="fas fa-home text-[#d17c5a] text-sm"></i>
              <a href="/contact" className="hover:underline">
                1/177-5-20, Sankarankoil Road, Pernaikanpatti, Sivakasi-626123
              </a>
            </li>
            <li className="flex items-center gap-2">
              <i className="far fa-envelope text-[#d17c5a] text-sm"></i>
              <a href="mailto:srimariammancrackers@gmail.com" className="hover:underline">
                srimariammancrackers@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <i className="fas fa-phone-alt text-[#d17c5a] text-sm"></i>
              <a href="tel:8610434533" className="hover:underline">
                8610434533
              </a>
            </li>
          </ul>
        </div>
        <div className="flex flex-wrap gap-x-20 gap-y-6 max-w-3xl flex-grow">
          {/* Information */}
          <div className="min-w-[140px]">
            <h2 className="text-white font-bold text-sm tracking-wide border-b border-[#d17c5a] pb-1 mb-4">
              INFORMATIONS
            </h2>
            <ul className="text-xs space-y-2 text-gray-400">
              <li>
                <Link
                  to="/#home"
                  className="hover:underline text-gray-400"
                  onClick={() => {
                    const el = document.getElementById('home');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#about"
                  className="hover:underline text-gray-400"
                  onClick={() => {
                    const el = document.getElementById('about');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  About
                </Link>
              </li>
             
              <li>
                <Link
                  to="/#categories"
                  className="hover:underline text-gray-400"
                  onClick={() => {
                    const el = document.getElementById('categories');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/all"
                  className="hover:underline text-gray-400"
                >
                  Product
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:underline text-gray-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="min-w-[140px]">
            <h2 className="text-white font-bold text-sm tracking-wide border-b border-[#d17c5a] pb-1 mb-4">
              GALLERY IMAGES
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              <img
                alt="Gallery 1"
                className="object-cover w-full h-20"
                src={Img}
              />
              <img
                alt="Gallery 2"
                className="object-cover w-full h-20"
                src={Img1}
              />
              <img
                alt="Gallery 3"
                className="object-cover w-full h-20"
                src={Img2}
              />
              <img
                alt="Gallery 4"
                className="object-cover w-full h-20"
                src={Img3}
              />
            </div>
          </div>
          {/* Social Media and Tags */}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="mt-12 pt-6 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
        <p className="mb-4 md:mb-0">
          Copyright © 2025{' '}
          <a
            href="https://gessdemn.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#d17c5a] hover:underline"
          >
            Gessdemn
          </a>. All Rights Reserved
        </p>
        <div className="flex space-x-3">
          <div className="min-w-[170px]">
            <div className="flex space-x-4 text-gray-400 text-3xl">
              <a
                aria-label="Facebook"
                className="hover:text-white"
                href="https://www.facebook.com/share/19QvdSV7No/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                aria-label="YouTube"
                className="hover:text-white"
                href="https://youtube.com/@chrismarees7399?si=SWUby__dU4jSStTe"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube />
              </a>
              <a
                aria-label="Instagram"
                className="hover:text-white"
                href="https://www.instagram.com/sri_mariamman_crackers/profilecard/?igsh=azk2aWd4NGM3azM2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
