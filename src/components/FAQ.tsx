"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Who is eligible to join the missions?",
    a: "All engineering, technology, and science undergraduates who hold active institutional identification logs are cleared for participation. Ready your terminal systems."
  },
  {
    q: "What are the team size parameters?",
    a: "Team metrics vary by operational node: Stark Hackathon allows 2-4 operatives, Mystic AI allows 1-3, Code Fest and Debug allow 1-2, and Data Detective CTF is for individual/duo teams."
  },
  {
    q: "Are there entry fee coordinates?",
    a: "Negative. S.H.I.E.L.D. protocol registers this symposium as free-access. All operations, lecture nodes, and briefings are funded by the Stark Conglomerate."
  },
  {
    q: "What hardware grid should I bring?",
    a: "Operatives must bring their own computing nodes (laptops) with fully configured build environments. Power outlets and core network grids (WiFi) will be provided at the base site."
  },
  {
    q: "How are the rewards distributions processed?",
    a: "Vibranium Prize pools totaling ₹1,0,000+ will be distributed to first and second tier operatives at the final Valedictory closing node. Transaction logs will be secured."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    if (openIndex === idx) {
      setOpenIndex(null);
    } else {
      setOpenIndex(idx);
    }
  };

  return (
    <section id="faq" className="relative py-24 overflow-hidden select-none">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-boska text-5xl md:text-7xl font-bold tracking-tight text-white uppercase"
          >
            COMMAND DATABASE (FAQ)
          </motion.h2>
          <p className="font-stardom text-white/70 text-sm uppercase tracking-widest mt-2">
            Frequently Queried Directives
          </p>
          <div className="w-24 h-1 bg-[#850307] mx-auto mt-4 shadow-[0_0_8px_#850307]" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-xl border border-white/5 hover:border-red-500/20 overflow-hidden transition-colors duration-300"
              >
                {/* Trigger */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none select-none"
                >
                  <span className="font-stardom text-sm sm:text-base text-white tracking-wide">
                    {faq.q}
                  </span>
                  <span className="text-xl text-[#850307] ml-4 flex-shrink-0">
                    {isOpen ? <RiSubtractLine /> : <RiAddLine />}
                  </span>
                </button>

                {/* Animated Answer Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 font-switzer text-gray-400 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
