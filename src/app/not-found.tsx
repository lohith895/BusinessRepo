import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(47,123,255,0.2),transparent_58%)]"
      />
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Image
          src="/brand/logo-mark.webp"
          alt=""
          width={56}
          height={56}
          className="mb-5 h-14 w-14 rounded-full shadow-[0_0_24px_rgba(47,123,255,0.45)]"
        />
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8CBEFF]">
          BusinessRepo · Route not found
        </p>
        <p
          aria-hidden="true"
          className="mt-4 font-display text-[clamp(7rem,24vw,13rem)] font-black leading-[0.9] tracking-[-0.1em] text-chrome"
        >
          404
        </p>
        <h1
          id="not-found-title"
          className="mt-6 font-display text-2xl font-bold leading-tight text-white sm:text-3xl"
        >
          This page isn’t in the system.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#B0BCD0] sm:text-lg">
          The link may be outdated, or the address may have been entered
          incorrectly. Let’s get you back on track.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#8CBEFF]/45 bg-gradient-to-r from-[#1F63E8] to-[#164BC8] px-6 font-semibold text-white shadow-[0_0_22px_rgba(47,123,255,0.35)] transition hover:shadow-[0_0_30px_rgba(90,169,255,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CBEFF]"
          >
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 font-semibold text-[#DCE5F2] transition hover:border-[#8CBEFF]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CBEFF]"
          >
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
