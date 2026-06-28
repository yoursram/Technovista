"use client";

import React from "react";
import { motion } from "framer-motion";
import { RiShieldUserLine, RiCpuLine, RiDatabaseLine, RiLightbulbLine } from "react-icons/ri";

const metrics = [
  { icon: <RiShieldUserLine className="text-3xl text-[#f97316]" />, label: "Operatives", val: "1,500+" },
  { icon: <RiCpuLine className="text-3xl text-[#f97316]" />, label: "Missions", val: "6 Core Hubs" },
  { icon: <RiDatabaseLine className="text-3xl text-[#ff6d00]" />, label: "Prize Pool", val: "₹1,00,000+" },
  { icon: <RiLightbulbLine className="text-3xl text-white" />, label: "Secure Venue", val: "VNR Campus" },
];

export default function About() {
  return (
    <section 
      id="about" 
      className="relative py-24 overflow-hidden select-none bg-transparent"
    >

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-6xl md:text-8xl font-bold tracking-tight text-gradient-silver uppercase"
          >
            MISSION BRIEFING
          </motion.h2>
          <div className="w-24 h-1 bg-[#f97316] mx-auto mt-4 shadow-[0_0_8px_#f97316]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* S.H.I.E.L.D. HQ Dossier Container with Orange Glow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-10 rounded-3xl border border-[#f97316]/20 relative overflow-hidden flex flex-col justify-between shadow-[0_0_35px_rgba(249,115,22,0.1)] hover:border-[#f97316]/40 transition-all duration-500"
          >
            <div className="absolute top-2 right-4 text-[9px] font-mono text-[#f97316]/40">
              DOCUMENT ID: TV-26-SHIELD
            </div>
            
            <h3 className="font-stardom text-3xl text-[#f97316] tracking-wider uppercase mb-6 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#f97316] rounded-full animate-ping" />
              S.H.I.E.L.D. INTEL REPORT
            </h3>

            <p className="font-switzer text-gray-200 text-base sm:text-lg leading-relaxed mb-6">
              Welcome to **Mission Command 2K26**, the premier tech carnival hosted by **VJ Data Questers** at VNR VJIET.
            </p>
            <p className="font-switzer text-gray-200 text-base sm:text-lg leading-relaxed mb-6">
              Join elite coders in 6 threat scenarios including hackathons, machine learning quests, cyber capture-the-flag (CTF) challenges, and rapid bug hunts.
            </p>

            <div className="border-t border-[#f97316]/10 pt-6">
              <h4 className="font-stardom text-sm uppercase text-[#f97316] tracking-widest mb-4">
                TACTICAL CLEARANCE LEVEL
              </h4>
              <div className="flex items-center gap-4 text-xs font-mono text-[#f97316]/80">
                <span className="px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded">
                  CLEARANCE: LEVEL 8
                </span>
                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded">
                  AUTH: APPROVED
                </span>
              </div>
            </div>
          </motion.div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-6">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card p-6 rounded-xl border border-gray-500/10 hover:border-[#f97316]/30 flex flex-col justify-between h-40 group relative overflow-hidden"
              >
                {/* HUD corner borders */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#f97316]/30 group-hover:border-[#f97316]/80 transition-all duration-300" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#f97316]/30 group-hover:border-[#f97316]/80 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#f97316]/30 group-hover:border-[#f97316]/80 transition-all duration-300" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#f97316]/30 group-hover:border-[#f97316]/80 transition-all duration-300" />

                <div className="mb-4">{m.icon}</div>
                <div>
                  <p className="font-stardom text-4xl font-black text-white mb-1 group-hover:text-[#f97316] transition-colors duration-300">
                    {m.val}
                  </p>
                  <p className="font-switzer text-sm uppercase tracking-widest text-gray-400">
                    {m.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
