"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  RiCodeSSlashLine, 
  RiGlobeLine, 
  RiHardDrive3Line, 
  RiFlashlightFill, 
  RiRocketLine, 
  RiThunderstormsLine 
} from "react-icons/ri";

interface Sponsor {
  name: string;
  type: string;
  icon: React.ReactNode;
  accent: string;
  desc: string;
}

const sponsors: Sponsor[] = [
  {
    name: "STARK INDUSTRIES",
    type: "Arc Tech & Web Construction Division",
    icon: <RiFlashlightFill />,
    accent: "#A11217", // Metallic Red
    desc: "Tactical armor engineering & clean power logistics."
  },
  {
    name: "PYM TECHNOLOGIES",
    type: "Quantum Particle Research Lab",
    icon: <RiHardDrive3Line />,
    accent: "#850307", // Deep Red
    desc: "Dimensional storage architecture & computing."
  },
  {
    name: "WAKANDA DESIGN GROUP",
    type: "Vibranium Infrastructure Matrix",
    icon: <RiThunderstormsLine />,
    accent: "#500002", // Dark Red
    desc: "Premium cybernetic shielding and nano-tech development."
  },
  {
    name: "OSCORP INDUSTRIES",
    type: "Synthetic Biology & Web Optics Division",
    icon: <RiRocketLine />,
    accent: "#d9040b", // Bright Stark Red
    desc: "Autonomous hover flight arrays & mechanical webs."
  },
  {
    name: "RAND ENTERPRISES",
    type: "Global Financial Cryptography",
    icon: <RiGlobeLine />,
    accent: "#A11217", // Metallic Red
    desc: "Secured decentralized block networks and logistics."
  },
  {
    name: "ROXXON OIL",
    type: "Geothermal Power Node Matrix",
    icon: <RiCodeSSlashLine />,
    accent: "#d9040b", // Bright Stark Red
    desc: "Deep core matrix algorithms & pipeline safety."
  }
];

export default function Sponsors() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <section id="sponsors" className="relative py-24 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-5xl md:text-7xl font-bold tracking-tight text-white uppercase"
          >
            CONGLOMERATE ALLIES
          </motion.h2>
          <p className="font-stardom text-white/70 text-sm uppercase tracking-widest mt-2">
            Alliance Faction Backers
          </p>
          <div className="w-24 h-1 bg-[#850307] mx-auto mt-4 shadow-[0_0_8px_#850307]" />
        </div>

        {/* Sponsor Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sponsors.map((s, idx) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              whileHover={{ 
                y: -10, 
                rotateX: 4, 
                rotateY: -4,
                scale: 1.02,
              }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="glass-card p-6 rounded-2xl border flex flex-col justify-between h-56 relative group cursor-pointer transition-all duration-300"
              style={{ 
                transformStyle: "preserve-3d",
                borderColor: hoveredIndex === idx ? `${s.accent}44` : "rgba(255, 255, 255, 0.05)"
              }}
            >
              {/* Glow accent */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: `0 0 35px ${s.accent}33`,
                  zIndex: -1
                }}
              />

              {/* Corner HUD marks */}
              <div 
                className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l transition-colors duration-300" 
                style={{ borderColor: hoveredIndex === idx ? `${s.accent}88` : "rgba(255, 255, 255, 0.1)" }}
              />
              <div 
                className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r transition-colors duration-300" 
                style={{ borderColor: hoveredIndex === idx ? `${s.accent}88` : "rgba(255, 255, 255, 0.1)" }}
              />
              
              <div className="flex justify-between items-start">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl border transition-all duration-300"
                  style={{ 
                    color: s.accent,
                    borderColor: `${s.accent}33`,
                    backgroundColor: `${s.accent}0a`
                  }}
                >
                  {s.icon}
                </div>
                <span className="font-mono text-[9px] text-gray-500 tracking-wider">
                  HUD SYSTEM // ACTIVE
                </span>
              </div>

              <div>
                <h3 
                  className="font-stardom text-lg text-white mb-1 transition-colors duration-300"
                  style={{ color: hoveredIndex === idx ? s.accent : "#ffffff" }}
                >
                  {s.name}
                </h3>
                <p 
                  className="font-switzer text-[10px] uppercase tracking-wider mb-2 transition-colors duration-300"
                  style={{ color: s.accent }}
                >
                  {s.type}
                </p>
                <p className="font-switzer text-gray-400 text-xs leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
