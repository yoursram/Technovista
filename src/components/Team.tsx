"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaTwitter } from "react-icons/fa";
import Magnetic from "./Magnetic";

interface Agent {
  name: string;
  role: string;
  codename: string;
  clearance: string;
  avatar: React.ReactNode;
  socials: { linkedin: string; github: string; twitter: string };
}

const agents: Agent[] = [
  {
    name: "AGENT RAM KUMAR",
    role: "Command Director",
    codename: "CODENAME: DIRECTOR",
    clearance: "CLEARANCE LEVEL 10",
    avatar: (
      <svg className="w-full h-full stroke-orange-500/40 fill-none" viewBox="0 0 100 100">
        <circle cx="50" cy="40" r="18" strokeWidth="2" className="stroke-orange-400" />
        <path d="M20,80 Q50,55 80,80" strokeWidth="2" className="stroke-orange-400" />
        <circle cx="50" cy="50" r="46" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    ),
    socials: { linkedin: "https://linkedin.com", github: "https://github.com", twitter: "https://twitter.com" }
  },
  {
    name: "AGENT NEHA REDDY",
    role: "Cyber Operations Lead",
    codename: "CODENAME: WIDOW_X",
    clearance: "CLEARANCE LEVEL 09",
    avatar: (
      <svg className="w-full h-full stroke-orange-500/40 fill-none" viewBox="0 0 100 100">
        <circle cx="50" cy="40" r="18" strokeWidth="2" className="stroke-orange-400" />
        <path d="M20,80 Q50,55 80,80" strokeWidth="2" className="stroke-orange-400" />
        <circle cx="50" cy="50" r="46" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    ),
    socials: { linkedin: "https://linkedin.com", github: "https://github.com", twitter: "https://twitter.com" }
  },
  {
    name: "AGENT VIKRAM SEN",
    role: "Lead Systems Architect",
    codename: "CODENAME: STARK_MK4",
    clearance: "CLEARANCE LEVEL 09",
    avatar: (
      <svg className="w-full h-full stroke-amber-500/40 fill-none" viewBox="0 0 100 100">
        <circle cx="50" cy="40" r="18" strokeWidth="2" className="stroke-amber-400" />
        <path d="M20,80 Q50,55 80,80" strokeWidth="2" className="stroke-amber-400" />
        <circle cx="50" cy="50" r="46" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    ),
    socials: { linkedin: "https://linkedin.com", github: "https://github.com", twitter: "https://twitter.com" }
  },
  {
    name: "AGENT ROHIT SHARMA",
    role: "Quantum Security Agent",
    codename: "CODENAME: HAWK_EYE",
    clearance: "CLEARANCE LEVEL 08",
    avatar: (
      <svg className="w-full h-full stroke-orange-500/40 fill-none" viewBox="0 0 100 100">
        <circle cx="50" cy="40" r="18" strokeWidth="2" className="stroke-white" />
        <path d="M20,80 Q50,55 80,80" strokeWidth="2" className="stroke-white" />
        <circle cx="50" cy="50" r="46" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    ),
    socials: { linkedin: "https://linkedin.com", github: "https://github.com", twitter: "https://twitter.com" }
  }
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-6xl md:text-8xl font-bold tracking-tight text-gradient-silver uppercase"
          >
            S.H.I.E.L.D. ROSTER
          </motion.h2>
          <p className="font-stardom text-white/70 text-base uppercase tracking-widest mt-2">
            Operations Command Agents
          </p>
          <div className="w-24 h-1 bg-[#f97316] mx-auto mt-4 shadow-[0_0_8px_#f97316]" />
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((a, idx) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-orange-500/45 hover:shadow-[0_0_35px_rgba(249,115,22,0.28),inset_0_0_12px_rgba(249,115,22,0.06)] relative group flex flex-col items-center text-center overflow-hidden transition-all duration-500"
            >
              {/* Badge Barcode details */}
              <div className="absolute top-2 left-2 text-[6px] font-mono text-gray-600">
                ||||| | || |||| | | |||
              </div>
              <div className="absolute top-2 right-2 font-mono text-xs text-orange-500/80 font-bold tracking-wider">
                {a.clearance}
              </div>

              {/* Holographic Avatar container */}
              <div className="w-24 h-24 rounded-full border border-orange-500/20 group-hover:border-orange-500/50 bg-[#000000]/80 p-2 flex items-center justify-center relative overflow-hidden transition-all duration-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] mb-6 mt-2">
                <div className="absolute inset-0 bg-radial from-orange-500/5 to-transparent pointer-events-none" />
                <div className="absolute top-0 w-full h-[1px] bg-orange-400/25 animate-pulse" />
                {a.avatar}
              </div>

              {/* Dossier Text */}
              <h3 className="font-stardom text-xl sm:text-2xl text-white mb-1.5 tracking-wider group-hover:text-[#f97316] transition-colors duration-300">
                {a.name}
              </h3>
              <p className="font-mono text-xs text-orange-400 uppercase tracking-widest mb-3">
                {a.role}
              </p>
              
              <div className="w-12 h-[1px] bg-white/10 mb-4" />
              
              <p className="font-mono text-xs text-gray-500 mb-6 uppercase tracking-wider">
                {a.codename}
              </p>

              {/* Social profile vectors */}
              <div className="flex items-center space-x-3 mt-auto relative z-10">
                {[
                  { icon: <FaLinkedinIn />, href: a.socials.linkedin },
                  { icon: <FaGithub />, href: a.socials.github },
                  { icon: <FaTwitter />, href: a.socials.twitter }
                ].map((soc, sIdx) => (
                  <Magnetic key={sIdx} pullStrength={0.25}>
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full border border-white/10 hover:border-orange-500/40 bg-white/[0.02] flex items-center justify-center text-xs text-gray-400 hover:text-orange-500 hover:shadow-[0_0_10px_rgba(249,115,22,0.2)] transition-all duration-300"
                    >
                      {soc.icon}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
