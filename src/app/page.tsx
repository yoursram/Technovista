"use client";

import React, { useState, useEffect } from "react";
import LandingIntro from "@/components/LandingIntro";
import SmoothScroll from "@/components/SmoothScroll";
import SparksEffect from "@/components/SparksEffect";
import SketchfabBackground from "@/components/SketchfabBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import EventHub from "@/components/EventHub";
import Sponsors from "@/components/Sponsors";
import Schedule from "@/components/Schedule";
import Registration from "@/components/Registration";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const hasShownIntro = (window as any).__hasShownIntro;
      if (hasShownIntro) {
        setIsLoading(false);
      }
    }
  }, []);

  const handleIntroComplete = () => {
    if (typeof window !== "undefined") {
      (window as any).__hasShownIntro = true;
    }
    setIsLoading(false);
  };

  if (!mounted) {
    return <div className="min-h-screen bg-black" />;
  }

  return (
    <>
      {isLoading ? (
        <LandingIntro onComplete={handleIntroComplete} />
      ) : (
        <SmoothScroll>
          <div className="relative min-h-screen">
            {/* Doctor Strange spark mouse trails */}
            <SparksEffect />
            
            {/* Arc Reactor full screen background */}
            <SketchfabBackground modelId="7c57e1f6b3034194a1e3c8abb3a49df2" />

            <div className="relative z-10">
              {/* Global navigation */}
              <Navbar />
              
              <main>
                <Hero />
                <SectionDivider />
                <About />
                <SectionDivider />
                <EventHub />
                <SectionDivider />
                <Sponsors />
                <SectionDivider />
                <Schedule />
                <SectionDivider />
                <Registration />
                <SectionDivider />
                <Team />
                <SectionDivider />
                <Gallery />
                <SectionDivider />
                <FAQ />
                <SectionDivider />
                <Contact />
              </main>

              {/* System footer */}
              <Footer />
            </div>
          </div>
        </SmoothScroll>
      )}
    </>
  );
}
