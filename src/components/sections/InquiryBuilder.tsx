"use client";

import React, { useRef, useState } from "react";
import {
  Send,
  Mail,
  Building2,
  GraduationCap,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_SOLUTIONS,
  SERVICES,
  ACADEMIC_PACKAGES,
} from "@/data/businessrepo";
import {
  CONTACTS,
  MAX_MESSAGE_CHARS,
  buildMailtoUrl,
  buildWhatsAppUrl,
  composeInquiryMessage,
  validateInquiry,
  type InquiryValidationErrors,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

export function InquiryBuilder() {
  const [track, setTrack] = useState<"business" | "academic">("business");
  const [topic, setTopic] = useState("");
  const [academicPackage, setAcademicPackage] = useState("");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [notes, setNotes] = useState("");
  const [leadIdx, setLeadIdx] = useState(0);

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [activeChannel, setActiveChannel] = useState<"whatsapp" | "email" | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: "whatsapp" | "email";
    text: string;
  } | null>(null);
  const [popupBlockedWaUrl, setPopupBlockedWaUrl] = useState<string | null>(null);
  const [showEmailCopyFallback, setShowEmailCopyFallback] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const notesRef = useRef<HTMLTextAreaElement>(null);

  const options =
    track === "business"
      ? BUSINESS_SOLUTIONS.map((s) => s.name)
      : SERVICES.map((s) => s.name);

  const selectedLead = CONTACTS[leadIdx] ?? CONTACTS[0];
  const isEmptySelection = !topic && !name.trim() && !notes.trim();

  const payload = {
    track,
    topic,
    academicPackage,
    name,
    org,
    notes,
  };

  const composedMessage = composeInquiryMessage(selectedLead, payload);

  const focusFirstInvalid = (validationErrors: InquiryValidationErrors) => {
    if (validationErrors.name) {
      nameRef.current?.focus();
    } else if (validationErrors.topic) {
      topicRef.current?.focus();
    } else if (validationErrors.notes) {
      notesRef.current?.focus();
    }
  };

  const runValidation = (): boolean => {
    const nextErrors = validateInquiry(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusBanner(null);
      focusFirstInvalid(nextErrors);
      return false;
    }
    return true;
  };

  const startCooldown = (channel: "whatsapp" | "email") => {
    setActiveChannel(channel);
    window.setTimeout(() => {
      setActiveChannel(null);
    }, 2400);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeChannel) return;
    if (!runValidation()) return;

    const waUrl = buildWhatsAppUrl(selectedLead, composedMessage);
    startCooldown("whatsapp");
    setShowEmailCopyFallback(false);
    setStatusBanner({
      type: "whatsapp",
      text: `Opening WhatsApp chat with ${selectedLead.name}…`,
    });

    const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      setPopupBlockedWaUrl(waUrl);
    } else {
      setPopupBlockedWaUrl(null);
    }
  };

  const handleEmailClick = () => {
    if (activeChannel) return;
    if (!runValidation()) return;

    const subject = `BusinessRepo Inquiry — ${topic}`;
    const mailtoUrl = buildMailtoUrl(selectedLead.email, subject, composedMessage);

    startCooldown("email");
    setPopupBlockedWaUrl(null);
    setShowEmailCopyFallback(true);
    setStatusBanner({
      type: "email",
      text: "Your email draft is ready.",
    });

    window.location.assign(mailtoUrl);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(selectedLead.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setShowEmailCopyFallback(true);
    }
  };

  return (
    <form
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="hud-frame glass-surface rounded-3xl p-6 sm:p-8 mt-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5AA9FF] block mb-1">
            INSTANT BRIEF LAUNCHER
          </span>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            Send Your Requirement Directly
          </h3>
        </div>

        {/* Track Switcher (≥44px tap targets & AA contrast) */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#060C1A] border border-white/10 self-start max-w-full">
          <button
            type="button"
            onClick={() => {
              setTrack("business");
              setTopic("");
              setAcademicPackage("");
              setErrors((prev) => ({ ...prev, topic: undefined }));
            }}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              track === "business"
                ? "bg-[#1B57DF] text-white shadow-[0_0_16px_rgba(47,123,255,0.45)]"
                : "text-[#B4BECE] hover:text-white"
            )}
          >
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span>Business Software</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTrack("academic");
              setTopic("");
              setErrors((prev) => ({ ...prev, topic: undefined }));
            }}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              track === "academic"
                ? "bg-[#1B57DF] text-white shadow-[0_0_16px_rgba(47,123,255,0.45)]"
                : "text-[#B4BECE] hover:text-white"
            )}
          >
            <GraduationCap className="w-3.5 h-3.5 shrink-0" />
            <span>Academic / R&amp;D</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Required Field 1: Name */}
        <div className="min-w-0">
          <label
            htmlFor="inquiry-name"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CBEFF] mb-2"
          >
            Your Name <span className="text-[#5AA9FF]">*</span>
          </label>
          <input
            ref={nameRef}
            id="inquiry-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) {
                setErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            placeholder="e.g. Rahul Sharma"
            className={cn(
              "w-full min-h-11 rounded-xl bg-[#050A16]/90 border px-4 py-3 text-base text-white placeholder:text-[#9AA3B2]/55 focus:outline-none",
              errors.name
                ? "border-rose-400 focus:border-rose-300"
                : "border-white/12 focus:border-[#5AA9FF]"
            )}
          />
          {errors.name && (
            <p
              id="inquiry-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Optional Field: Business or College */}
        <div className="min-w-0">
          <label
            htmlFor="inquiry-org"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CBEFF] mb-2"
          >
            {track === "business" ? "Business / Industry" : "College / Department"}
          </label>
          <input
            id="inquiry-org"
            type="text"
            autoComplete="organization"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder={
              track === "business"
                ? "e.g. Retail Supermarket / Clinic"
                : "e.g. B.Tech CSE / ECE Final Year"
            }
            className="w-full min-h-11 rounded-xl bg-[#050A16]/90 border border-white/12 px-4 py-3 text-base text-white placeholder:text-[#9AA3B2]/55 focus:outline-none focus:border-[#5AA9FF]"
          />
        </div>

        {/* Required Field 2: Service / Domain */}
        <div className="min-w-0">
          <label
            htmlFor="inquiry-topic"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CBEFF] mb-2"
          >
            Solution / Domain <span className="text-[#5AA9FF]">*</span>
          </label>
          <select
            ref={topicRef}
            id="inquiry-topic"
            required
            value={topic}
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? "inquiry-topic-error" : undefined}
            onChange={(e) => {
              setTopic(e.target.value);
              if (errors.topic) {
                setErrors((prev) => ({ ...prev, topic: undefined }));
              }
            }}
            className={cn(
              "w-full min-h-11 rounded-xl bg-[#050A16]/90 border px-4 py-3 text-base focus:outline-none",
              !topic ? "text-[#9AA3B2]" : "text-white",
              errors.topic
                ? "border-rose-400 focus:border-rose-300"
                : "border-white/12 focus:border-[#5AA9FF]"
            )}
          >
            <option value="" className="bg-[#060C1A] text-[#9AA3B2]">
              {track === "business"
                ? "Select a business solution…"
                : "Select an engineering domain…"}
            </option>
            {options.map((opt) => (
              <option key={opt} value={opt} className="bg-[#060C1A] text-white">
                {opt}
              </option>
            ))}
          </select>
          {errors.topic && (
            <p
              id="inquiry-topic-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.topic}</span>
            </p>
          )}
        </div>
      </div>

      {track === "academic" && (
        <div className="mb-4">
          <label
            htmlFor="inquiry-package"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CBEFF] mb-2"
          >
            Academic Package / Conference Add-On
          </label>
          <select
            id="inquiry-package"
            value={academicPackage}
            onChange={(e) => setAcademicPackage(e.target.value)}
            className={cn(
              "w-full min-h-11 rounded-xl bg-[#050A16]/90 border border-white/12 px-4 py-3 text-base focus:outline-none focus:border-[#5AA9FF]",
              !academicPackage ? "text-[#9AA3B2]" : "text-white"
            )}
          >
            <option value="" className="bg-[#060C1A] text-[#9AA3B2]">
              Select a package or add-on (optional)…
            </option>
            {ACADEMIC_PACKAGES.map((pkg) => {
              const label = `${pkg.title} (${pkg.priceRange})`;
              return (
                <option key={pkg.id} value={label} className="bg-[#060C1A] text-white">
                  {label}
                </option>
              );
            })}
            <option
              value="Case 1 End-to-End Project (₹10,000–₹12,000) + Conference ≤1% Plagiarism Paper Add-On (₹8,000–₹10,000)"
              className="bg-[#060C1A] text-white"
            >
              Case 1 Full Project (₹10k–₹12k) + Conference ≤1% Paper Add-On (₹8k–₹10k)
            </option>
          </select>
          <p className="mt-1.5 text-xs text-amber-200/85 leading-relaxed">
            Note: IoT &amp; ECE project pricing changes completely based on the hardware devices purchased. Conference ≤ 1% plagiarism paper (₹8,000–₹10,000) covers paper writing only; official conference registration fees after selection are separate.
          </p>
        </div>
      )}

      {/* Required Field 3: Requirement Message */}
      <div className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <label
            htmlFor="inquiry-notes"
            className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CBEFF]"
          >
            Project or Business Requirement <span className="text-[#5AA9FF]">*</span>
          </label>
          <span className="font-mono text-[10px] text-[#9AA3B2]">
            {notes.length}/{MAX_MESSAGE_CHARS}
          </span>
        </div>
        <textarea
          ref={notesRef}
          id="inquiry-notes"
          rows={3}
          required
          maxLength={MAX_MESSAGE_CHARS}
          value={notes}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "inquiry-notes-error" : undefined}
          onChange={(e) => {
            setNotes(e.target.value);
            if (errors.notes) {
              setErrors((prev) => ({ ...prev, notes: undefined }));
            }
          }}
          placeholder="Briefly describe your workflow, number of branches, SEO goals, IEEE paper, or target timeline..."
          className={cn(
            "w-full rounded-xl bg-[#050A16]/90 border px-4 py-3 text-base text-white placeholder:text-[#9AA3B2]/55 focus:outline-none",
            errors.notes
              ? "border-rose-400 focus:border-rose-300"
              : "border-white/12 focus:border-[#5AA9FF]"
          )}
        />
        {errors.notes && (
          <p
            id="inquiry-notes-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.notes}</span>
          </p>
        )}
      </div>

      {/* Helpful Empty State vs Live Formatted Brief Preview */}
      <div className="mb-5 rounded-2xl bg-[#040914]/85 border border-white/10 px-4 py-3.5">
        {isEmptySelection ? (
          <div className="flex items-start gap-2.5 text-sm text-[#B0BCD0]">
            <Sparkles className="w-4 h-4 text-[#5AA9FF] shrink-0 mt-0.5" />
            <span>
              Choose a{" "}
              <strong className="text-white font-medium">
                {track === "business" ? "Business Solution" : "Engineering Domain"}
              </strong>{" "}
              above and add a short requirement note — we&apos;ll prepare a clean,
              ready-to-send WhatsApp or email brief automatically.
            </span>
          </div>
        ) : (
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CBEFF] mb-1.5">
              Message Preview (Sent to {selectedLead.name})
            </div>
            <pre className="font-sans text-xs sm:text-sm text-[#DCE5F2] whitespace-pre-wrap break-words [overflow-wrap:anywhere] m-0 leading-relaxed">
              {composedMessage}
            </pre>
          </div>
        )}
      </div>

      {/* Confirmation, Popup-Blocked Same-Tab Link & Mailto Copy Fallback */}
      {statusBanner && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 rounded-2xl bg-[#0B1B38]/90 border border-[#5AA9FF]/45 p-4 text-sm text-[#E6F0FF] flex flex-col gap-2.5"
        >
          <div className="flex items-center gap-2 font-semibold text-white">
            <CheckCircle2 className="w-4 h-4 text-[#1ED760] shrink-0" />
            <span>{statusBanner.text}</span>
          </div>

          {popupBlockedWaUrl && (
            <a
              href={popupBlockedWaUrl}
              className="inline-flex items-center gap-1.5 min-h-11 px-4 py-2 rounded-xl bg-[#1ED760] text-[#041208] text-xs font-bold w-fit"
            >
              <span>Popup blocked — open WhatsApp directly in this tab</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          )}

          {showEmailCopyFallback && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#B4BECE]">
              <span className="break-all [overflow-wrap:anywhere]">
                If your device has no mail client configured, email us directly at{" "}
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="text-white font-semibold underline underline-offset-2"
                >
                  {selectedLead.email}
                </a>
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 min-h-11 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1ED760] shrink-0" />
                    <span>Email copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#8CBEFF] shrink-0" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Connect With Selector (≥44px tap targets) */}
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA3B2] mr-1">
            Send To:
          </span>
          {CONTACTS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setLeadIdx(idx)}
              className={cn(
                "inline-flex items-center justify-center min-h-11 max-w-full px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer",
                leadIdx === idx
                  ? "bg-[#1B57DF]/30 border-[#5AA9FF] text-white"
                  : "bg-white/[0.03] border-white/10 text-[#B4BECE] hover:text-white"
              )}
            >
              <span className="truncate">
                {c.name} ({c.phoneDisplay})
              </span>
            </button>
          ))}
        </div>

        {/* Submit via WhatsApp or Email (≥44px tap targets, debounced) */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={Boolean(activeChannel)}
            onClick={handleEmailClick}
            className="inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#DCE8FF] bg-white/[0.05] border border-white/15 hover:border-[#5AA9FF] hover:text-white disabled:opacity-60 transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>
              {activeChannel === "email"
                ? "Your email draft is ready"
                : "Send via Email"}
            </span>
          </button>

          <button
            type="submit"
            disabled={Boolean(activeChannel)}
            className="inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#1F63E8] to-[#164BC8] border border-[#8CBEFF]/45 shadow-[0_0_24px_rgba(47,123,255,0.48)] hover:shadow-[0_0_32px_rgba(90,169,255,0.75)] disabled:opacity-60 cursor-pointer transition-all"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>
              {activeChannel === "whatsapp"
                ? "Opening WhatsApp…"
                : "Launch on WhatsApp"}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
