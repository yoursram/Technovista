"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

interface MiniModelViewerProps {
  modelId: string;
  glowColor: string;
}

export default function MiniModelViewer({ modelId, glowColor }: MiniModelViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.15 });
  const [isRendered, setIsRendered] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setIsRendered(true), 2500);
      return () => clearTimeout(timer);
    } else {
      setIsRendered(false);
    }
  }, [isInView]);

  return (
    <div 
      ref={containerRef}
      className="w-full h-44 rounded-xl overflow-hidden relative glass-card border border-white/10 flex items-center justify-center pointer-events-none select-none"
    >
      {/* Soft hero-specific aura behind the 3D model */}
      <div 
        className="absolute inset-0 filter blur-[40px] opacity-[0.25] transition-all duration-500"
        style={{
          background: `radial-gradient(circle at center, ${glowColor} 0%, transparent 70%)`
        }}
      />

      {/* Futuristic pulse borders */}
      <div className="absolute inset-0 border border-white/5 rounded-xl pointer-events-none" />
      <motion.div 
        className="absolute inset-0 border rounded-xl pointer-events-none"
        style={{ borderColor: glowColor, opacity: 0.3 }}
        animate={{
          boxShadow: [
            `inset 0 0 10px ${glowColor}22`,
            `inset 0 0 20px ${glowColor}55`,
            `inset 0 0 10px ${glowColor}22`
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Conditionally render iframe only when in viewport for performance */}
      {isInView && (
        <motion.div
          className="w-[170%] h-[170%] relative flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isRendered ? 1 : 0 }}
          transition={{ duration: 0.7 }}
        >
          <iframe
            src={`https://sketchfab.com/models/${modelId}/embed?autostart=1&camera=0&preload=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_watermark=0&ui_watermark_link=0&ui_hint=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0&scrollwheel=0&transparent=1&dnt=1&autospin=0.2&ui_loading=0`}
            title={`3D Preview ${modelId}`}
            allow="autoplay; fullscreen; xr-spatial-tracking"
            className="w-full h-full pointer-events-none"
            style={{ border: 0, filter: "brightness(1.15) contrast(1.1)" }}
          />
        </motion.div>
      )}

      {/* Show telemetry loader until fully rendered */}
      {!isRendered && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 font-mono text-[9px] text-gray-500 uppercase z-10 bg-black/40">
          <div className="w-6 h-6 rounded-full border border-dashed border-gray-600 animate-spin" />
          <span>Syncing Core...</span>
        </div>
      )}

      {/* Dark vignette overlay for premium visual quality */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />
    </div>
  );
}
