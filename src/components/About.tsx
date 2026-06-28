"use client";

import React from "react";
import { motion } from "framer-motion";
import { RiShieldUserLine, RiCpuLine, RiDatabaseLine, RiLightbulbLine } from "react-icons/ri";

const metrics = [
  { icon: <RiShieldUserLine className="text-2xl text-[#850307]" />, label: "Operatives", val: "1,500+" },
  { icon: <RiCpuLine className="text-2xl text-[#850307]" />, label: "Missions", val: "6 Core Hubs" },
  { icon: <RiDatabaseLine className="text-2xl text-red-600" />, label: "Prize Pool", val: "₹1,0,000+" },
  { icon: <RiLightbulbLine className="text-2xl text-white" />, label: "Secure Venues", val: "VNR Campus" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden select-none">
      {/* HUD Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 bg-[#850307]/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-5xl md:text-7xl font-bold tracking-tight text-white uppercase"
          >
            MISSION BRIEFING
          </motion.h2>
          <div className="w-24 h-1 bg-[#850307] mx-auto mt-4 shadow-[0_0_8px_#850307]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* S.H.I.E.L.D. HQ Dossier Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 rounded-2xl border border-red-500/15 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-2 right-4 text-[9px] font-mono text-red-500/40">
              DOCUMENT ID: TV-26-SHIELD
            </div>
            
            <h3 className="font-stardom text-2xl text-[#850307] tracking-wider uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#850307] rounded-full animate-ping" />
              S.H.I.E.L.D. INTEL REPORT
            </h3>

            <p className="font-switzer text-gray-300 text-sm leading-relaxed mb-6">
              Welcome to the S.H.I.E.L.D. tactical portal. **Mission Command 2K26** is the premier technology defense exercise initialized by **VJ Data Questers**. This code matrix simulation is engineered to stress-test your mathematical, modeling, security, and algorithmic architectures.
            </p>
            <p className="font-switzer text-gray-300 text-sm leading-relaxed mb-6">
              Operatives from across the nation will assemble at our secure VNR VJIET command node. You will face 6 key threat scenarios ranging from 24-hour rapid application assembly, complex machine learning matrix challenges, stealth cyber-investigation trials, to debugging critical legacy structures.
            </p>

            <div className="border-t border-red-500/10 pt-6">
              <h4 className="font-stardom text-xs uppercase text-[#850307] tracking-widest mb-4">
                TACTICAL CLEARANCE LEVEL
              </h4>
              <div className="flex items-center gap-4 text-xs font-mono text-red-500/60">
                <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 rounded">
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
                className="glass-card p-6 rounded-xl border border-gray-500/10 hover:border-red-500/30 flex flex-col justify-between h-40 group relative overflow-hidden"
              >
                {/* HUD corner borders */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-500/30 group-hover:border-red-500/80 transition-all duration-300" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-500/30 group-hover:border-red-500/80 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-500/30 group-hover:border-red-500/80 transition-all duration-300" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-500/30 group-hover:border-red-500/80 transition-all duration-300" />

                <div className="mb-4">{m.icon}</div>
                <div>
                  <p className="font-stardom text-3xl font-black text-white mb-1 group-hover:text-[#850307] transition-colors duration-300">
                    {m.val}
                  </p>
                  <p className="font-switzer text-xs uppercase tracking-widest text-gray-500">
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
