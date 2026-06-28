"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ScheduleItem {
  time: string;
  title: string;
  sub: string;
  desc: string;
  status: string;
}

const day1Schedule: ScheduleItem[] = [
  {
    time: "09:00 AM",
    title: "OPERATIVE REGISTRATION",
    sub: "S.H.I.E.L.D. Clearance Protocol",
    desc: "Verification of credentials and distribution of tactical access keys.",
    status: "COMPLETED"
  },
  {
    time: "10:00 AM",
    title: "INITIATION CEREMONY",
    sub: "Arc Reactor Keynote",
    desc: "Launch address, structural overview, and activation of target simulation databases.",
    status: "COMPLETED"
  },
  {
    time: "11:30 AM",
    title: "STARK HACKATHON LAUNCH",
    sub: "Omega-Level Matrix Assembly",
    desc: "24-hour sprint begins. Teams start developing secure, high-capacity, real-time products.",
    status: "ACTIVE"
  },
  {
    time: "02:00 PM",
    title: "MYSTIC AI QUEST PHASE 01",
    sub: "Sorcerer-Supreme Dimension Training",
    desc: "Ingestion of dataset matrices and model architecture builds. Portal diagnostics run.",
    status: "ACTIVE"
  },
  {
    time: "04:30 PM",
    title: "WEB DEBUG MATRIX",
    sub: "Spider-Web Bug Sweep",
    desc: "Time-critical debugging race. Correct syntax leaks and resolve memory block limits.",
    status: "UPCOMING"
  }
];

const day2Schedule: ScheduleItem[] = [
  {
    time: "09:30 AM",
    title: "SHIELD GUEST LECTURES",
    sub: "Captain America Leadership Forum",
    desc: "Keynotes from industry leaders regarding cybersecurity command grids and quantum dev ops.",
    status: "UPCOMING"
  },
  {
    time: "11:30 AM",
    title: "MJOLNIR CODE FEST",
    sub: "Worthiness Test Execution",
    desc: "Rapid algorithmic sorting problems. Run clean, scalable solutions under intense test parameters.",
    status: "UPCOMING"
  },
  {
    time: "02:00 PM",
    title: "STEALTH DATA DETECTIVE",
    sub: "Black-Widow Intelligence Sweep",
    desc: "Decrypting secret codes, searching log patterns, and parsing encrypted capture-the-flag files.",
    status: "UPCOMING"
  },
  {
    time: "04:00 PM",
    title: "VAULT CLOSING CEREMONY",
    sub: "Vibranium Prize Distributions",
    desc: "Evaluation scoring finalized. Deciding the winners and awarding the cash prizes.",
    status: "UPCOMING"
  }
];

const MysticMandala = () => (
  <svg 
    className="absolute inset-0 w-full h-full stroke-[#f97316]/5 fill-none pointer-events-none select-none transition-all duration-700 group-hover:stroke-[#f97316]/12" 
    viewBox="0 0 100 100"
  >
    <circle cx="50" cy="50" r="45" strokeWidth="0.3" strokeDasharray="2 2" />
    <circle cx="50" cy="50" r="35" strokeWidth="0.5" />
    <circle cx="50" cy="50" r="22" strokeWidth="0.4" strokeDasharray="4 2" />
    <path d="M50,5 L50,95 M5,50 L95,50 M18,18 L82,82 M18,82 L82,18" strokeWidth="0.2" strokeDasharray="1 1" />
    <path d="M50,15 L50,85 Q50,50 15,50 Q50,50 50,15 Z" strokeWidth="0.4" />
    <path d="M50,15 L50,85 Q50,50 85,50 Q50,50 50,15 Z" strokeWidth="0.4" />
  </svg>
);

