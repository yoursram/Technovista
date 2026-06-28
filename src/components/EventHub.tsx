"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  RiFlashlightLine, 
  RiStarLine, 
  RiBugLine, 
  RiSpyLine, 
  RiCompass3Line, 
  RiShieldLine 
} from "react-icons/ri";

interface EventData {
  id: string;
  num: string;
  title: string;
  hero: string;
  tagline: string;
  desc: string;
  imagePath: string;
  accentColor: string;
  glowColor: string;
  icon: React.ReactNode;
}

const events: EventData[] = [
  {
    id: "hackathon",
    num: "01",
    title: "Stark Hackathon",
    hero: "Iron Man",
    tagline: "Build the Future in 24 Hours.",
    desc: "Develop secure, high-capacity, real-time products. Assemble in teams, ingest specifications, design your database architectures, and build complete systems from scratch.",
    imagePath: "/events/ironman.jpg",
    accentColor: "#f97316", // Orange/Amber
    glowColor: "rgba(249, 115, 22, 0.4)",
    icon: <RiFlashlightLine />
  },
  {
    id: "ml-challenge",
    num: "02",
    title: "Mystic AI Quest",
    hero: "Doctor Strange",
    tagline: "We saw 14,005 futures. Build the best model.",
    desc: "Ingest datasets, clean raw entries, build machine learning models, and optimize validation loss coordinates. Portal diagnostics and logic accuracy scores run in real-time.",
    imagePath: "/events/doctorstrange.jpg",
    accentColor: "#FF6D00", // Strange Orange
    glowColor: "rgba(255, 109, 0, 0.4)",
    icon: <RiStarLine />
  },
  {
    id: "debug-or-die",
    num: "03",
    title: "Web Debug Matrix",
    hero: "Spider-Man",
    tagline: "Every Bug Has a Weakness.",
    desc: "Time-critical debugging race. Review code listings, identify syntax leaks, correct memory buffer coordinates, and resolve nested loop anomalies under intense test vectors.",
    imagePath: "/events/spiderman.jpg",
    accentColor: "#f97316", // Orange
    glowColor: "rgba(249, 115, 22, 0.4)",
    icon: <RiBugLine />
  },
  {
    id: "data-detective",
    num: "04",
    title: "Stealth Crypt",
    hero: "Black Panther",
    tagline: "Wakanda Forever. Code Forever.",
    desc: "Cybersecurity capture-the-flag (CTF) operation. Decrypt custom hash matrices, search logs patterns, and hack local access grids to capture secret flags.",
    imagePath: "/events/black panther.jpg",
    accentColor: "#f97316", // Orange
    glowColor: "rgba(249, 115, 22, 0.4)",
    icon: <RiSpyLine />
  },
  {
    id: "dq-code-fest",
    num: "05",
    title: "Mjolnir Code Fest",
    hero: "Thor",
    tagline: "Write Code Worthy of Mjolnir.",
    desc: "Competitive programming marathon. Solve rapid algorithmic puzzles, optimize spatial complexity scores, and write lightning-fast compiled code worthy of Mjolnir.",
    imagePath: "/events/thor.jpg",
    accentColor: "#f97316", // Orange
    glowColor: "rgba(249, 115, 22, 0.4)",
    icon: <RiCompass3Line />
  },
  {
    id: "guest-lectures",
    num: "06",
    title: "Shield Summit",
    hero: "Captain America",
    tagline: "Learn from the Legends.",
    desc: "Gain strategic insights from industry legends and chief system engineers. Keynote discussions touch upon global cybersecurity nets and quantum engineering futures.",
    imagePath: "/events/captainamerica.jpg",
    accentColor: "#f97316", // Orange
    glowColor: "rgba(249, 115, 22, 0.4)",
    icon: <RiShieldLine />
  }
];

