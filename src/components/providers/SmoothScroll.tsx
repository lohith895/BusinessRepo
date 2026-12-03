"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { useAppStore } from "@/lib/store";

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const setScrollProgress = useAppStore((state) => state.setScrollProgress);

  // Ensure any #solutions / #industries / #services anchor link (e.g. Footer or URL hash)
  // un-filters divisionMode if the target section is currently hidden
  useEffect(() => {
    const revealHashSection = (hash: string, e?: MouseEvent) => {
      const id = hash.replace(/^#/, "");
      if (!id) return;
      const mode = useAppStore.getState().divisionMode;
      const hiddenByAcademic =
        mode === "academic" && (id === "solutions" || id === "industries");
      const hiddenByBusiness =
        mode === "business" && (id === "services" || id === "pricing");

      if (hiddenByAcademic || hiddenByBusiness) {
        e?.preventDefault();
        useAppStore.getState().setDivisionMode("all");
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", `#${id}`);
        });
      }
    };

    if (window.location.hash) {
      revealHashSection(window.location.hash);
    }

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (href && href.length > 1) {
        revealHashSection(href, e);
      }
    };

    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
    });

    lenis.on("scroll", (e) => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, e.scroll / docHeight)));
      }
    });

    // Native rAF loop (replaces gsap.ticker — removes gsap + ScrollTrigger from the bundle)
    let rafId = requestAnimationFrame(function loop(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [setScrollProgress]);

  return <>{children}</>;
}