const SlingRingPortal = () => (
  <div className="absolute left-4 md:left-1/2 w-14 h-14 -translate-x-1/2 top-1.5 z-10 flex items-center justify-center pointer-events-none">
    {/* Outer rotating flame ring */}
    <svg className="w-full h-full animate-spin-cw" viewBox="0 0 100 100">
      <circle 
        cx="50" 
        cy="50" 
        r="42" 
        stroke="#f97316" 
        strokeWidth="3.2" 
        strokeDasharray="12 6 3 6" 
        fill="none" 
        className="drop-shadow-[0_0_10px_rgba(249,115,22,0.95)]"
      />
      <circle 
        cx="50" 
        cy="50" 
        r="36" 
        stroke="#ff6d00" 
        strokeWidth="1.2" 
        strokeDasharray="4 6" 
        fill="none" 
        className="animate-spin-ccw opacity-80"
      />
    </svg>
    {/* Center portal vortex */}
    <div className="absolute w-5 h-5 rounded-full bg-[#090B10] border border-orange-500/40 flex items-center justify-center shadow-[0_0_8px_rgba(249,115,22,0.45)]">
      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
    </div>
  </div>
);

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(1);
  const currentSchedule = activeDay === 1 ? day1Schedule : day2Schedule;

  return (
    <section id="schedule" className="relative py-24 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-5xl md:text-7xl font-bold tracking-tight text-white uppercase"
          >
            MISSION TIMELINE
          </motion.h2>
          <p className="font-stardom text-white/70 text-sm uppercase tracking-widest mt-2">
            Sorcerer Supreme Operations Matrix
          </p>
          <div className="w-24 h-1 bg-[#f97316] mx-auto mt-4 shadow-[0_0_8px_#f97316]" />
        </div>

        {/* Day Toggle Buttons */}
        <div className="flex justify-center gap-6 mb-16">
          {[1, 2].map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className="px-8 py-3 rounded-xl font-stardom text-sm tracking-[0.25em] uppercase transition-all duration-500 relative border cursor-pointer select-none"
              style={{
                borderColor: activeDay === day ? "#f97316" : "rgba(255, 255, 255, 0.1)",
                color: activeDay === day ? "#f97316" : "#9ca3af",
                backgroundColor: activeDay === day ? "rgba(249, 115, 22, 0.06)" : "transparent",
                boxShadow: activeDay === day ? "0 0 15px rgba(249, 115, 22, 0.15)" : "none"
              }}
            >
              DAY 0{day}
              {activeDay === day && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#f97316] animate-ping" />
              )}
            </button>
          ))}
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical magical connector line (orange spark thread) */}
          <div 
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 pointer-events-none" 
            style={{
              background: "linear-gradient(to bottom, rgba(249,115,22,0.1) 0%, rgba(249,115,22,0.55) 50%, rgba(249,115,22,0.1) 100%)",
              boxShadow: "0 0 8px rgba(249,115,22,0.25)"
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {currentSchedule.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start ${
                    idx % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Rotating Sling Ring Portal Spell connection */}
                  <SlingRingPortal />

                  {/* Left spacing column for desktop alignment */}
                  <div className="w-full md:w-1/2 md:px-12 pl-16 pr-4 md:text-right hidden md:block">
                    {idx % 2 === 0 ? (
                      <div className="pt-2">
                        <span className="font-stardom text-xl text-[#f97316] tracking-wider drop-shadow-[0_0_6px_rgba(249,115,22,0.35)]">
                          {item.time}
                        </span>
                        <div className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-widest">
                          STATUS // {item.status}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Event card box */}
                  <div className="w-full md:w-1/2 md:px-12 pl-16 pr-4">
                    <div 
                      className="p-6 rounded-2xl border relative overflow-hidden group hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all duration-500"
                      style={{
                        background: "linear-gradient(135deg, rgba(10, 8, 8, 0.85) 0%, rgba(20, 16, 16, 0.9) 100%)",
                        borderColor: "rgba(249, 115, 22, 0.15)"
                      }}
                    >
                      {/* Faded Mystic Mandala Watermark */}
                      <MysticMandala />

                      {/* Corner ancient tome markers */}
                      <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#f97316]/20 group-hover:border-[#f97316]/60 transition-colors duration-300" />
                      <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#f97316]/20 group-hover:border-[#f97316]/60 transition-colors duration-300" />
                      <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#f97316]/20 group-hover:border-[#f97316]/60 transition-colors duration-300" />
                      <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#f97316]/20 group-hover:border-[#f97316]/60 transition-colors duration-300" />
                      
                      {/* Mobile view time placement */}
                      <div className="md:hidden mb-2 flex items-center justify-between">
                        <span className="font-stardom text-base text-[#f97316]">
                          {item.time}
                        </span>
                        <span className="font-mono text-[8px] text-gray-500 uppercase">
                          {item.status}
                        </span>
                      </div>

                      <span className="font-switzer text-[9px] uppercase tracking-widest text-[#f97316] font-bold block mb-1">
                        {item.sub}
                      </span>
                      <h3 className="font-stardom text-lg text-white mb-2 tracking-wider group-hover:text-[#f97316] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="font-switzer text-gray-400 text-xs leading-relaxed relative z-10">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Right spacing column for opposite alignment on desktop */}
                  <div className="w-full md:w-1/2 md:px-12 pl-16 pr-4 text-left hidden md:block">
                    {idx % 2 !== 0 ? (
                      <div className="pt-2">
                        <span className="font-stardom text-xl text-[#f97316] tracking-wider drop-shadow-[0_0_6px_rgba(249,115,22,0.35)]">
                          {item.time}
                        </span>
                        <div className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-widest">
                          STATUS // {item.status}
                        </div>
                      </div>
                    ) : null}
                  </div>

                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
