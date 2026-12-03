"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

interface NavigatorWithDeviceHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    if (!window.WebGLRenderingContext || !gl) return false;
    const loseExt = gl.getExtension("WEBGL_lose_context");
    loseExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function isLowPowerDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as NavigatorWithDeviceHints;
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) {
    return true;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return true;
  }
  return false;
}

function ScenePlaceholder({ isStaticFallback = false }: { isStaticFallback?: boolean }) {
  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden flex items-start lg:items-center justify-center lg:justify-end pt-28 sm:pt-32 lg:pt-0 lg:pr-[8%] select-none"
      role={isStaticFallback ? "img" : undefined}
      aria-label={
        isStaticFallback
          ? "BusinessRepo 3D geodesic emblem static preview"
          : undefined
      }
      aria-hidden={isStaticFallback ? undefined : true}
    >
      <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 max-w-[75vw] flex items-center justify-center opacity-75">
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(90, 169, 255, 0.36) 0%, rgba(47, 123, 255, 0.12) 52%, transparent 75%)",
          }}
        />
        <Image
          src="/brand/logo-mark.webp"
          alt="BusinessRepo geodesic core emblem"
          width={320}
          height={320}
          sizes="(max-width: 640px) 208px, (max-width: 1024px) 256px, 320px"
          className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-56 lg:h-56 rounded-full object-contain drop-shadow-[0_0_36px_rgba(90,169,255,0.45)] max-w-full"
        />
      </div>
    </div>
  );
}

const DynamicCoreCanvas = dynamic(
  () => import("./CoreCanvas").then((m) => m.CoreCanvas),
  {
    ssr: false,
    loading: () => <ScenePlaceholder />,
  }
);

export const BusinessRepoExperience: React.FC = () => {
  const [mode, setMode] = useState<"placeholder" | "webgl" | "fallback">("placeholder");

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluateCapability = () => {
      if (mql.matches || isLowPowerDevice() || !hasWebGLSupport()) {
        setMode("fallback");
        return false;
      }
      return true;
    };

    if (!evaluateCapability()) {
      return;
    }

    // Defer WebGL initialization until browser idle so LCP and text paint are never blocked
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const activateWebGL = () => {
      if (!mql.matches) {
        setMode("webgl");
      }
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(activateWebGL, { timeout: 700 });
    } else {
      timeoutId = setTimeout(activateWebGL, 220);
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      setMode(e.matches ? "fallback" : hasWebGLSupport() && !isLowPowerDevice() ? "webgl" : "fallback");
    };

    mql.addEventListener("change", onMotionChange);

    return () => {
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
      mql.removeEventListener("change", onMotionChange);
    };
  }, []);

  if (mode === "fallback") {
    return <ScenePlaceholder isStaticFallback />;
  }

  if (mode === "placeholder") {
    return <ScenePlaceholder />;
  }

  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden touch-pan-y"
      role="img"
      aria-label="BusinessRepo interactive 3D geodesic logo and orbiting service medallions"
    >
      <DynamicCoreCanvas onContextLost={() => setMode("fallback")} />
    </div>
  );
};
