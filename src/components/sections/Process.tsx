"use client";

import React, { useEffect, useRef, useState } from "react";
import { MessageSquareCode, Compass, Wrench, Rocket } from "lucide-react";
import { PROCESS_STAGES } from "@/data/businessrepo";
import { cn } from "@/lib/utils";

const STEP_ICONS = [MessageSquareCode, Compass, Wrench, Rocket] as const;

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts drawing when top enters 78% of viewport, completes near 28%
      const raw = (vh * 0.78 - rect.top) / (vh * 0.55 + rect.height * 0.35);
      setLineProgress(Math.min(1, Math.max(0, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-24 sm:py-32"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5AA9FF] font-semibold block mb-2.5">
            HOW WE WORK
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Engineering Pipeline
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#5AA9FF] to-[#2F7BFF] mt-3.5 shadow-[0_0_14px_rgba(90,169,255,0.65)]" />
        </div>

        <p className="text-base text-[#B0BCD0] max-w-md">
          Four transparent milestones taking your concept from initial abstract
          to working build and viva presentation.
        </p>
      </div>

      {/* Scroll-Drawn Horizontal Laser Connector (Desktop) */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[2px] bg-white/10 rounded-full overflow-hidden"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#2F7BFF] via-[#5AA9FF] to-white shadow-[0_0_16px_#5AA9FF]"
            style={{ transform: `scaleX(${lineProgress})` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STAGES.map((stage, idx) => {
            const Icon = STEP_ICONS[idx] ?? Rocket;
            const threshold = idx / (PROCESS_STAGES.length - 0.5);
            const lit = lineProgress >= threshold;

            return (
              <div
                key={stage.index}
                className={cn(
                  "relative rounded-3xl p-6 glass-surface flex flex-col gap-4 transition-all duration-300",
                  lit
                    ? "border-[#5AA9FF]/45 shadow-[0_20px_50px_-15px_rgba(47,123,255,0.28)]"
                    : "opacity-90"
                )}
              >
                {/* Metallic / Glowing Step Node */}
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300",
                      lit
                        ? "bg-[#2F7BFF] border-[#8CBEFF] text-white shadow-[0_0_20px_rgba(90,169,255,0.65)]"
                        : "bg-[#091224] border-white/15 text-[#9AA3B2]"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8CBEFF]">
                    STEP {stage.index}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    {stage.name}
                  </h3>
                  <p className="text-base text-[#B0BCD0] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
