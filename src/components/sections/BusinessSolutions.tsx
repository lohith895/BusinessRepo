"use client";

import React, { useRef, useState } from "react";
import {
  ScanBarcode,
  Layers,
  Users,
  Package,
  Calculator,
  IdCard,
  ShoppingCart,
  Globe,
  Smartphone,
  CalendarCheck,
  BarChart3,
  Megaphone,
} from "lucide-react";
import { BUSINESS_SOLUTIONS, type BusinessSolution } from "@/data/businessrepo";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const SOLUTION_ICONS = [
  ScanBarcode,
  Layers,
  Users,
  Package,
  Calculator,
  IdCard,
  ShoppingCart,
  Globe,
  Smartphone,
  CalendarCheck,
  BarChart3,
  Megaphone,
] as const;

interface SolutionCardProps {
  solution: BusinessSolution;
  index: number;
}

function SolutionCard({ solution, index }: SolutionCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const setHoveredService = useAppStore((s) => s.setHoveredService);
  const activeSolution = useAppStore((s) => s.activeSolution);
  const setActiveSolution = useAppStore((s) => s.setActiveSolution);
  const openContactModal = useAppStore((s) => s.openContactModal);

  const Icon = SOLUTION_ICONS[index] ?? Layers;
  const isSelected = activeSolution === index;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    setHoveredService(null);
  };

  return (
    <article
      ref={cardRef}
      onPointerEnter={() => {
        setActiveSolution(index);
        // Sync subtle highlight onto one of the 7 3D orbit medallions
        setHoveredService(index % 7);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => {
        setActiveSolution(index);
        openContactModal(`${solution.name} (${solution.tags.join(", ")})`);
      }}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease"
            : "border-color 0.25s ease, box-shadow 0.25s ease",
      }}
      className={cn(
        "group relative min-w-0 rounded-3xl p-6 flex flex-col justify-between cursor-pointer overflow-hidden select-none min-h-[256px]",
        "glass-surface",
        isSelected
          ? "border-[#5AA9FF]/55 shadow-[0_24px_60px_-12px_rgba(47,123,255,0.34),inset_0_1px_0_rgba(255,255,255,0.22)]"
          : "hover:border-[#5AA9FF]/45"
      )}
    >
      {/* Dynamic cursor spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(90, 169, 255, 0.15), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div
            className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300",
              "bg-[#0B1730] border border-[#3B82F6]/45 shadow-[0_0_22px_rgba(47,123,255,0.28)]",
              "group-hover:border-[#8CBEFF] group-hover:shadow-[0_0_28px_rgba(90,169,255,0.55)] group-hover:scale-105"
            )}
          >
            <Icon className="w-5 h-5 text-[#8CBEFF] group-hover:text-white transition-colors" />
          </div>

          <span className="font-mono text-[11px] tracking-[0.2em] text-[#9AA3B2]/65 group-hover:text-[#8CBEFF] transition-colors">
            {solution.index}
          </span>
        </div>

        <h3 className="font-display font-bold text-lg text-white leading-snug mb-2">
          {solution.name}
        </h3>
        <p className="text-base text-[#B0BCD0] leading-relaxed">
          {solution.desc}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 pt-5">
        {solution.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-[0.15em] font-medium bg-[#0B1528]/90 text-[#8CBEFF] border border-[#2F7BFF]/28"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function BusinessSolutions() {
  const divisionMode = useAppStore((s) => s.divisionMode);

  if (divisionMode === "academic") return null;

  return (
    <section
      id="solutions"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-28"
    >
      {/* Section Header matching BuSinessRepo_Business_Poster.png */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5AA9FF] font-semibold block mb-2.5">
            WHAT WE BUILD
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Business Solutions
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#5AA9FF] to-[#2F7BFF] mt-3.5 shadow-[0_0_14px_rgba(90,169,255,0.65)]" />
        </div>

        <p className="text-sm sm:text-base text-[#DCE5F2] font-medium">
          12 solutions · fully customised
        </p>
      </div>

      {/* 12-Card Customised Software Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {BUSINESS_SOLUTIONS.map((solution, idx) => (
          <SolutionCard key={solution.id} solution={solution} index={idx} />
        ))}
      </div>
    </section>
  );
}
