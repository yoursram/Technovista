"use client";

import React from "react";
import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-center py-16 relative overflow-hidden select-none pointer-events-none">
      {/* Left Laser Line */}
      <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-[#850307]/30" />
      
      {/* Center HUD Diagnostics */}
      <div className="flex items-center gap-4 px-6 relative">
        {/* Glowing dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-[#d9040b] relative flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#ff3b43] animate-ping opacity-75" />
        </div>

        {/* Diagnostic Text */}
        <span className="font-mono text-[8px] tracking-[0.4em] text-gray-600 uppercase">
          STARK_IND // SYSTEM_NODE_SYNC
        </span>

        {/* Secondary dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
      </div>

      {/* Right Laser Line */}
      <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-white/10 to-[#850307]/30" />
    </div>
  );
}
