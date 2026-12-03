"use client";

import React, { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";

export const SiteBackdrop: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);

  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`;
      }
      setScrollProgress(p);
    };

    const updatePointer = (e: PointerEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(720px circle at ${e.clientX}px ${e.clientY}px, rgba(47, 123, 255, 0.11), rgba(90, 169, 255, 0.03) 40%, transparent 70%)`;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, [setScrollProgress]);

  return (
    <>
      {/* Sleek 2px liquid-chrome & electric-blue top progress ribbon */}
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left scale-x-0 bg-gradient-to-r from-[#2F7BFF] via-[#8CBEFF] to-white shadow-[0_0_16px_rgba(90,169,255,0.85)]"
      />

      {/* Multi-Layered Cinematic Spatial Backdrop */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#03060E]"
        aria-hidden="true"
      >
        {/* 1. Crown Horizon Atmospheric Glow */}
        <div
          className="absolute top-[-22%] left-1/2 -translate-x-1/2 w-full max-w-[1650px] h-[640px] rounded-full opacity-95"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(47, 123, 255, 0.24) 0%, rgba(28, 78, 216, 0.1) 42%, transparent 74%)",
          }}
        />

        {/* 2. Angled Conic Volumetric Light Ribbon (Right 3D Stage) */}
        <div
          className="aurora-beam-primary absolute top-[-8%] right-[-12%] w-[920px] h-[920px] rounded-full blur-[85px] opacity-85"
          style={{
            background:
              "conic-gradient(from 205deg at 50% 50%, rgba(47, 123, 255, 0.28) 0deg, rgba(140, 190, 255, 0.16) 55deg, transparent 140deg, rgba(90, 169, 255, 0.2) 290deg, transparent 360deg)",
          }}
        />

        {/* 3. Deep Sapphire Counter-Drifting Nebula (Left Lower Stage) */}
        <div
          className="aurora-beam-secondary absolute bottom-[-16%] left-[-12%] w-[860px] h-[860px] rounded-full blur-[95px] opacity-80"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(90, 169, 255, 0.08) 45%, transparent 72%)",
          }}
        />

        {/* 4. Chrome-Silver Specular Zenith Mist */}
        <div
          className="absolute top-[28%] left-[18%] w-[520px] h-[320px] rounded-full blur-[110px] opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(226, 236, 248, 0.22) 0%, transparent 70%)",
          }}
        />

        {/* 5. Masked Optical Micro-Dot Constellation */}
        <div className="absolute inset-0 constellation-dots opacity-75" />

        {/* 6. Subtle 3D Perspective Horizon Floor at Bottom */}
        <div className="absolute bottom-0 left-[-15%] right-[-15%] h-[42vh] horizon-grid opacity-65" />

        {/* 7. Interactive Cursor Ambient Light Pool */}
        <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
      </div>
    </>
  );
};
