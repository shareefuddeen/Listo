import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-[#0f3558] text-white py-10 px-6 mt-20">
      
      {/* Main Wrapper */}
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">

        {/* Brand */}
        <h2 className="text-3xl font-bold tracking-wide">Listo</h2>

        {/* Divider */}
        <div className="w-24 h-[2px] bg-white/30 rounded"></div>

        {/* Copyright */}
        <p className="text-sm opacity-80 tracking-wide">
          &copy; {new Date().getFullYear()} Listo. All rights reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
