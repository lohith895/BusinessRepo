import React from "react";
import {
  Mail,
  Phone,
  MessageSquare,
  Globe2,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { BRAND } from "@/data/businessrepo";
import { CONTACTS, getDirectWhatsAppUrl } from "@/lib/contact";
import { WhatsAppQR } from "@/components/ui/WhatsAppQR";
import { ContactBoltWatcher } from "./ContactBoltWatcher";
import { InquiryBuilder } from "./InquiryBuilder";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-24 sm:py-32"
    >
      <ContactBoltWatcher />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-6 flex-1">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5AA9FF] font-semibold block mb-2">
              DIRECT CHANNELS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight shrink-0">
              Get in Touch
            </h2>
          </div>
          <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-white/15 to-transparent mt-6" />
        </div>

        <p className="text-base sm:text-lg font-medium text-[#DCE5F2]">
          Let&apos;s build &amp; grow your{" "}
          <span className="text-[#4C8EFF] font-semibold">future</span> together
        </p>
      </div>

      {/* Complete Founder Cards (WhatsApp + Direct Call + Individual Email + Scannable QR) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CONTACTS.map((person) => {
          const directWaUrl = getDirectWhatsAppUrl(person);
          return (
          <div
            key={person.id}
            className="min-w-0 glass-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#5AA9FF]/50 transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-col items-start min-w-0">
                {/* Glowing Emerald WhatsApp Pill (≥44px tap target) */}
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-full bg-[#1ED760] text-[#041208] text-xs font-bold tracking-wide shadow-[0_0_20px_rgba(30,215,96,0.35)] hover:scale-[1.03] transition-transform mb-4"
                >
                  <span className="w-2 h-2 rounded-full bg-[#041208] shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>

                <h3 className="font-display font-bold text-xl text-white">
                  {person.name}
                </h3>
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#8CBEFF] mt-0.5 mb-1">
                  {person.role}
                </span>
                <p className="text-sm text-[#B0BCD0] mb-3 break-words">
                  {person.specialization}
                </p>

                <a
                  href={person.phoneHref}
                  className="inline-flex items-center min-h-11 font-display font-extrabold text-xl min-[380px]:text-2xl sm:text-3xl text-white tracking-tight hover:text-[#8CBEFF] transition-colors"
                >
                  {person.phoneDisplay}
                </a>
                <span className="text-xs text-[#9AA3B2] mt-1">
                  Tap number to call or scan QR to chat on WhatsApp
                </span>
              </div>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat on WhatsApp with ${person.name}`}
                className="self-start sm:self-center hover:scale-[1.03] transition-transform shrink-0"
              >
                <WhatsAppQR
                  personId={person.id}
                  url={directWaUrl}
                  label={`Scan QR code to chat on WhatsApp with ${person.name}`}
                />
              </a>
            </div>

            {/* Direct Action Buttons Row (WhatsApp + Call + Email, ≥44px tap targets) */}
            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#1B57DF]/30 text-white border border-[#5AA9FF]/45 hover:bg-[#1B57DF] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#8CBEFF] shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={person.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl text-xs font-medium bg-white/[0.04] text-[#DCE8FF] border border-white/12 hover:border-[#8CBEFF] hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#5AA9FF] shrink-0" />
                <span>Call Now</span>
              </a>

              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center justify-center gap-1.5 min-h-11 max-w-full px-4 py-2.5 rounded-xl text-xs font-medium bg-white/[0.04] text-[#DCE8FF] border border-white/12 hover:border-[#8CBEFF] hover:text-white transition-colors break-all [overflow-wrap:anywhere]"
              >
                <Mail className="w-3.5 h-3.5 text-[#5AA9FF] shrink-0" />
                <span>{person.email}</span>
              </a>

              {person.portfolioUrl && (
                <a
                  href={person.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-white/10 to-[#2F7BFF]/15 text-white border border-[#8CBEFF]/40 hover:border-white hover:shadow-[0_0_16px_rgba(90,169,255,0.4)] transition-all"
                >
                  <span>Portfolio</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8CBEFF] shrink-0" />
                </a>
              )}
            </div>
          </div>
          );
        })}
      </div>

      {/* Studio Operational Details Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="glass-surface rounded-2xl p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#0B1730] border border-[#3B82F6]/40 flex items-center justify-center shrink-0">
            <Globe2 className="w-4 h-4 text-[#8CBEFF]" />
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5AA9FF] mb-1">
              Delivery &amp; Deployment
            </div>
            <div className="text-sm font-semibold text-white">
              {BRAND.coverage}
            </div>
            <div className="text-xs text-[#9AA3B2] mt-0.5">
              Cloud SaaS, On-Premise POS/ERP &amp; Hardware Kits
            </div>
          </div>
        </div>

        <div className="glass-surface rounded-2xl p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#0B1730] border border-[#3B82F6]/40 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#8CBEFF]" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5AA9FF] mb-1">
              Official Mailboxes
            </div>
            <div className="flex flex-col items-start text-xs font-semibold text-white">
              {CONTACTS.map((person) => (
                <a
                  key={person.id}
                  href={`mailto:${person.email}`}
                  className="inline-flex items-center min-h-11 py-1.5 hover:text-[#8CBEFF] transition-colors break-all [overflow-wrap:anywhere]"
                >
                  {person.name}: {person.email}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Project & Business Brief Builder */}
      <InquiryBuilder />
    </section>
  );
}
