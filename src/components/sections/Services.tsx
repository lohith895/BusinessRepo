"use client";

import React from "react";
import { CheckCircle2, ArrowUpRight, Cpu } from "lucide-react";
import { SERVICES } from "@/data/businessrepo";
import { useAppStore } from "@/lib/store";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ChromeCard } from "@/components/ui/ChromeCard";
import { cn } from "@/lib/utils";

export function Services() {
  const divisionMode = useAppStore((s) => s.divisionMode);
  const activeService = useAppStore((s) => s.activeService);
  const setActiveService = useAppStore((s) => s.setActiveService);
  const openContactModal = useAppStore((s) => s.openContactModal);

  if (divisionMode === "business") return null;

  const selected = SERVICES[activeService] ?? SERVICES[0];

  return (
    <section
      id="services"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-24 sm:py-32"
    >
      {/* Section Header matching poster.png */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5AA9FF] font-semibold block mb-2.5">
            WHAT WE DO
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Our Services
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#5AA9FF] to-[#2F7BFF] mt-3.5 shadow-[0_0_14px_rgba(90,169,255,0.65)]" />
        </div>

        <p className="text-sm sm:text-base text-[#DCE5F2] font-medium">
          7 domains · one dedicated team
        </p>
      </div>

      {/* Bespoke Cyber-Engineering HUD Domain Spotlight */}
      <div className="hud-frame glass-surface rounded-3xl p-5 sm:p-7 mb-10 max-w-full overflow-hidden">
        {/* Interactive Domain Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-5 border-b border-white/10 max-w-full">
          <span className="inline-flex items-center gap-1.5 pr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8CBEFF] shrink-0">
            <Cpu className="w-3.5 h-3.5 text-[#5AA9FF]" />
            HUD Focus:
          </span>
          {SERVICES.map((domain, idx) => {
            const active = activeService === idx;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveService(idx)}
                className={cn(
                  "inline-flex items-center min-h-11 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0",
                  active
                    ? "bg-[#1B57DF] text-white shadow-[0_0_18px_rgba(47,123,255,0.5)]"
                    : "bg-white/[0.04] text-[#B4BECE] hover:text-white hover:bg-white/[0.08]"
                )}
              >
                <span className="font-mono text-[10px] text-[#DCE8FF] mr-1.5">
                  {domain.index}
                </span>
                {domain.shortName}
              </button>
            );
          })}
        </div>

        {/* Live Selected Domain Readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5AA9FF]">
                ACTIVE BLUEPRINT // {selected.index}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
              {selected.name}
            </h3>
            <p className="text-base text-[#B0BCD0] leading-relaxed">
              {selected.longDesc}
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col sm:flex-row lg:flex-col justify-between gap-4 lg:items-end">
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2 w-full">
              {selected.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#070D1B]/80 border border-white/[0.07] text-xs text-[#DCE5F2] min-w-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5AA9FF] shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => openContactModal(`${selected.name} Project`)}
              className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl text-xs font-mono uppercase tracking-[0.18em] text-[#8CBEFF] hover:text-white hover:bg-white/[0.04] transition-colors shrink-0 cursor-pointer"
            >
              <span>Discuss {selected.shortName} Build</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* 8-Card Sculpted Bento Grid (7 Domain Cards + 8th Liquid Chrome Card) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICES.map((service, idx) => (
          <ServiceCard key={service.id} service={service} index={idx} />
        ))}
        <ChromeCard />
      </div>
    </section>
  );
}
