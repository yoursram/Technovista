"use client";

import React from "react";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedinIn, FaDiscord } from "react-icons/fa";
import Magnetic from "./Magnetic";

export default function Footer() {
  return (
    <footer className="relative bg-[#000000] border-t border-red-500/15 overflow-hidden pt-16 pb-8 select-none">
      {/* Holographic Radar Backdrop */}
      <div className="absolute inset-0 bg-radar opacity-[0.04] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />

      {/* SVG Animated Circuit Lines Divider */}
      <div className="absolute top-0 left-0 w-full h-24 overflow-hidden pointer-events-none opacity-40">
        <svg className="w-full h-full" viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 50 H300 L350 10 H600 L630 40 H900 L950 90 H1200 L1250 50 H1440"
            stroke="url(#circuit-grad)"
            strokeWidth="1.5"
            strokeDasharray="40 120"
            className="animate-[circuit_25s_linear_infinite]"
          />
          <path
            d="M50 80 H250 L280 50 H500 L540 90 H800 L830 30 H1150 L1180 60 H1390"
            stroke="url(#circuit-grad-secondary)"
            strokeWidth="1"
            strokeDasharray="30 180"
            className="animate-[circuit_20s_linear_infinite_reverse]"
          />
          <defs>
            <linearGradient id="circuit-grad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#850307" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#850307" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#850307" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="circuit-grad-secondary" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#850307" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#850307" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#850307" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <style jsx global>{`
        @keyframes circuit {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {/* Brand Section */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-3 mb-6">
            <div className="relative w-7 h-7 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#850307]/45 border-dashed animate-spin-cw" />
              <div className="w-1.5 h-1.5 bg-[#850307] rounded-full" />
            </div>
            <span className="font-stardom text-2xl tracking-wider text-white">
              MISSION COMMAND <span className="text-[#850307]">2K26</span>
            </span>
          </div>
          <p className="font-switzer text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
            Enter the mission command portal. VJ Data Questers presents a premium Marvel-themed technical challenge engineered for the worthy.
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-3">
            {[
              { icon: <FaInstagram />, href: "https://instagram.com" },
              { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
              { icon: <FaGithub />, href: "https://github.com" },
              { icon: <FaDiscord />, href: "https://discord.gg" }
            ].map((soc, i) => (
              <Magnetic key={i} pullStrength={0.25}>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-red-500/5 border border-red-500/20 hover:border-red-500 flex items-center justify-center text-gray-400 hover:text-[#850307] hover:shadow-[0_0_12px_rgba(133, 3, 7,0.3)] transition-all duration-300"
                >
                  {soc.icon}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-stardom text-sm text-[#850307] tracking-wider uppercase mb-6">
            Command Links
          </h4>
          <ul className="space-y-3 font-switzer text-sm">
            {[
              { name: "Initiate Missions", href: "/#events" },
              { name: "Stark Sponsors", href: "/#sponsors" },
              { name: "S.H.I.E.L.D. Agents", href: "/#team" },
              { name: "Access Database (FAQ)", href: "/#faq" },
              { name: "Join Command Center", href: "/#register" }
            ].map((link, i) => (
              <li key={i}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-[#850307] transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* HQ Address / Details */}
        <div>
          <h4 className="font-stardom text-sm text-[#850307] tracking-wider uppercase mb-6">
            S.H.I.E.L.D. HQ
          </h4>
          <ul className="space-y-3 font-switzer text-sm text-gray-400">
            <li>
              <span className="text-white block font-medium">VJ Data Questers</span>
              VNR VJIET Campus, Bachupally, Hyderabad, India.
            </li>
            <li>
              <span className="text-white block font-medium">Secure Email</span>
              <a href="mailto:support@vjdataquesters.com" className="hover:text-[#850307] transition-colors">
                support@vjdataquesters.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyrights and HUD Terminal Details */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-red-500/10 flex flex-col md:flex-row justify-between items-center z-10 relative">
        <p className="font-switzer text-xs text-gray-500 text-center md:text-left mb-4 md:mb-0">
          © {new Date().getFullYear()} MISSION COMMAND 2K26. All intelligence secured.
        </p>
        <p className="font-stardom text-xs tracking-widest text-center md:text-right text-[#850307]">
          POWERED BY <span className="text-[#850307] hover:text-white transition-colors duration-300">VJ DATA QUESTERS</span>
        </p>
      </div>
    </footer>
  );
}
