"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import Magnetic from "./Magnetic";

const navLinks = [
  { name: "Home", href: "/#hero" },
  { name: "Events", href: "/#events" },
  { name: "Sponsors", href: "/#sponsors" },
  { name: "Schedule", href: "/#schedule" },
  { name: "Team", href: "/#team" },
  { name: "Gallery", href: "/#gallery" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-[#000000]/75 backdrop-blur-md border-b border-red-500/15 py-3 shadow-[0_4px_30px_rgba(133, 3, 7,0.04)]"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link href="/#hero" className="flex items-center space-x-2 select-none group">
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Spinning Mini Arc Reactor Icon */}
              <div className="absolute inset-0 rounded-full border border-red-500/40 border-dashed animate-spin-cw group-hover:border-red-500" />
              <div className="absolute inset-1.5 rounded-full border border-dashed border-red-500/20 animate-spin-ccw" />
              <div className="w-2 h-2 bg-[#850307] rounded-full shadow-[0_0_8px_#850307]" />
            </div>
            <span className="font-stardom text-xl tracking-wider text-white group-hover:text-[#850307] transition-colors duration-300">
              MISSION COMMAND
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Magnetic key={link.name} pullStrength={0.25}>
                <Link
                  href={link.href}
                  className="px-4 py-2 font-switzer font-medium text-sm text-gray-300 hover:text-[#850307] transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[#850307] transition-all duration-300 group-hover:w-3/4 group-hover:left-[12.5%]" />
                </Link>
              </Magnetic>
            ))}
            
            {/* Register CTA Button */}
            <div className="pl-4">
              <Magnetic pullStrength={0.15}>
                <Link
                  href="/#register"
                  className="px-5 py-2 rounded-full border border-red-500 text-xs tracking-wider uppercase font-stardom text-[#850307] hover:bg-[#850307] hover:text-[#000000] hover:shadow-[0_0_15px_#850307] transition-all duration-500"
                >
                  Register Now
                </Link>
              </Magnetic>
            </div>
          </nav>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-300 hover:text-[#850307] focus:outline-none z-50 text-2xl transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {isOpen ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 lg:hidden flex flex-col justify-center items-center bg-[#000000]/95 backdrop-blur-lg border-b border-red-500/20  overflow-hidden"
          >
            <div className="absolute inset-0 bg-radar opacity-10 pointer-events-none" />
            <nav className="flex flex-col space-y-6 text-center select-none z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={handleLinkClick}
                    className="font-stardom text-2xl text-gray-200 hover:text-[#850307] transition-colors duration-300 block py-2 px-6"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-4"
              >
                <Link
                  href="/#register"
                  onClick={handleLinkClick}
                  className="px-8 py-3 rounded-full border border-red-500 text-sm tracking-wider uppercase font-stardom text-[#850307] hover:bg-[#850307] hover:text-[#000000] hover:shadow-[0_0_15px_#850307] transition-all duration-300"
                >
                  Register Now
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
