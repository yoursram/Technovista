"use client";

import React from "react";
import { motion, useScroll, useTransform, useMotionValue, animate } from "framer-motion";

interface SketchfabBackgroundProps {
  modelId: string;
  overlayOpacity?: number; // 0.40 to 0.75
  fadeOutOnScroll?: boolean;
}

const heroGlows: Record<string, string> = {
  // Arc Reactor
  "7c57e1f6b3034194a1e3c8abb3a49df2": "rgba(0, 229, 255, 0.15)",
  // Iron Man
  "69dde1ad49e94852984e3d83928efd65": "rgba(161, 18, 23, 0.25)",
  // Spiderman
  "11258609738d479abd4af04bd6c8c1b8": "rgba(25, 118, 210, 0.18)",
  // Thor Hammer
  "24b558bda86f41f19fa45ff3f6056273": "rgba(0, 229, 255, 0.22)",
  // Dr Strange
  "f236e1da1b574a98bb6466b9d4e7e20c": "rgba(255, 109, 0, 0.2)",
  // Black Panther
  "9c33cfe0a90f4e9f8c318a5b6ad63988": "rgba(156, 39, 176, 0.22)",
  // Captain America
  "f1ef32ced357429ab4ea9c6e971e77eb": "rgba(13, 71, 161, 0.18)"
};

export default function SketchfabBackground({
  modelId,
  overlayOpacity = 0.48,
  fadeOutOnScroll = true,
}: SketchfabBackgroundProps) {
  const { scrollY } = useScroll();
  const mountOpacity = useMotionValue(0);

  React.useEffect(() => {
    // Fade in background model after 8.0 seconds to mask standard load text
    const timer = setTimeout(() => {
      animate(mountOpacity, 1, { duration: 1.2, ease: "easeOut" });
    }, 8000);
    return () => clearTimeout(timer);
  }, [modelId, mountOpacity]);

  // Scroll animations: scale and rotate background model smoothly
  const scale = useTransform(scrollY, [0, 1200], [1.06, 1.28]);
  const y = useTransform(scrollY, [0, 1200], ["-50%", "-42%"]);
  const rotate = useTransform(scrollY, [0, 1200], [0, 12]);

  // Map scroll distance to model opacity to fade out past the landing details
  const scrollOpacity = useTransform(scrollY, [100, 550], [1, 0]);

  // GPU-accelerated combination of mount entrance animation and scroll fade-out
  const finalOpacity = useTransform(
    [mountOpacity, scrollOpacity],
    ([mountVal, scrollVal]) => {
      return (mountVal as number) * (fadeOutOnScroll ? (scrollVal as number) : 1);
    }
  );

  const glowColor = heroGlows[modelId] || "rgba(133, 3, 7, 0.15)";

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
      {/* Dynamic Hero Glow Backdrop Aura */}
      <div 
        className="absolute inset-0 pointer-events-none filter blur-[120px]"
        style={{
          background: `radial-gradient(circle at center, ${glowColor} 0%, transparent 60%)`,
        }}
      />

      {/* 3D Model Embed Iframe with Framer Motion transforms */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[115vw] h-[115vh] border-0"
        style={{
          scale,
          y,
          rotate,
          x: "-50%",
          opacity: finalOpacity,
        }}
      >
        <iframe
          src={`https://sketchfab.com/models/${modelId}/embed?autostart=1&camera=0&preload=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_watermark=0&ui_watermark_link=0&ui_hint=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0&scrollwheel=0&transparent=1&dnt=1&ui_loading=0`}
          title="Sketchfab Background Model"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          className="w-full h-full pointer-events-none"
          style={{
            border: 0,
            filter: "brightness(1.22) contrast(1.12)",
          }}
        />
      </motion.div>
      
      {/* Dark tint overlay for readability */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/30 to-[#000000] pointer-events-none"
        style={{
          backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
        }}
      />

      {/* Futuristic HUD overlay details */}
      <div className="absolute inset-0 bg-radar opacity-[0.06] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.12)_50%)] bg-[length:100%_4px] pointer-events-none" />
    </div>
  );
}
