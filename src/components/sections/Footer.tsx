import React from "react";
import Image from "next/image";
import { CONTACTS, OFFICIAL_EMAIL, getDirectWhatsAppUrl } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/12 bg-[#02050B]/90 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-5 min-w-0">
          <a
            href="#top"
            className="inline-flex items-center gap-3 min-h-11 font-display font-extrabold text-xl text-white group"
          >
            <Image
              src="/brand/logo-mark.webp"
              alt="BusinessRepo Logo"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full shadow-[0_0_18px_rgba(47,123,255,0.4)] group-hover:scale-105 transition-transform max-w-full shrink-0"
            />
            <span>
              Business<span className="text-chrome">Repo</span>
            </span>
          </a>
          <p className="text-base text-[#B0BCD0] mt-2.5 max-w-sm leading-relaxed">
            Custom software, POS/ERP suites, websites &amp; digital growth for
            every business — alongside end-to-end IT &amp; engineering project
            development.
          </p>
        </div>

        {/* Quick Sections */}
        <div className="md:col-span-3 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CBEFF] mb-2">
            Explore
          </div>
          <nav
            aria-label="Footer Navigation"
            className="flex flex-col text-base text-[#B0BCD0]"
          >
            <a href="#solutions" className="inline-flex items-center min-h-11 py-1.5 hover:text-white transition-colors">
              Business Solutions (12)
            </a>
            <a href="#industries" className="inline-flex items-center min-h-11 py-1.5 hover:text-white transition-colors">
              Industries We Serve (19+)
            </a>
            <a href="#services" className="inline-flex items-center min-h-11 py-1.5 hover:text-white transition-colors">
              Engineering &amp; Academic R&amp;D (7)
            </a>
            <a href="#pricing" className="inline-flex items-center min-h-11 py-1.5 hover:text-white transition-colors">
              Academic Pricing &amp; IEEE Add-On
            </a>
            <a href="#process" className="inline-flex items-center min-h-11 py-1.5 hover:text-white transition-colors">
              Engineering Pipeline
            </a>
          </nav>
        </div>

        {/* Direct Lines — Phone (tel:), WhatsApp (wa.me), and Email (mailto:) all individually clickable */}
        <div className="md:col-span-4 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8CBEFF] mb-2">
            Direct Contact
          </div>
          <div className="flex flex-col gap-1 text-base text-[#DCE5F2]">
            {CONTACTS.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center gap-x-2">
                <a
                  href={c.phoneHref}
                  className="inline-flex items-center min-h-11 py-1.5 hover:text-[#8CBEFF] transition-colors break-words"
                >
                  {c.name}: {c.phoneDisplay}
                </a>
                <a
                  href={getDirectWhatsAppUrl(c)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-11 px-2.5 py-1 text-xs font-mono uppercase tracking-wider text-[#1ED760] hover:text-white transition-colors"
                >
                  WhatsApp ↗
                </a>
              </div>
            ))}
            <div className="flex flex-col items-start pt-1 border-t border-white/[0.07] mt-1">
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="inline-flex items-center min-h-11 py-1.5 text-sm text-[#B0BCD0] hover:text-white transition-colors break-all [overflow-wrap:anywhere]"
              >
                {OFFICIAL_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.07] py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9AA3B2]/80">
          <span>© 2026 BusinessRepo. All rights reserved.</span>
          <span>Turning Ideas into Reality · Your Business, Powered Up.</span>
        </div>
      </div>
    </footer>
  );
}
