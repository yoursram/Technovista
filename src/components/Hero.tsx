"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex flex-col justify-center py-24 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Responsive Grid: Flanked sidebars on desktop, stacked layout on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 items-center">
          
          {/* Left Sidebar (Stats 1 & 2) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1 flex flex-col space-y-10 lg:space-y-14 text-left lg:text-right order-2 lg:order-1"
          >
            {/* Stat Item 1 */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316] block mb-1">
                INDEX SYSTEM // EST. 2006
              </span>
              <h3 className="font-boska text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
                18th Edition
              </h3>
              <p className="font-switzer text-gray-300 text-sm sm:text-base leading-relaxed mt-2 max-w-sm lg:ml-auto">
                Nearly two decades of technical innovation and student coordination.
              </p>
            </div>

            {/* Stat Item 2 */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316] block mb-1">
                SECTORS // TACTICAL MISSIONS
              </span>
              <h3 className="font-boska text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
                8 Events
              </h3>
              <p className="font-switzer text-gray-300 text-sm sm:text-base leading-relaxed mt-2 max-w-sm lg:ml-auto">
                Immersive sprints in machine learning, security hacking, and optimization.
              </p>
            </div>
          </motion.div>

          {/* Center Column (Technovista Banner Image Card) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-2 flex justify-center order-1 lg:order-2 relative group"
          >
            {/* Ambient Background Aura Glow behind image */}
            <div className="absolute inset-0 rounded-2xl bg-orange-600/10 blur-3xl group-hover:bg-orange-600/20 transition-all duration-700 -z-10" />

            {/* Premium Glassmorphic Container for Banner with custom glow */}
            <div className="p-3 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md shadow-[0_0_40px_rgba(249,115,22,0.15)] hover:border-orange-500/30 hover:shadow-[0_0_45px_rgba(249,115,22,0.3)] transition-all duration-500 max-w-2xl w-full">
              <motion.img
                src="/events/Gemini_Generated_Image_ipoxisipoxisipox.png"
                alt="VNRVJIET Technovista 18th Edition Banner"
                className="w-full h-auto rounded-xl object-contain filter brightness-[1.05]"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>

          {/* Right Sidebar (Stats 3 & 4) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1 flex flex-col space-y-10 lg:space-y-14 text-left order-3"
          >
            {/* Stat Item 3 */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316] block mb-1">
                REWARDS // VALUATION
              </span>
              <h3 className="font-boska text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
                ₹1,00,000+
              </h3>
              <p className="font-switzer text-gray-300 text-sm sm:text-base leading-relaxed mt-2 max-w-sm">
                Cash prize pools distributed across flagship symposium domains.
              </p>
            </div>

            {/* Stat Item 4 */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316] block mb-1">
                COORDINATES // VENUE PLACE
              </span>
              <h3 className="font-boska text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
                VNRVJIET
              </h3>
              <p className="font-switzer text-gray-300 text-sm sm:text-base leading-relaxed mt-2 max-w-sm">
                VNR Vignana Jyothi Institute, Bachupally, Hyderabad.
              </p>
            </div>
            
            {/* Stat Item 5 */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316] block mb-1">
                CONFLUENCE // ATTENDEES
              </span>
              <h3 className="font-boska text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
                600+ Agents
              </h3>
              <p className="font-switzer text-gray-300 text-sm sm:text-base leading-relaxed mt-2 max-w-sm">
                Tech enthusiasts and elite coders assembling for symposium operations.
              </p>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0], y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 z-10 pointer-events-none"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316]/70">
          Scroll Down
        </span>
        <svg className="w-4 h-4 text-[#f97316]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
