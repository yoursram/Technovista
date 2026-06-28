"use client";

import React from "react";
import { motion } from "framer-motion";

interface GalleryItem {
  title: string;
  tag: string;
  graphic: React.ReactNode;
}

const items: GalleryItem[] = [
  {
    title: "NODE LOG // NEURAL_NET",
    tag: "ML MATRIX SCAN",
    graphic: (
      <svg className="w-full h-full stroke-red-500/25 fill-none" viewBox="0 0 100 100">
        <circle cx="20" cy="50" r="4" className="fill-red-400/80" />
        <circle cx="50" cy="20" r="4" className="fill-red-400/80" />
        <circle cx="50" cy="50" r="4" className="fill-red-400/80" />
        <circle cx="50" cy="80" r="4" className="fill-red-400/80" />
        <circle cx="80" cy="50" r="4" className="fill-red-400/80" />
        <line x1="20" y1="50" x2="50" y2="20" strokeWidth="1" />
        <line x1="20" y1="50" x2="50" y2="50" strokeWidth="1" />
        <line x1="20" y1="50" x2="50" y2="80" strokeWidth="1" />
        <line x1="50" y1="20" x2="80" y2="50" strokeWidth="1" />
        <line x1="50" y1="50" x2="80" y2="50" strokeWidth="1" />
        <line x1="50" y1="80" x2="80" y2="50" strokeWidth="1" />
        <circle cx="50" cy="50" r="14" strokeWidth="0.8" className="stroke-dashed animate-spin-cw" />
      </svg>
    )
  },
  {
    title: "NODE LOG // STARK_POWER",
    tag: "THERMAL CORE REACTION",
    graphic: (
      <svg className="w-full h-full stroke-amber-500/20 fill-none" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="35" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="6 3" className="animate-spin-cw" />
        <circle cx="50" cy="50" r="20" strokeWidth="2" className="stroke-amber-400/50" />
        <polygon points="50,15 65,40 90,50 65,60 50,85 35,60 10,50 35,40" strokeWidth="0.5" className="animate-pulse" />
      </svg>
    )
  },
  {
    title: "NODE LOG // MYSTIC_MANDALA",
    tag: "DIMENSIONAL FREQ DATA",
    graphic: (
      <svg className="w-full h-full stroke-purple-500/20 fill-none" viewBox="0 0 100 100">
        <rect x="25" y="25" width="50" height="50" strokeWidth="1" className="animate-spin-cw" />
        <circle cx="50" cy="50" r="32" strokeWidth="1" strokeDasharray="12 4" className="animate-spin-ccw" />
        <circle cx="50" cy="50" r="15" className="stroke-[#850307]" />
        <polygon points="50,30 62,50 50,70 38,50" strokeWidth="1" />
      </svg>
    )
  },
  {
    title: "NODE LOG // SPIDEY_FIREWALL",
    tag: "SECURE ROUTE MAP",
    graphic: (
      <svg className="w-full h-full stroke-[#850307]/25 fill-none" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="38" strokeWidth="1" />
        <path d="M50,12 L50,88 M12,50 L88,50" strokeWidth="0.8" />
        <path d="M50,22 Q38,32 30,50 Q38,68 50,78 Q62,68 70,50 Q62,32 50,22 Z" strokeWidth="1.2" className="stroke-[#850307]" />
        <path d="M50,32 Q42,38 38,50 Q42,62 50,68 Q58,62 62,50 Q58,38 50,32 Z" strokeWidth="1" />
      </svg>
    )
  },
  {
    title: "NODE LOG // ASGARD_TELEMETRY",
    tag: "MJOLNIR WAVE INDEX",
    graphic: (
      <svg className="w-full h-full stroke-white/20 fill-none" viewBox="0 0 100 100">
        <path d="M10,80 L30,40 L50,60 L70,20 L90,70" strokeWidth="2" className="stroke-white" />
        <line x1="10" y1="80" x2="90" y2="80" strokeWidth="1" />
        <circle cx="70" cy="20" r="3" className="fill-white/80" />
        <circle cx="30" cy="40" r="3" className="fill-white/80" />
        <circle cx="50" cy="60" r="3" className="fill-white/80" />
        <line x1="50" y1="10" x2="50" y2="90" strokeWidth="0.5" strokeDasharray="4 4" />
      </svg>
    )
  },
  {
    title: "NODE LOG // CAP_CLEARANCE",
    tag: "SHIELD MATRIX LOGS",
    graphic: (
      <svg className="w-full h-full stroke-red-500/20 fill-none" viewBox="0 0 100 100">
        <polygon points="50,15 62,35 85,35 68,52 75,75 50,60 25,75 32,52 15,35 38,35" strokeWidth="1.5" className="stroke-red-400/60" />
        <circle cx="50" cy="50" r="42" strokeWidth="1" strokeDasharray="5 5" className="animate-spin-cw" />
        <circle cx="50" cy="50" r="28" strokeWidth="1" />
      </svg>
    )
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-5xl md:text-7xl font-bold tracking-tight text-white uppercase"
          >
            HUD GALLERY ARCHIVES
          </motion.h2>
          <p className="font-stardom text-white/70 text-sm uppercase tracking-widest mt-2">
            Operations Diagnostic Logs
          </p>
          <div className="w-24 h-1 bg-[#850307] mx-auto mt-4 shadow-[0_0_8px_#850307]" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-2xl border border-white/5 hover:border-red-500/25 p-5 relative group overflow-hidden h-72 flex flex-col justify-between"
            >
              {/* HUD markers */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-red-500/20" />
              <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-red-500/20" />

              {/* Graphical Content */}
              <div className="flex-1 flex items-center justify-center p-6 relative">
                <div className="absolute inset-0 bg-[#000000]/45 pointer-events-none rounded-xl" />
                <div className="w-32 h-32 relative z-10 transition-transform duration-500 group-hover:scale-110">
                  {item.graphic}
                </div>
              </div>

              {/* Title & Tag */}
              <div className="pt-4 border-t border-white/5 flex justify-between items-center z-10">
                <div>
                  <h3 className="font-stardom text-sm text-white tracking-wider">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[9px] text-[#850307]">
                    {item.tag}
                  </p>
                </div>
                <span className="font-mono text-[8px] text-gray-600">
                  CLEARANCE // L9
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
