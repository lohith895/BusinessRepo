"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileCheck2,
  GraduationCap,
  BookOpenCheck,
  ArrowUpRight,
  Cpu,
} from "lucide-react";
import {
  ACADEMIC_PACKAGES,
  ACADEMIC_CAUTION_NOTES,
} from "@/data/businessrepo";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const CARD_ICONS = [GraduationCap, FileCheck2, BookOpenCheck] as const;

export function AcademicPricing() {
  const divisionMode = useAppStore((s) => s.divisionMode);
  const openContactModal = useAppStore((s) => s.openContactModal);

  if (divisionMode === "business") return null;

  return (
    <section
      id="pricing"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-28"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5AA9FF] font-semibold block mb-2.5">
            ACADEMIC PACKAGES &amp; PUBLICATION ADD-ONS
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Academic Project Pricing
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#5AA9FF] to-[#2F7BFF] mt-3.5 shadow-[0_0_14px_rgba(90,169,255,0.65)]" />
        </div>

        <p className="text-base text-[#DCE5F2] max-w-md leading-relaxed">
          Transparent student packages for end-to-end builds, documentation-only
          needs, and strict conference-grade IEEE research papers.
        </p>
      </div>

      {/* Prominent IoT & ECE Hardware Device Pricing Banner */}
      <div className="mb-7 rounded-2xl bg-[#0A162D]/90 border border-[#5AA9FF]/40 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#1B57DF]/25 border border-[#5AA9FF]/45 flex items-center justify-center shrink-0">
          <Cpu className="w-5 h-5 text-[#8CBEFF]" />
        </div>
        <p className="text-sm sm:text-base text-[#E6F0FF] leading-relaxed">
          <strong className="text-white font-semibold">
            IoT &amp; ECE Hardware Projects:
          </strong>{" "}
          Pricing varies and{" "}
          <strong className="text-amber-200 font-semibold">
            changes completely
          </strong>{" "}
          depending on the sensors, controllers, boards, and hardware devices we
          purchase for your build.
        </p>
      </div>

      {/* 3-Column Package & Add-On Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {ACADEMIC_PACKAGES.map((pkg, idx) => {
          const Icon = CARD_ICONS[idx] ?? GraduationCap;
          const isAddon = Boolean(pkg.isAddon);
          const isPrimary = idx === 0;

          return (
            <article
              key={pkg.id}
              className={cn(
                "min-w-0 hud-frame glass-surface rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300",
                isAddon
                  ? "border-amber-400/40 shadow-[0_24px_60px_-14px_rgba(245,158,11,0.18)]"
                  : isPrimary
                  ? "border-[#5AA9FF]/55 shadow-[0_24px_60px_-12px_rgba(47,123,255,0.3)]"
                  : "hover:border-[#5AA9FF]/45"
              )}
            >
              <div className="min-w-0">
                {/* Top Eyebrow & Icon */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    className={cn(
                      "inline-flex items-center px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] font-semibold border break-words",
                      isAddon
                        ? "bg-amber-500/15 text-amber-200 border-amber-400/40"
                        : "bg-[#1B57DF]/25 text-[#9CC8FF] border-[#5AA9FF]/35"
                    )}
                  >
                    {pkg.badge}
                  </span>

                  <div
                    className={cn(
                      "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border",
                      isAddon
                        ? "bg-amber-500/10 border-amber-400/40 text-amber-300"
                        : "bg-[#0B1730] border-[#3B82F6]/45 text-[#8CBEFF]"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Package Title */}
                <h3 className="font-display font-bold text-xl text-white leading-snug mb-3">
                  {pkg.title}
                </h3>

                {/* Price Block */}
                <div className="rounded-2xl bg-[#050B18]/85 border border-white/10 p-4 mb-4">
                  <div
                    className={cn(
                      "font-display font-extrabold text-2xl sm:text-[1.7rem] tracking-tight",
                      isAddon ? "text-amber-200" : "text-white"
                    )}
                  >
                    {pkg.priceRange}
                  </div>
                  <p className="text-xs text-[#B4BECE] mt-1 leading-relaxed">
                    {pkg.priceSubtext}
                  </p>

                  {/* Timeline & Plagiarism Pills */}
                  <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-white/[0.07]">
                    {pkg.deliveryTime && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] text-[11px] font-medium text-[#E6F0FF]">
                        <Clock className="w-3.5 h-3.5 text-[#5AA9FF] shrink-0" />
                        <span>{pkg.deliveryTime}</span>
                      </span>
                    )}
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold",
                        isAddon
                          ? "bg-amber-500/15 text-amber-200 border border-amber-400/30"
                          : "bg-[#1B57DF]/25 text-[#DCE8FF] border border-[#5AA9FF]/30"
                      )}
                    >
                      <span>{pkg.plagiarismBadge}</span>
                    </span>
                  </div>
                </div>

                <p className="text-base text-[#B0BCD0] leading-relaxed mb-5">
                  {pkg.summary}
                </p>

                {/* Inclusions Checklist */}
                <ul className="flex flex-col gap-2.5 text-sm text-[#E2EAF6]">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={cn(
                          "w-4 h-4 shrink-0 mt-0.5",
                          isAddon ? "text-amber-300" : "text-[#5AA9FF]"
                        )}
                      />
                      <span className="leading-snug break-words">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Note + Action CTA */}
              <div className="pt-5 border-t border-white/10 flex flex-col gap-4">
                <p
                  className={cn(
                    "text-xs leading-relaxed",
                    isAddon ? "text-amber-200/90 font-medium" : "text-[#9AA3B2]"
                  )}
                >
                  {pkg.footnote}
                </p>

                <button
                  type="button"
                  onClick={() => openContactModal(pkg.inquiryContext)}
                  className={cn(
                    "w-full inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-5 py-3 text-sm font-semibold transition-all cursor-pointer",
                    isAddon
                      ? "bg-amber-400 text-[#0B0A04] hover:bg-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.28)]"
                      : isPrimary
                      ? "bg-gradient-to-r from-[#1F63E8] to-[#164BC8] text-white border border-[#8CBEFF]/45 shadow-[0_0_24px_rgba(47,123,255,0.45)] hover:shadow-[0_0_32px_rgba(90,169,255,0.7)]"
                      : "bg-white/[0.07] text-white border border-white/18 hover:border-[#5AA9FF] hover:bg-[#1B57DF]/25"
                  )}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mandatory Caution & Publication Fee Disclosure Box */}
      <div
        role="note"
        aria-labelledby="academic-caution-heading"
        className="mt-8 rounded-3xl bg-gradient-to-br from-amber-500/[0.09] via-[#0B1222]/92 to-[#060B17]/95 border border-amber-400/40 p-6 sm:p-8 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pb-5 mb-5 border-b border-amber-400/20">
          <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/45 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300 font-semibold block">
              IMPORTANT CAUTION · CONFERENCE &amp; PLAGIARISM TERMS
            </span>
            <h3
              id="academic-caution-heading"
              className="font-display font-bold text-lg sm:text-xl text-white mt-0.5"
            >
              Please Read Before Booking IEEE Conference Publication
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACADEMIC_CAUTION_NOTES.map((note) => (
            <div
              key={note.title}
              className="min-w-0 rounded-2xl bg-[#050A15]/80 border border-white/10 p-4 sm:p-5"
            >
              <h4 className="font-display font-bold text-sm sm:text-base text-amber-200 mb-1.5">
                {note.title}
              </h4>
              <p className="text-sm text-[#D0DAE8] leading-relaxed break-words">
                {note.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
