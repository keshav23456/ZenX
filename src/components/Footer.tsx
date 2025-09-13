import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TextHoverEffect } from "./ui/text-hover-effect";

const Footer: React.FC = () => {
  return (
    <div className="bg-black text-white">
      {/* Google Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;700&display=swap');
        `}
      </style>

      {/* Huge ZENTRY Text */}
      {/* <div className="flex justify-center items-center">
        <h1
          className="pt-0 mb-30 text-[50vw] md:text-[30vw] font-extrabold tracking-tighter leading-none text-white"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            lineHeight: "0.9",
          }}
        >
        ZENX
        </h1>
      </div> */}
          <TextHoverEffect text="ZENX" />

      {/* Footer Section */}
      <footer
        className="flex flex-col md:flex-row justify-between items-center px-8 md:px-16 pb-12"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Logo on Left */}
        <div className="ml-30 mb-8 md:mb-0">
          <img src="/logo.png" alt="Logo" className="h-15 w-15 relative top-2" />
        </div>

        {/* Links Centered */}
        <div className="mr-40 grid grid-cols-2 md:grid-cols-4 gap-30 text-sm text-center md:text-center">
          {/* Explore */}
          <div>
            <h3 className="mb-4 font-semibold text-xs tracking-wider uppercase text-gray-400">
              Explore
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">Home</a></li>
              <li><a href="#" className="hover:text-gray-300">Prologue</a></li>
              <li><a href="#" className="hover:text-gray-300">About</a></li>
              <li><a href="#" className="hover:text-gray-300">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 font-semibold text-xs tracking-wider uppercase text-gray-400">
              Products
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">Radiant</a></li>
              <li>
                <a href="#" className="hover:text-gray-300 flex items-center justify-center">
                  Nexus <ArrowUpRight size={14} className="ml-1" />
                </a>
              </li>
              <li><a href="#" className="hover:text-gray-300">Zigma</a></li>
              <li><a href="#" className="hover:text-gray-300">Azul</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="mb-4 font-semibold text-xs tracking-wider uppercase text-gray-400">
              Follow Us
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">Discord</a></li>
              <li><a href="#" className="hover:text-gray-300">X</a></li>
              <li><a href="#" className="hover:text-gray-300">Youtube</a></li>
              <li><a href="#" className="hover:text-gray-300">Medium</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 font-semibold text-xs tracking-wider uppercase text-gray-400">
              Resources
            </h3>
            <ul>
              <li><a href="#" className="hover:text-gray-300">Media Kit</a></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Bottom Bar */}
      <div
        className="flex flex-col md:flex-row justify-between items-center text-xs px-8 md:px-16 pb-6 text-gray-400"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <p>© ZENX 2025. ALL RIGHTS RESERVED</p>
        <a href="#" className="mt-2 md:mt-0 hover:text-gray-300">
          PRIVACY POLICY
        </a>
      </div>
    </div>
  );
};

export default Footer;
