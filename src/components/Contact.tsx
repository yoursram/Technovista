"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiMailSendLine, RiPhoneLine, RiMapPinLine, RiTerminalLine } from "react-icons/ri";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: ""
  });
  const [transmitting, setTransmitting] = useState(false);
  const [transmitted, setTransmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.subject || !formData.message) return;

    setTransmitting(true);
    setTimeout(() => {
      setTransmitting(false);
      setTransmitted(true);
      setFormData({ name: "", subject: "", message: "" });
      setTimeout(() => setTransmitted(false), 4000);
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden select-none">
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
            TRANSMIT COMMS
          </motion.h2>
          <p className="font-stardom text-white/70 text-sm uppercase tracking-widest mt-2">
            Secure Command Channels
          </p>
          <div className="w-24 h-1 bg-[#850307] mx-auto mt-4 shadow-[0_0_8px_#850307]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch max-w-5xl mx-auto">
          {/* Info Dossier Node */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 rounded-2xl border border-red-500/15 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-2 right-4 font-mono text-[8px] text-red-500/30">
              SYS_CHANNEL // AUDIO_SEC
            </div>

            <div>
              <h3 className="font-stardom text-2xl text-[#850307] tracking-wider uppercase mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#850307] rounded-full animate-pulse" />
                COMMS TERMINAL INFO
              </h3>
              <p className="font-switzer text-gray-300 text-sm leading-relaxed mb-8">
                Establish a direct link to the S.H.I.E.L.D. mission coordinator. For urgent clearances regarding registrations or accommodations, contact through the secure phone coordinates below.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: <RiPhoneLine />,
                  title: "Tactical Hotlines",
                  val: "+91 99988 87776 (Operations), +91 88877 76665 (Technical)"
                },
                {
                  icon: <RiMailSendLine />,
                  title: "Secure Terminal Email",
                  val: "missions@vjdataquesters.com"
                },
                {
                  icon: <RiMapPinLine />,
                  title: "Base Node Coordinates",
                  val: "VNR VJIET Campus, Pragathi Nagar, Bachupally, Hyderabad"
                }
              ].map((info, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg border border-red-500/20 bg-red-500/5 text-[#850307] flex items-center justify-center text-lg flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-stardom text-xs text-white uppercase tracking-wider mb-1">
                      {info.title}
                    </h4>
                    <p className="font-switzer text-gray-400 text-xs sm:text-sm">
                      {info.val}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form Transmit Node */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 rounded-2xl border border-red-500/15 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-2 right-4 font-mono text-[8px] text-red-500/30">
              SYS_CHANNEL // WRITE_SEC
            </div>

            <form onSubmit={handleTransmit} className="space-y-5">
              <h3 className="font-stardom text-xl text-[#850307] tracking-wider uppercase mb-2 flex items-center gap-2">
                <RiTerminalLine className="text-lg" />
                TRANSMIT SECURE WAVE
              </h3>

              {/* Name */}
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Operative Name"
                  required
                  className="w-full px-4 py-3 bg-[#000000]/60 border border-white/5 group-hover:border-white/10 focus:border-[#850307] focus:outline-none rounded-xl text-xs text-white font-switzer transition-all duration-300"
                />
              </div>

              {/* Subject */}
              <div className="relative group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Transmission Code (Subject)"
                  required
                  className="w-full px-4 py-3 bg-[#000000]/60 border border-white/5 group-hover:border-white/10 focus:border-[#850307] focus:outline-none rounded-xl text-xs text-white font-switzer transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your signal payload here..."
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#000000]/60 border border-white/5 group-hover:border-white/10 focus:border-[#850307] focus:outline-none rounded-xl text-xs text-white font-switzer transition-all duration-300 resize-none"
                />
              </div>

              {/* Submit Transmit Button */}
              <button
                type="submit"
                disabled={transmitting}
                className="w-full py-3.5 rounded-xl bg-[#850307]/5 border border-[#850307] hover:bg-[#850307] text-[#850307] hover:text-[#000000] font-stardom text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:shadow-[0_0_15px_#850307] transition-all duration-500"
              >
                {transmitting ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                    Transmitting Wave...
                  </>
                ) : (
                  <>
                    <RiMailSendLine />
                    Transmit Signal
                  </>
                )}
              </button>
            </form>

            {/* Transmission Alert feedback */}
            <div className="h-6 mt-4 flex items-center justify-center text-center">
              <AnimatePresence>
                {transmitted && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="font-mono text-[9px] text-emerald-400 tracking-widest uppercase"
                  >
                    📡 TRANSMISSION RECEIVED. CODES SECURED.
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
