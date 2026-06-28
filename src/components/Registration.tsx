"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { RiUserSharedLine, RiMailLine, RiBuilding4Line, RiPhoneLine, RiCompassLine } from "react-icons/ri";

export default function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    phone: "",
    mission: "hackathon"
  });

  const [isPoweringUp, setIsPoweringUp] = useState(false);
  const [powerLevel, setPowerLevel] = useState(0);
  const [registered, setRegistered] = useState(false);

  const handleInputFocus = () => {
    // Input focus triggers
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#2563eb", "#3b82f6", "#1d4ed8"]
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#2563eb", "#3b82f6", "#1d4ed8"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.college || !formData.phone) {
      alert("Operative! Please complete all dossier coordinates.");
      return;
    }

    setIsPoweringUp(true);
    setPowerLevel(0);

    const interval = setInterval(() => {
      setPowerLevel((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsPoweringUp(false);
            setRegistered(true);
            triggerConfetti();
          }, 400);
          return 100;
        }
        return prev + 5;
      });
    }, 80);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      college: "",
      phone: "",
      mission: "hackathon"
    });
    setRegistered(false);
    setPowerLevel(0);
  };

  return (
    <section id="register" className="relative py-24 overflow-hidden select-none">
      {/* Background glow radial filter */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-6xl md:text-8xl font-bold tracking-tight text-gradient-silver uppercase"
          >
            GRID REGISTRATION
          </motion.h2>
          <p className="font-stardom text-white/70 text-base uppercase tracking-widest mt-2">
            Secure Your Access Clearance
          </p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 shadow-[0_0_8px_#2563eb]" />
        </div>

        {/* Premium Glass Card Form in Blue Theme */}
        <div className="glass-panel p-10 md:p-12 rounded-[32px] border border-blue-500/30 relative overflow-hidden max-w-2xl mx-auto shadow-[0_0_40px_rgba(37,99,235,0.1)] hover:border-blue-500/50 hover:shadow-[0_0_45px_rgba(37,99,235,0.25)] transition-all duration-500">
          {/* Stark details */}
          <div className="absolute top-3 right-4 font-mono text-[9px] text-blue-500/35">
            LOG ENTRY: SECURE_POST
          </div>
          <div className="absolute top-3 left-4 font-mono text-[9px] text-blue-500/40 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" />
            ENCRYPTION: SHIELD_MD5_SSL
          </div>

          <AnimatePresence mode="wait">
            {!registered ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6 mt-4"
              >
                {/* Full Name */}
                <div className="relative group">
                  <label className="block text-xs font-mono uppercase tracking-widest text-blue-500/60 mb-2 font-bold group-focus-within:text-blue-500">
                    Operative Codename (Name)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300">
                      <RiUserSharedLine className="text-lg" />
                    </span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={handleInputFocus}
                      placeholder="e.g. Tony Stark"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-[#000000]/60 border border-white/10 group-hover:border-white/20 focus:border-blue-500 focus:outline-none rounded-xl text-base text-white font-switzer tracking-wide shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="relative group">
                  <label className="block text-xs font-mono uppercase tracking-widest text-blue-500/60 mb-2 font-bold group-focus-within:text-blue-500">
                    Comms Vector (Email)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300">
                      <RiMailLine className="text-lg" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={handleInputFocus}
                      placeholder="e.g. ironman@stark.com"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-[#000000]/60 border border-white/10 group-hover:border-white/20 focus:border-blue-500 focus:outline-none rounded-xl text-base text-white font-switzer tracking-wide shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                    />
                  </div>
                </div>

                {/* College / Institution */}
                <div className="relative group">
                  <label className="block text-xs font-mono uppercase tracking-widest text-blue-500/60 mb-2 font-bold group-focus-within:text-blue-500">
                    HQ Base Node (College)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300">
                      <RiBuilding4Line className="text-lg" />
                    </span>
                    <input
                      type="text"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      onFocus={handleInputFocus}
                      placeholder="e.g. Stark Institute of Tech"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-[#000000]/60 border border-white/10 group-hover:border-white/20 focus:border-blue-500 focus:outline-none rounded-xl text-base text-white font-switzer tracking-wide shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="relative group">
                  <label className="block text-xs font-mono uppercase tracking-widest text-blue-500/60 mb-2 font-bold group-focus-within:text-blue-500">
                    Hologram Terminal ID (Phone)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300">
                      <RiPhoneLine className="text-lg" />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={handleInputFocus}
                      placeholder="e.g. +91 98765 43210"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-[#000000]/60 border border-white/10 group-hover:border-white/20 focus:border-blue-500 focus:outline-none rounded-xl text-base text-white font-switzer tracking-wide shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                    />
                  </div>
                </div>

                {/* Target Mission Hub Selection */}
                <div className="relative group">
                  <label className="block text-xs font-mono uppercase tracking-widest text-blue-500/60 mb-2 font-bold group-focus-within:text-blue-500">
                    Select Mission Vector
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300">
                      <RiCompassLine className="text-lg" />
                    </span>
                    <select
                      name="mission"
                      value={formData.mission}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 bg-[#000000] border border-white/10 group-hover:border-white/20 focus:border-blue-500 focus:outline-none rounded-xl text-base text-white font-switzer tracking-wide appearance-none shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                    >
                      <option value="hackathon">Stark Hackathon (Iron Man)</option>
                      <option value="ml-challenge">Mystic AI Quest (Doctor Strange)</option>
                      <option value="debug-or-die">Web Debug Matrix (Spider-Man)</option>
                      <option value="data-detective">Stealth Crypt CTF (Black Widow)</option>
                      <option value="dq-code-fest">Mjolnir Code Fest (Thor)</option>
                      <option value="guest-lectures">Shield Summit Lectures (Cap)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Arc Reactor Submit Button in Blue Theme */}
                <div className="flex flex-col items-center justify-center pt-6 relative">
                  
                  {isPoweringUp && (
                    <div className="w-full mb-3 flex flex-col items-center">
                      <span className="font-mono text-[10px] text-blue-500 tracking-widest animate-pulse">
                        CHARGING ARC CORE ... {powerLevel}%
                      </span>
                      <div className="w-48 h-1.5 bg-white/5 rounded-full mt-1.5 overflow-hidden border border-white/5">
                        <div 
                          className="h-full bg-blue-400 shadow-[0_0_8px_#2563eb]" 
                          style={{ width: `${powerLevel}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isPoweringUp}
                    className="relative w-28 h-28 flex items-center justify-center rounded-full group cursor-pointer focus:outline-none border-0 bg-transparent"
                  >
                    {/* Ring 1 (Clockwise) */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-blue-500/25 group-hover:border-blue-500/70 animate-spin-cw group-hover:animate-spin-cw-fast transition-all duration-300" />
                    
                    {/* Ring 2 (Counter Clockwise) */}
                    <div className="absolute inset-2 rounded-full border border-blue-500/20 group-hover:border-blue-500/70 border-dashed animate-spin-ccw group-hover:animate-spin-ccw-fast transition-all duration-300" />

                    {/* Ring 3 (Solid/Segments) */}
                    <div className="absolute inset-4 rounded-full border-2 border-blue-500/10 group-hover:border-blue-500/40 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.2)] flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full border-2 border-[#000000] bg-blue-500/5 group-hover:bg-blue-500/20 flex items-center justify-center transition-all duration-500 relative overflow-hidden">
                        
                        {/* Glow Core */}
                        <div 
                          className={`w-5 h-5 rounded-full transition-all duration-500 relative z-10 ${
                            isPoweringUp 
                              ? "bg-white shadow-[0_0_25px_#fff]" 
                              : "bg-blue-600 shadow-[0_0_12px_#2563eb] group-hover:bg-white group-hover:shadow-[0_0_20px_#2563eb]"
                          }`} 
                        />
                      </div>
                    </div>

                    {/* Glowing aura under reactor */}
                    <div className="absolute inset-0 rounded-full bg-blue-500/5 group-hover:bg-blue-500/10 transition-all duration-500 blur-md pointer-events-none" />
                  </button>

                  <span className="font-stardom text-xs uppercase tracking-widest text-gray-500 mt-3 group-hover:text-blue-400 select-none pointer-events-none">
                    {isPoweringUp ? "Engaging Core" : "Initiate Reactor"}
                  </span>
                </div>

              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12 flex flex-col items-center"
              >
                {/* Spinning Success Arc Reactor */}
                <div className="relative w-36 h-36 flex items-center justify-center mb-8">
                  <div className="absolute inset-0 rounded-full border-2 border-blue-500 animate-spin-cw-fast shadow-[0_0_20px_rgba(37,99,235,0.3)]" />
                  <div className="absolute inset-3 rounded-full border-2 border-dashed border-blue-600 animate-spin-ccw-fast" />
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-[0_0_35px_#fff] relative">
                    <svg className="w-8 h-8 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>

                <h3 className="font-boska text-4xl font-extrabold text-blue-500 mb-2 uppercase tracking-wide text-glow-cyan">
                  ACCESS GRANTED
                </h3>
                <p className="font-stardom text-white/70 text-base uppercase tracking-widest mb-6">
                  Dossier Database Entry Confirmed
                </p>
                <p className="font-switzer text-gray-300 text-base max-w-md mx-auto leading-relaxed mb-8">
                  Operative **{formData.name}** has been assigned to operations **{formData.mission.toUpperCase()}**. Confirmation sent to **{formData.email}**. Stand by for deployment.
                </p>

                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-full border border-gray-600 hover:border-blue-500 text-xs font-stardom tracking-widest text-gray-400 hover:text-blue-500 hover:shadow-[0_0_12px_rgba(37,99,235,0.2)] transition-all duration-300"
                >
                  Register New Agent
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
