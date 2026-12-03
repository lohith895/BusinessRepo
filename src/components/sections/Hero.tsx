"use client";

import React from "react";
import {
  ArrowRight,
  Lightbulb,
  Code2,
  TrendingUp,
  Orbit,
  Zap,
  Cpu,
  Building2,
  GraduationCap,
  Layers,
} from "lucide-react";
import { useAppStore, type DivisionMode } from "@/lib/store";
import { SERVICES } from "@/data/businessrepo";
import { cn } from "@/lib/utils";

const MODES: { id: DivisionMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "all", label: "All Offerings", icon: Layers },
  { id: "business", label: "Business Software", icon: Building2 },
  { id: "academic", label: "Engineering & Academic", icon: GraduationCap },
];

export function Hero() {
  const divisionMode = useAppStore((s) => s.divisionMode);
  const setDivisionMode = useAppStore((s) => s.setDivisionMode);
  const openContactModal = useAppStore((s) => s.openContactModal);
  const hoveredService = useAppStore((s) => s.hoveredService);
  const activeService = useAppStore((s) => s.activeService);
  const setActiveService = useAppStore((s) => s.setActiveService);
  const triggerBoltPulse = useAppStore((s) => s.triggerBoltPulse);

  const isBusiness = divisionMode === "business";
  const hoveredDomain =
    hoveredService !== null ? SERVICES[hoveredService] : null;

  return (
    <section
      id="top"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-28 sm:pt-36 pb-16 lg:pb-24 min-h-[min(95vh,940px)] flex items-center pointer-events-none"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full pointer-events-none">
        {/* Right Column on Desktop / Top Stage on Mobile: 3D Geodesic Core & Medallion Orbit */}
        <div className="order-1 lg:order-2 lg:col-span-5 min-w-0 min-h-[300px] sm:min-h-[420px] lg:min-h-[540px] flex flex-col items-center justify-end select-none">
          <button
            type="button"
            onClick={() => {
              triggerBoltPulse();
              const next = (activeService + 1) % SERVICES.length;
              setActiveService(next);
              if (divisionMode === "business") setDivisionMode("all");
              requestAnimationFrame(() => {
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" });
              });
            }}
            className="pointer-events-auto inline-flex items-center justify-center gap-2 min-h-11 max-w-full px-4 py-2.5 rounded-full bg-[#070E20]/85 hover:bg-[#0D1A36] backdrop-blur-xl border border-[#5AA9FF]/35 hover:border-[#8CBEFF] text-[11px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#9CC8FF] hover:text-white text-center leading-snug shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition-all cursor-pointer"
          >
            <Orbit className="w-3.5 h-3.5 text-[#5AA9FF] animate-spin [animation-duration:10s] shrink-0" />
            <span className="break-words">
              {hoveredDomain
                ? `${hoveredDomain.index} · ${hoveredDomain.name} — Click to Inspect`
                : "Interactive 3D Core · Click Orbit Icons"}
            </span>
          </button>
        </div>

        {/* Left Column: Interactive Dual-Division Switcher + Monumental Typography */}
        <div className="order-2 lg:order-1 lg:col-span-7 min-w-0 flex flex-col items-start text-left pointer-events-auto">
          {/* Interactive Division Mode Toggle (Switches Hero & Filters Page View) */}
          <div
            role="tablist"
            aria-label="BusinessRepo Divisions"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl glass-surface mb-6 max-w-full"
          >
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = divisionMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDivisionMode(m.id)}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 min-h-11 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-gradient-to-r from-[#1F63E8] to-[#164BC8] text-white shadow-[0_0_20px_rgba(47,123,255,0.45)]"
                      : "text-[#B4BECE] hover:text-white hover:bg-white/[0.05]"
                  )}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 max-w-full px-3.5 sm:px-4 py-1.5 rounded-full bg-[#0A1428]/85 border border-[#2F7BFF]/40 shadow-[0_0_22px_rgba(47,123,255,0.2)] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#5AA9FF] shadow-[0_0_10px_#5AA9FF] animate-pulse shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#DCE8FF] font-medium leading-snug break-words">
              {isBusiness
                ? "SOFTWARE FOR EVERY BUSINESS"
                : divisionMode === "academic"
                ? "FINAL-YEAR & ACADEMIC PROJECTS"
                : "ENTERPRISE SOFTWARE · IT & ENGINEERING R&D"}
            </span>
          </div>

          {/* Monumental Unbounded Heading */}
          {isBusiness ? (
            <h1 className="font-display font-black text-[1.9rem] min-[375px]:text-4xl sm:text-6xl xl:text-[4.25rem] leading-[1.08] tracking-tight text-white mb-5 max-w-full break-words">
              Your Business,
              <br />
              <span className="text-gradient-accent">Powered Up.</span>
            </h1>
          ) : (
            <h1 className="font-display font-black text-[1.9rem] min-[375px]:text-4xl sm:text-6xl xl:text-[4.25rem] leading-[1.08] tracking-tight text-white mb-5 max-w-full break-words">
              Turning Ideas
              <br />
              into <span className="text-gradient-accent">Reality</span>
            </h1>
          )}

          {/* Dynamic Lead Paragraph */}
          <p className="text-base sm:text-lg text-[#B0BCD0] max-w-xl leading-relaxed mb-7">
            {isBusiness
              ? "Custom software, websites and digital marketing for every business, from a single shop to a multi-branch enterprise."
              : divisionMode === "academic"
              ? "End-to-end project development across software, hardware and engineering domains."
              : "Custom POS, ERP, websites & apps for growing businesses — alongside end-to-end software, AI/ML, IoT, Mechanical & ECE engineering projects."}
          </p>

          {/* Capability Chips (Automate/Digitize/Grow vs Innovate/Develop/Grow) */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {isBusiness ? (
              <>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-surface text-sm font-medium text-[#F3F5F8]">
                  <Zap className="w-4 h-4 text-[#5AA9FF]" />
                  <span>Automate</span>
                </div>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-surface text-sm font-medium text-[#F3F5F8]">
                  <Cpu className="w-4 h-4 text-[#8CBEFF]" />
                  <span>Digitize</span>
                </div>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-surface text-sm font-medium text-[#F3F5F8]">
                  <TrendingUp className="w-4 h-4 text-[#5AA9FF]" />
                  <span>Grow</span>
                </div>
              </>
            ) : (
              <>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-surface text-sm font-medium text-[#F3F5F8]">
                  <Lightbulb className="w-4 h-4 text-[#8CBEFF]" />
                  <span>Innovate</span>
                </div>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-surface text-sm font-medium text-[#F3F5F8]">
                  <Code2 className="w-4 h-4 text-[#5AA9FF]" />
                  <span>Develop</span>
                </div>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-surface text-sm font-medium text-[#F3F5F8]">
                  <TrendingUp className="w-4 h-4 text-[#8CBEFF]" />
                  <span>Grow</span>
                </div>
              </>
            )}
          </div>

          {/* Primary & Secondary Action Capsules */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-9">
            <button
              type="button"
              onClick={() =>
                openContactModal(
                  isBusiness
                    ? "Custom Business Software"
                    : divisionMode === "academic"
                    ? "Engineering / Academic Project"
                    : undefined
                )
              }
              className="group inline-flex items-center justify-center gap-2.5 min-h-12 rounded-full px-6 sm:px-7 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#1F63E8] to-[#164BC8] border border-[#8CBEFF]/45 shadow-[0_0_28px_rgba(47,123,255,0.5)] hover:shadow-[0_0_38px_rgba(90,169,255,0.75)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
            </button>

            {divisionMode !== "academic" && (
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 min-h-12 rounded-full px-6 py-3 text-base font-medium text-[#F3F5F8] glass-surface hover:border-[#5AA9FF]/55 hover:bg-[#101B33]/80 transition-all"
              >
                <span>12 Business Solutions</span>
              </a>
            )}

            {divisionMode !== "business" && (
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 min-h-12 rounded-full px-6 py-3 text-base font-medium text-[#F3F5F8] glass-surface hover:border-[#5AA9FF]/55 hover:bg-[#101B33]/80 transition-all"
              >
                <span>7 Engineering Domains</span>
              </a>
            )}
          </div>

          {/* Telemetry Metrics Strip Covering Both Posters */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/12 w-full max-w-xl">
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-white">
                12+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA3B2] mt-0.5">
                Business Suites
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-chrome">
                19+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA3B2] mt-0.5">
                Industry Sectors
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-[#8CBEFF]">
                07
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA3B2] mt-0.5">
                R&amp;D Domains
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
