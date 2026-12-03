"use client";

import React from "react";
import {
  Store,
  UtensilsCrossed,
  Stethoscope,
  Pill,
  GraduationCap,
  BookOpen,
  Factory,
  Warehouse,
  Gem,
  Shirt,
  Building2,
  HardHat,
  BedDouble,
  Plane,
  Truck,
  Car,
  Scissors,
  Landmark,
  Sprout,
} from "lucide-react";
import { INDUSTRIES } from "@/data/businessrepo";
import { useAppStore } from "@/lib/store";

const INDUSTRY_ICONS = [
  Store,
  UtensilsCrossed,
  Stethoscope,
  Pill,
  GraduationCap,
  BookOpen,
  Factory,
  Warehouse,
  Gem,
  Shirt,
  Building2,
  HardHat,
  BedDouble,
  Plane,
  Truck,
  Car,
  Scissors,
  Landmark,
  Sprout,
] as const;

export function Industries() {
  const divisionMode = useAppStore((s) => s.divisionMode);
  const openContactModal = useAppStore((s) => s.openContactModal);

  if (divisionMode === "academic") return null;

  return (
    <section
      id="industries"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-28"
    >
      {/* Section Header matching BuSinessRepo_Business_Poster.png */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5AA9FF] font-semibold block mb-2.5">
            WHO WE SERVE
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Industries We Serve
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#5AA9FF] to-[#2F7BFF] mt-3.5 shadow-[0_0_14px_rgba(90,169,255,0.65)]" />
        </div>

        <p className="text-sm sm:text-base text-[#DCE5F2] font-medium">
          19+ sectors · one dedicated team
        </p>
      </div>

      {/* 20-Card Compact Horizontal Bento Grid (19 Sectors + 20th Liquid Chrome Card) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {INDUSTRIES.map((sector, idx) => {
          const Icon = INDUSTRY_ICONS[idx] ?? Store;
          return (
            <button
              key={sector.id}
              type="button"
              onClick={() =>
                openContactModal(`${sector.name} (${sector.features})`)
              }
              className="group glass-surface rounded-2xl p-4 sm:p-5 flex items-center gap-4 text-left hover:border-[#5AA9FF]/55 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl bg-[#0B1730] border border-[#3B82F6]/40 shadow-[0_0_18px_rgba(47,123,255,0.24)] group-hover:border-[#8CBEFF] group-hover:shadow-[0_0_24px_rgba(90,169,255,0.48)] flex items-center justify-center transition-all">
                <Icon className="w-5 h-5 text-[#8CBEFF] group-hover:text-white transition-colors" />
              </div>

              <div className="min-w-0">
                <h3 className="font-display font-bold text-sm sm:text-[15px] text-white leading-snug mb-1 group-hover:text-[#9CC8FF] transition-colors">
                  {sector.name}
                </h3>
                <p className="text-xs text-[#9AA3B2] leading-snug">
                  {sector.features}
                </p>
              </div>
            </button>
          );
        })}

        {/* 20th Card: Signature Brushed Chrome Card matching BuSinessRepo_Business_Poster.png */}
        <button
          type="button"
          onClick={() => openContactModal("Custom Industry Software")}
          className="group chrome-surface rounded-2xl p-5 flex flex-col justify-center text-left relative overflow-hidden hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/45 to-transparent opacity-65 group-hover:opacity-95 transition-opacity"
          />
          <div className="relative z-10">
            <h3 className="font-display font-extrabold text-base sm:text-lg leading-snug text-[#050811] mb-1.5">
              Your business not listed?
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#174EE6] group-hover:text-[#0C35A8] transition-colors">
              <span>We&apos;ll build it for you</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
