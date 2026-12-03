"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function ChromeCard() {
  const openContactModal = useAppStore((s) => s.openContactModal);

  return (
    <button
      type="button"
      onClick={() => openContactModal("Custom Engineering / Software Project")}
      className="group relative rounded-3xl p-6 flex flex-col justify-between min-h-[268px] text-left chrome-surface overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer"
    >
      {/* Diagonal brushed metallic sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity"
      />

      {/* Circular Obsidian Arrow Badge matching poster.png */}
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-full bg-[#050811] text-[#5AA9FF] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.35)] group-hover:scale-105 group-hover:text-white transition-all">
          <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Bottom Display Prompt */}
      <div className="relative z-10 pt-6">
        <h3 className="font-display font-extrabold text-xl sm:text-[1.35rem] leading-[1.18] text-[#050811] tracking-tight mb-2.5">
          Have an
          <br />
          idea?
          <br />
          Let&apos;s build it.
        </h3>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174EE6] group-hover:text-[#0C35A8] transition-colors">
          <span>Contact us today</span>
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </button>
  );
}
