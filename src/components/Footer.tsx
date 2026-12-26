import Image from "next/image";
import React from "react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-black mx-auto container border-t border-gray-800 py-6">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={logo} alt="logo" width="20" height="20"></Image>

          <h2 className="text-white text-xl font-extrabold tracking-wider">
            FITLOG
          </h2>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm text-center">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
