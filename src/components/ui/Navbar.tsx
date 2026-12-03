"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageSquare, Menu, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "solutions", label: "Business Solutions", shortLabel: "Solutions", range: [0.1, 0.3] as const },
  { id: "industries", label: "Industries", shortLabel: "Industries", range: [0.3, 0.48] as const },
  { id: "services", label: "Engineering R&D", shortLabel: "R&D", range: [0.48, 0.64] as const },
  { id: "pricing", label: "Academic Pricing", shortLabel: "Pricing", range: [0.64, 0.78] as const },
  { id: "process", label: "Process", shortLabel: "Process", range: [0.78, 0.89] as const },
  { id: "contact", label: "Contact", shortLabel: "Contact", range: [0.89, 1.01] as const },
];

const MOBILE_MENU_ID = "mobile-navigation-menu";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const divisionMode = useAppStore((s) => s.divisionMode);
  const setDivisionMode = useAppStore((s) => s.setDivisionMode);
  const openContactModal = useAppStore((s) => s.openContactModal);

  const ensureSectionVisible = useCallback(
    (sectionId: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
      const needsBusiness = sectionId === "solutions" || sectionId === "industries";
      const needsAcademic = sectionId === "services" || sectionId === "pricing";
      if (
        (needsBusiness && divisionMode === "academic") ||
        (needsAcademic && divisionMode === "business")
      ) {
        e?.preventDefault();
        setDivisionMode("all");
        requestAnimationFrame(() => {
          const target = document.getElementById(sectionId);
          target?.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", `#${sectionId}`);
        });
      }
    },
    [divisionMode, setDivisionMode]
  );

  const closeMenu = useCallback((restoreFocus = false) => {
    setMobileOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMobileOpen(false);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  // Body scroll lock, Escape handler, hash/resize close, and focus trap while open
  useEffect(() => {
    if (!mobileOpen) {
      if (prevOpenRef.current) {
        prevOpenRef.current = false;
      }
      return;
    }

    prevOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus to first interactive item inside menu
    const focusTimer = requestAnimationFrame(() => {
      const firstFocusable = menuRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === "Tab" && menuRef.current) {
        const focusables = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (triggerRef.current) {
          focusables.unshift(triggerRef.current);
        }
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onHashChange = () => closeMenu(false);
    const onResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen, closeMenu]);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      {/* Backdrop tap catcher when mobile menu is open */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => closeMenu(true)}
          className="fixed inset-0 bg-[#02050C]/70 backdrop-blur-sm pointer-events-auto md:hidden"
        />
      )}

      <div className="relative z-10 max-w-6xl mx-auto pointer-events-auto">
        <div
          className={cn(
            "flex items-center justify-between gap-2 lg:gap-4 rounded-full px-3.5 sm:px-5 py-1.5 transition-all duration-300",
            "bg-[#060B18]/85 backdrop-blur-2xl border border-white/14",
            "shadow-[0_18px_50px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.18)]"
          )}
        >
          {/* Brand Emblem + Title-Case Wordmark (≥44px tap target) */}
          <a
            href={pathname === "/" ? "#top" : "/"}
            className="inline-flex items-center gap-2.5 sm:gap-3 min-h-11 py-0.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5AA9FF] rounded-full shrink-0"
            aria-label="BusinessRepo Home"
          >
            <span className="relative w-10 h-10 rounded-full overflow-hidden shadow-[0_0_20px_rgba(47,123,255,0.45)] group-hover:shadow-[0_0_28px_rgba(90,169,255,0.8)] group-hover:scale-105 transition-all shrink-0">
              <Image
                src="/brand/logo-mark.webp"
                alt="BusinessRepo Logo"
                width={40}
                height={40}
                priority
                className="w-full h-full object-cover max-w-full"
              />
            </span>

            <span className="font-display font-extrabold text-sm sm:text-base lg:text-lg tracking-tight text-white">
              Business<span className="text-chrome">Repo</span>
            </span>
          </a>

          {/* Center Floating Section Pills (visible from md ≥768px) */}
          <nav
            className="hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full bg-white/[0.03] border border-white/[0.08] p-1"
            aria-label="Primary Navigation"
          >
            {SECTIONS.map((item) => {
              const isActive =
                scrollProgress >= item.range[0] && scrollProgress < item.range[1];
              return (
                <a
                  key={item.id}
                  href={pathname === "/" ? `#${item.id}` : `/#${item.id}`}
                  onClick={(e) => ensureSectionVisible(item.id, e)}
                  className={cn(
                    "inline-flex items-center justify-center min-h-11 px-2 lg:px-3 rounded-full text-[11px] lg:text-xs font-medium tracking-wide transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "bg-[#1B57DF]/40 text-white border border-[#5AA9FF]/55 shadow-[0_0_14px_rgba(47,123,255,0.3)]"
                      : "text-[#B4BECE] hover:text-white border border-transparent"
                  )}
                >
                  <span className="xl:hidden">{item.shortLabel}</span>
                  <span className="hidden xl:inline">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right WhatsApp Capsule CTA (visible from md ≥768px, ≥44px tap target) */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openContactModal()}
              className="inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-3.5 lg:px-4 text-xs font-semibold text-white bg-gradient-to-r from-[#1F63E8] to-[#164BC8] border border-[#8CBEFF]/45 shadow-[0_0_22px_rgba(47,123,255,0.48)] hover:shadow-[0_0_30px_rgba(90,169,255,0.75)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>
                Start<span className="hidden lg:inline"> a Project</span>
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Trigger (<768px below md, 44×44px tap target) */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => {
              if (mobileOpen) closeMenu(true);
              else setMobileOpen(true);
            }}
            className="md:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-full text-[#DCE5F2] hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5AA9FF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Glass Dropdown (<768px below md, scrollable within viewport) */}
        {mobileOpen && (
          <div
            id={MOBILE_MENU_ID}
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            data-lenis-prevent
            className="md:hidden mt-2 rounded-3xl glass-surface p-4 flex flex-col gap-1.5 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain"
          >
            {SECTIONS.map((item) => (
              <a
                key={item.id}
                href={pathname === "/" ? `#${item.id}` : `/#${item.id}`}
                onClick={(e) => {
                  closeMenu(false);
                  ensureSectionVisible(item.id, e);
                }}
                className="inline-flex items-center min-h-11 px-4 py-2.5 rounded-2xl text-base font-medium text-[#F3F5F8] hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5AA9FF] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMenu(false);
                openContactModal();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-5 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#1F63E8] to-[#164BC8] border border-[#8CBEFF]/45 shadow-[0_0_20px_rgba(47,123,255,0.45)] cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Start a Project</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
