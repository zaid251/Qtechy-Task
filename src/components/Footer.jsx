import React from "react";
import frame from "../assets/frame.png";
import Social from "../assets/Social.png";
import discord from "../assets/discord.png";

const Footer = () => {
  return (
    <footer className="text-black px-6 md:px-10 py-12 md:py-16 border-t border-gray-400">

      {/* Top text */}
      <div className="text-left md:text-center font-semibold max-w-md mx-auto mb-12 md:mb-16">
        <h3 className="text-xl font-bold mb-3">ModeUI</h3>
        <p className="text-gray-500 text-sm">
          Mode UI is a comprehensive design system that empowers designers and developers
          to create cohesive and visually stunning user interfaces across various platforms and devices.
        </p>
      </div>

      {/* Links section */}
      <div
        className="
          flex flex-col                       
          md:grid md:grid-cols-2             
          lg:flex lg:flex-row lg:justify-center lg:flex-wrap  
          gap-10 lg:gap-20 
          mb-12 md:mb-16 text-sm
        "
      >

        {/* LEFT SIDE */}
        <div className="flex flex-col gap-10 md:col-span-1 lg:flex-row lg:gap-20">

          <div className="text-left">
            <h4 className="font-bold mb-3">Company</h4>
            <ul className="space-y-2 text-gray-500 font-semibold">
              <li>About us</li>
              <li>Pricing</li>
              <li>Contact us</li>
              <li>Features</li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="font-bold mb-3">Product</h4>
            <ul className="space-y-2 text-gray-500 font-semibold">
              <li>Figma Design</li>
              <li>iOS Kit</li>
              <li>Android Kit</li>
              <li>Wireframe</li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="font-bold mb-3">Resources</h4>
            <ul className="space-y-2 text-gray-500 font-semibold">
              <li>Templates</li>
              <li>Landing Pages</li>
              <li>Documentation</li>
              <li>Comp Library</li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-10 md:col-span-1 lg:flex-row lg:gap-20">

          <div className="text-left">
            <h4 className="font-bold mb-3">Legal</h4>
            <ul className="space-y-2 text-gray-500 font-semibold">
              <li>Privacy Policy</li>
              <li>Terms</li>
              <li>Disclaimer</li>
              <li>Affiliate</li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="font-bold mb-3">Support</h4>
            <ul className="space-y-2 text-gray-500 font-semibold">
              <li>Help Centre</li>
              <li>Raise Ticket</li>
              <li>Report</li>
              <li>Refund</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Social icons (ALWAYS CENTERED) */}
      <div className="flex justify-center gap-6 mb-6 mx-auto">
        <img src={frame} alt="github" />
        <img src={Social} alt="linkedin" />
        <img src={discord} alt="discord" />
      </div>

      {/* Copyright (ALWAYS CENTERED) */}
      <p className="text-center mx-auto text-xs text-gray-600">
        © 2025 ModeUI Inc. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;
