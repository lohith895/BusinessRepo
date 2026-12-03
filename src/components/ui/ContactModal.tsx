"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  MessageSquare,
  Phone,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
} from "lucide-react";
import {
  CONTACTS,
  buildMailtoUrl,
  getDirectWhatsAppUrl,
  type ContactPerson,
} from "@/lib/contact";
import { useAppStore } from "@/lib/store";

export function ContactModal() {
  const isOpen = useAppStore((s) => s.contactModalOpen);
  const context = useAppStore((s) => s.contactModalContext);
  const closeContactModal = useAppStore((s) => s.closeContactModal);

  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [fallbackWaUrl, setFallbackWaUrl] = useState<string | null>(null);
  const [fallbackEmail, setFallbackEmail] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const resetTimer = requestAnimationFrame(() => {
      setBusyId(null);
      setStatusMessage(null);
      setFallbackWaUrl(null);
      setFallbackEmail(null);
      setCopiedEmail(null);
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeContactModal();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(resetTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, closeContactModal]);

  if (!isOpen) return null;

  const handleWhatsAppHandoff = (person: ContactPerson) => {
    if (busyId) return;
    const waHref = getDirectWhatsAppUrl(person, context);
    setBusyId(`wa-${person.id}`);
    setFallbackEmail(null);
    setStatusMessage(`Opening WhatsApp chat with ${person.name}…`);

    const popup = window.open(waHref, "_blank", "noopener,noreferrer");
    if (!popup) {
      setFallbackWaUrl(waHref);
    } else {
      setFallbackWaUrl(null);
    }

    window.setTimeout(() => {
      setBusyId(null);
    }, 2200);
  };

  const handleEmailHandoff = (person: ContactPerson) => {
    if (busyId) return;
    const subject = context
      ? `BusinessRepo Inquiry — ${context}`
      : "BusinessRepo Project Inquiry";
    const body = context
      ? `Hi ${person.name} (BusinessRepo),\n\nI would like to discuss: ${context}.\n\nThanks,`
      : `Hi ${person.name} (BusinessRepo),\n\nI would like to discuss a software or engineering requirement.\n\nThanks,`;
    const mailtoHref = buildMailtoUrl(person.email, subject, body);

    setBusyId(`mail-${person.id}`);
    setFallbackWaUrl(null);
    setFallbackEmail(person.email);
    setStatusMessage("Your email draft is ready.");
    window.location.assign(mailtoHref);

    window.setTimeout(() => {
      setBusyId(null);
    }, 2200);
  };

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      setFallbackEmail(email);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      {/* Frosted Obsidian Backdrop */}
      <div
        onClick={closeContactModal}
        aria-hidden="true"
        className="absolute inset-0 bg-[#02050C]/80 backdrop-blur-md transition-opacity"
      />

      {/* Sculpted Dark-Glass Popup Card — fits 100dvh and scrolls internally */}
      <div
        ref={dialogRef}
        data-lenis-prevent
        className="relative z-10 w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain hud-frame glass-surface rounded-3xl p-5 sm:p-7 shadow-[0_32px_80px_rgba(0,0,0,0.85)] border border-[#5AA9FF]/35"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 sm:pb-5 mb-4 sm:mb-5 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <Image
              src="/brand/logo-mark.webp"
              alt="BusinessRepo"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full shadow-[0_0_18px_rgba(47,123,255,0.45)] shrink-0 max-w-full"
            />
            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5AA9FF] block">
                INSTANT WHATSAPP CONNECT
              </span>
              <h2
                id="contact-modal-title"
                className="font-display font-bold text-base sm:text-xl text-white leading-snug"
              >
                Select Who to Chat With
              </h2>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeContactModal}
            aria-label="Close contact selector"
            className="inline-flex items-center justify-center min-h-11 min-w-11 shrink-0 rounded-full text-[#DCE5F2] hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5AA9FF] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Topic Pill */}
        {context && (
          <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#2F7BFF]/12 border border-[#5AA9FF]/30 flex items-center justify-between gap-2">
            <span className="text-xs text-[#DCE8FF] break-words [overflow-wrap:anywhere]">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8CBEFF] mr-2">
                TOPIC:
              </span>
              {context}
            </span>
          </div>
        )}

        {/* Live Confirmation / Fallback Banner */}
        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 rounded-2xl bg-[#0B1B38]/90 border border-[#5AA9FF]/45 p-3.5 text-xs text-[#E6F0FF] flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 font-semibold text-white">
              <CheckCircle2 className="w-4 h-4 text-[#1ED760] shrink-0" />
              <span>{statusMessage}</span>
            </div>

            {fallbackWaUrl && (
              <a
                href={fallbackWaUrl}
                className="inline-flex items-center gap-1.5 min-h-11 px-3.5 py-2 rounded-xl bg-[#1ED760] text-[#041208] font-bold w-fit"
              >
                <span>Popup blocked? Open WhatsApp in this tab</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}

            {fallbackEmail && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[#B4BECE]">
                <span className="break-all [overflow-wrap:anywhere]">
                  No mail app? Send to{" "}
                  <strong className="text-white">{fallbackEmail}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(fallbackEmail)}
                  className="inline-flex items-center gap-1.5 min-h-11 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold cursor-pointer"
                >
                  {copiedEmail === fallbackEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1ED760]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8CBEFF]" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Selectable Contact Cards */}
        <div className="flex flex-col gap-3.5">
          {CONTACTS.map((person) => {
            const isWaBusy = busyId === `wa-${person.id}`;
            const isMailBusy = busyId === `mail-${person.id}`;

            return (
              <div
                key={person.id}
                className="group rounded-2xl bg-[#071022]/90 border border-white/12 hover:border-[#5AA9FF]/65 hover:bg-[#0B1730] transition-all p-4 sm:p-5"
              >
                {/* Primary Clickable WhatsApp Trigger */}
                <button
                  type="button"
                  disabled={Boolean(busyId)}
                  onClick={() => handleWhatsAppHandoff(person)}
                  className="w-full text-left flex flex-col min-[380px]:flex-row min-[380px]:items-center justify-between gap-3 sm:gap-4 min-h-11 disabled:opacity-60 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-[#1ED760] shadow-[0_0_8px_#1ED760] shrink-0" />
                      <span className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#9CC8FF] transition-colors">
                        {person.name}
                      </span>
                    </div>
                    <div className="text-xs text-[#8CBEFF] font-medium mb-1">
                      {person.role}
                    </div>
                    <div className="text-xs text-[#B4BECE] break-words">
                      {person.specialization}
                    </div>
                  </div>

                  <span className="self-start min-[380px]:self-center shrink-0 inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-full bg-[#1ED760] text-[#041208] text-xs font-bold shadow-[0_0_20px_rgba(30,215,96,0.35)] group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>{isWaBusy ? "Opening…" : "Chat"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </button>

                {/* Secondary Direct Call, Email & Copy Quick Links (≥44px tap targets) */}
                <div className="mt-3 pt-2 border-t border-white/[0.07] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#B4BECE]">
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 min-h-11 py-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#5AA9FF] shrink-0" />
                    <span>Call {person.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    disabled={Boolean(busyId)}
                    onClick={() => handleEmailHandoff(person)}
                    className="inline-flex items-center gap-1.5 min-h-11 py-2 hover:text-white transition-colors break-all [overflow-wrap:anywhere] disabled:opacity-60 cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#5AA9FF] shrink-0" />
                    <span>
                      {isMailBusy ? "Drafting email…" : person.email}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyEmail(person.email)}
                    className="inline-flex items-center gap-1 min-h-11 px-2 py-2 text-[#8CBEFF] hover:text-white transition-colors cursor-pointer"
                    aria-label={`Copy email address for ${person.name}`}
                  >
                    {copiedEmail === person.email ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1ED760] shrink-0" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  {person.portfolioUrl && (
                    <a
                      href={person.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-11 py-2 text-[#8CBEFF] font-semibold hover:text-white transition-colors"
                    >
                      <span>Portfolio</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#9AA3B2] mt-4">
          Tap either contact to open a direct WhatsApp chat immediately
        </p>
      </div>
    </div>
  );
}