export default function EventHub() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isThrottled, setIsThrottled] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  const activeEvent = events[activeIndex];
  const itemHeight = 76; // height of each vertical dial text row (px)
  const rotation = activeIndex * 12; // 12 degrees rotation per item

  // Native wheel listener to hijack body scroll and transition dial seamlessly
  const scrollStateRef = useRef({ activeIndex, isThrottled });
  useEffect(() => {
    scrollStateRef.current = { activeIndex, isThrottled };
  }, [activeIndex, isThrottled]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleNativeWheel = (e: WheelEvent) => {
      const { activeIndex: currIdx, isThrottled: throttled } = scrollStateRef.current;
      
      // Filter out micro-scroll events
      if (Math.abs(e.deltaY) < 15) return;
      
      const scrollingDown = e.deltaY > 0;
      const isAtBoundary = scrollingDown 
        ? currIdx === events.length - 1 
        : currIdx === 0;

      // If we are at the boundary (first event scrolling up, or last event scrolling down),
      // allow default browser/Lenis smooth scrolling to occur.
      if (isAtBoundary) {
        return;
      }

      // Otherwise, prevent main window scroll and stop bubbling to smooth scroll wrappers (Lenis)
      e.preventDefault();
      e.stopPropagation();

      if (throttled) return;

      setIsThrottled(true);
      setTimeout(() => setIsThrottled(false), 350); // 350ms throttle (fast and responsive)

      if (scrollingDown) {
        setActiveIndex((prev) => Math.min(prev + 1, events.length - 1));
      } else {
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    section.addEventListener("wheel", handleNativeWheel, { passive: false });
    return () => {
      section.removeEventListener("wheel", handleNativeWheel);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="events" 
      className="relative py-24 overflow-hidden select-none bg-black"
    >
      
      {/* Diffused emissive radial glow reflecting the active event's theme color */}
      <div 
        className="absolute -left-[200px] top-1/2 -translate-y-1/2 w-[400px] h-[600px] rounded-full bg-[radial-gradient(circle_at_left,_var(--tw-gradient-stops))] from-orange-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none transition-all duration-1000"
        style={{
          backgroundImage: `radial-gradient(circle at left, ${activeEvent.accentColor}26, rgba(0, 0, 0, 0) 100%)`
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading with Brand Orange Styling */}
        <div className="mb-16 text-center lg:text-left">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#f97316]">
            TACTICAL GRID DATABASE // DIRECTIVES
          </span>
          <h2 className="font-boska text-5xl md:text-7xl font-bold tracking-tight text-white uppercase mt-1">
            MISSIONS HUB
          </h2>
          <div className="w-16 h-1 bg-[#f97316] mt-4 shadow-[0_0_8px_#f97316] mx-auto lg:mx-0" />
        </div>

        {/* ========================================================
            1. DESKTOP VIEW: Snapping Circular Dial & Float Card
            ======================================================== */}
        <div className="hidden lg:grid grid-cols-5 gap-12 items-center min-h-[520px]">
          
          {/* Left Column: Snapping Circular Dial list */}
          <div className="col-span-2 relative flex flex-col items-start justify-center h-[420px] w-full">
            
            {/* The Leftmost Circular Dial (SVG mechanical radar display) */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none select-none z-0 hidden lg:block"
              style={{ left: "-380px" }}
            >
              <svg 
                className="w-full h-full fill-none overflow-visible" 
                viewBox="0 0 500 500"
              >
                {/* Rotating group around the true center (250, 250) of the SVG viewport */}
                <g 
                  style={{
                    transformOrigin: "250px 250px",
                    transform: `rotate(${rotation}deg)`,
                    transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)"
                  }}
                >
                  {/* Outer delicate dotted circle */}
                  <circle 
                    cx="250" 
                    cy="250" 
                    r="430" 
                    stroke={`${activeEvent.accentColor}1A`} 
                    strokeWidth="1.2" 
                    strokeDasharray="2 4" 
                    className="transition-colors duration-500"
                  />
                  
                  {/* Outer solid thin track */}
                  <circle 
                    cx="250" 
                    cy="250" 
                    r="410" 
                    stroke={`${activeEvent.accentColor}2D`} 
                    strokeWidth="0.8" 
                    className="transition-colors duration-500"
                  />
                  
                  {/* Inner dashed track */}
                  <circle 
                    cx="250" 
                    cy="250" 
                    r="390" 
                    stroke={`${activeEvent.accentColor}1E`} 
                    strokeWidth="1.2" 
                    strokeDasharray="4 8" 
                    className="transition-colors duration-500"
                  />
                  
                  {/* Fine instrument ticks */}
                  {Array.from({ length: 61 }).map((_, i) => {
                    const angleDeg = -40 + (i / 60) * 80; // Sweep from -40 to 40 degrees
                    const angleRad = (angleDeg * Math.PI) / 180;
                    
                    const isMajor = i % 5 === 0;
                    const rInner = 395;
                    const rOuter = isMajor ? 412 : 404;
                    
                    const x1 = 250 + Math.cos(angleRad) * rInner;
                    const y1 = 250 + Math.sin(angleRad) * rInner;
                    const x2 = 250 + Math.cos(angleRad) * rOuter;
                    const y2 = 250 + Math.sin(angleRad) * rOuter;
                    
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isMajor ? `${activeEvent.accentColor}66` : `${activeEvent.accentColor}26`}
                        strokeWidth={isMajor ? 1.5 : 0.8}
                        className="transition-colors duration-500"
                      />
                    );
                  })}
                  
                  {/* Degree markers along the circumference */}
                  {Array.from({ length: 9 }).map((_, i) => {
                    const angleDeg = -40 + i * 10;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const rText = 426;
                    const x = 250 + Math.cos(angleRad) * rText;
                    const y = 250 + Math.sin(angleRad) * rText;
                    
                    return (
                      <text
                        key={i}
                        x={x}
                        y={y}
                        fill={`${activeEvent.accentColor}33`}
                        fontSize="7"
                        fontFamily="monospace"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${angleDeg + 90}, ${x}, ${y})`}
                        className="transition-colors duration-500"
                      >
                        {`${(i * 10).toString().padStart(2, "0")}°`}
                      </text>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Fixed Center Indicator Bracket (— 01 ]) */}
            <div 
              className="absolute left-[90px] top-1/2 -translate-y-1/2 pointer-events-none z-20 font-mono text-xs tracking-widest flex items-center transition-colors duration-500"
              style={{ 
                color: activeEvent.accentColor,
                textShadow: `0 0 10px ${activeEvent.accentColor}B3` 
              }}
            >
              <span className="w-12 h-[1.5px] bg-current mr-3 opacity-60" />
              <span className="font-bold mr-1 text-[11px]">{activeEvent.num}</span>
              <span className="text-base font-light">]</span>
            </div>

            {/* Vertical translating menu (no scrollbar glitches) */}
            <div className="relative h-[380px] w-full overflow-hidden flex flex-col justify-center z-10">
              <div 
                className="flex flex-col select-none"
                style={{
                  transform: `translateY(${(2 - activeIndex) * itemHeight}px)`, // centers active item at index 2
                  transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              >
                {events.map((e, idx) => {
                  const isActive = idx === activeIndex;
                  const distance = Math.abs(idx - activeIndex);
                  
                  // Styling parameters based on distance from active center bracket
                  const opacity = distance === 0 ? 1 : distance === 1 ? 0.35 : distance === 2 ? 0.12 : 0;
                  const scale = distance === 0 ? 1.05 : distance === 1 ? 0.95 : 0.85;
                  const blur = distance === 0 ? "blur(0px)" : distance === 1 ? "blur(0.5px)" : "blur(2px)";

                  return (
                    <button
                      key={e.id}
                      onClick={() => setActiveIndex(idx)}
                      className="w-full h-[76px] flex items-center pl-[200px] pr-4 cursor-pointer select-none transition-all duration-500 focus:outline-none"
                      style={{
                        opacity,
                        transform: `scale(${scale})`,
                        filter: blur,
                        transformOrigin: "left center"
                      }}
                    >
                      <span 
                        className={`font-switzer font-bold tracking-[0.2em] text-lg sm:text-xl lg:text-2xl uppercase transition-colors duration-300 ${
                          isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
                        }`}
                        style={isActive ? {
                          textShadow: `0 0 10px ${activeEvent.accentColor}4D`
                        } : undefined}
                      >
                        {e.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle scroll tip */}
            <div className="absolute bottom-2 left-[200px] font-mono text-[8px] text-gray-500 uppercase tracking-widest pointer-events-none">
              SCROLL SECTOR / CLICK DIAL TO NAVIGATE
            </div>
          </div>

          {/* Right Column: Smaller Preview Card positioned to the far right */}
          <div className="col-span-3 flex justify-end w-full lg:pr-12">
            <Link 
              href={`/events/${activeEvent.id}`}
              className="w-full max-w-[350px] h-[460px] rounded-[40px] border border-white/5 relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.75)] bg-[#090b10]/95 group transition-all duration-500 hover:border-white/10"
              style={{
                boxShadow: `0 0 45px ${activeEvent.glowColor}`
              }}
            >
              
              {/* Card contents slide to the right side and scale down slightly */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: -15, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 15, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full p-8 md:p-10 flex flex-col justify-end"
                >
                  {/* Background image container */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img 
                      src={activeEvent.imagePath} 
                      alt={activeEvent.title}
                      className="w-full h-full object-cover filter brightness-[0.52] contrast-[1.08] transition-transform duration-[12000ms] ease-out scale-105 group-hover:scale-110"
                    />
                    {/* Sunset dark visual overlay gradients */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#090b10]/70 to-[#090b10]/10" />
                  </div>

                  {/* Dynamic text details in bottom-left corner */}
                  <div className="relative z-10 w-full flex flex-col items-start select-none">
                    {/* Event Name */}
                    <h3 className="font-switzer font-black text-2xl sm:text-3xl text-white uppercase tracking-wider mb-2 leading-none">
                      {activeEvent.title}
                    </h3>

                    {/* Event Description */}
                    <p className="font-switzer text-gray-400 text-xs sm:text-[13px] leading-relaxed max-w-[280px] font-light">
                      {activeEvent.desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

            </Link>
          </div>

        </div>

        {/* ========================================================
            2. MOBILE VIEW: Original Responsive Stacked Grid
            ======================================================== */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((e) => (
            <Link 
              key={e.id}
              href={`/events/${e.id}`}
              className="w-full h-[360px] rounded-3xl border border-white/5 relative overflow-hidden flex flex-col justify-end p-8 shadow-md bg-[#090b10]/95 group active:scale-[0.98] transition-all"
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src={e.imagePath} 
                  alt={e.title}
                  className="w-full h-full object-cover filter brightness-[0.55] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-transparent to-transparent" />
              </div>

              {/* Dynamic text details */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="font-stardom text-[8px] tracking-wider uppercase text-gray-400 mb-1">
                  HERO: {e.hero.toUpperCase()}
                </span>
                <h3 className="font-switzer font-bold text-2xl text-white uppercase tracking-wide mb-1 leading-none">
                  {e.title}
                </h3>
                <p className="font-switzer text-gray-400 text-[11px] sm:text-xs leading-relaxed max-w-xs font-light">
                  {e.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
