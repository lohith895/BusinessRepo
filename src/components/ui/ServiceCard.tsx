"use client";

import React, { useRef, useState } from "react";
import {
  Globe,
  Wifi,
  BrainCircuit,
  Smartphone,
  LineChart,
  Cog,
  Cpu,
} from "lucide-react";
import type { ServiceDomain } from "@/data/businessrepo";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const DOMAIN_ICONS = [
  Globe,
  Wifi,
  BrainCircuit,
  Smartphone,
  LineChart,
  Cog,
  Cpu,
] as const;

interface ServiceCardProps {
  service: ServiceDomain;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const activeService = useAppStore((s) => s.activeService);
  const setActiveService = useAppStore((s) => s.setActiveService);
  const setHoveredService = useAppStore((s) => s.setHoveredService);

  const isSelected = activeService === index;
  const Icon = DOMAIN_ICONS[index] ?? Globe;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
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
        setHoveredService(index);
        setActiveService(index);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => setActiveService(index)}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease"
            : "border-color 0.25s ease, box-shadow 0.25s ease",
      }}
      className={cn(
        "group relative min-w-0 rounded-3xl p-6 flex flex-col justify-between cursor-pointer overflow-hidden select-none min-h-[268px]",
        "glass-surface",
        isSelected
          ? "border-[#5AA9FF]/55 shadow-[0_24px_60px_-12px_rgba(47,123,255,0.32),inset_0_1px_0_rgba(255,255,255,0.2)]"
          : "hover:border-[#5AA9FF]/45"
      )}
    >
      {/* Dynamic cursor spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(90, 169, 255, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        {/* Top Row: Glowing Blue-Rimmed Icon Tile + Subtle HUD Index */}
        <div className="flex items-center justify-between mb-5">
          <div
            className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300",
              "bg-[#0B1730] border border-[#3B82F6]/45 shadow-[0_0_22px_rgba(47,123,255,0.28)]",
              "group-hover:border-[#8CBEFF] group-hover:shadow-[0_0_28px_rgba(90,169,255,0.5)] group-hover:scale-105"
            )}
          >
            <Icon className="w-5 h-5 text-[#8CBEFF] group-hover:text-white transition-colors" />
          </div>

          <span className="font-mono text-[11px] tracking-[0.2em] text-[#9AA3B2]/60 group-hover:text-[#8CBEFF] transition-colors">
            {service.index}
          </span>
        </div>

        {/* Title & Concise Copy matching poster.png */}
        <h3 className="font-display font-bold text-lg text-white leading-snug mb-2.5">
          {service.name}
        </h3>
        <p className="text-base text-[#B0BCD0] leading-relaxed">
          {service.desc}
        </p>
      </div>

      {/* Tech Stack Pills */}
      <div className="relative z-10 flex flex-wrap gap-2 pt-5">
        {service.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-[0.15em] font-medium bg-[#0B1528]/90 text-[#8CBEFF] border border-[#2F7BFF]/25"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
