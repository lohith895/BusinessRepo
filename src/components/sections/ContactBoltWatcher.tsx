"use client";

import React, { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";

export function ContactBoltWatcher() {
  const ref = useRef<HTMLDivElement>(null);
  const triggerBoltPulse = useAppStore((s) => s.triggerBoltPulse);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let fired = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !fired) {
          fired = true;
          triggerBoltPulse();
        } else if (!entries[0]?.isIntersecting) {
          fired = false;
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [triggerBoltPulse]);

  return <div ref={ref} aria-hidden="true" className="h-px w-full" />;
}
