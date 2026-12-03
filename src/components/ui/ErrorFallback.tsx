"use client";

import { useEffect } from "react";
import Link from "next/link";

type ErrorFallbackProps = {
  error: unknown;
  retry: () => void;
};

export function ErrorFallback({ error, retry }: ErrorFallbackProps) {
  useEffect(() => {
    console.error("BusinessRepo page error:", error);
  }, [error]);

  return (
    <section
      role="alert"
      aria-labelledby="error-title"
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(47,123,255,0.2),transparent_58%)]"
      />
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8CBEFF]">
          BusinessRepo · System notice
        </p>
        <p
          aria-hidden="true"
          className="mt-5 font-display text-6xl font-black leading-none tracking-tight text-chrome sm:text-8xl"
        >
          Oops.
        </p>
        <h1
          id="error-title"
          className="mt-6 font-display text-2xl font-bold leading-tight text-white sm:text-3xl"
        >
          Something interrupted this page.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#B0BCD0] sm:text-lg">
          This may be temporary. Try loading the page again, or head back to
          the BusinessRepo homepage.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={retry}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#8CBEFF]/45 bg-gradient-to-r from-[#1F63E8] to-[#164BC8] px-6 font-semibold text-white shadow-[0_0_22px_rgba(47,123,255,0.35)] transition hover:shadow-[0_0_30px_rgba(90,169,255,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CBEFF]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 font-semibold text-[#DCE5F2] transition hover:border-[#8CBEFF]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CBEFF]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
