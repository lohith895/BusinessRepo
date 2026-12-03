export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://businessrepo.in"
).replace(/\/+$/, "");

/** Safe pre-encoding and final URI caps so wa.me and mailto clients never truncate */
export const MAX_MESSAGE_CHARS = 1200;
export const MAX_SUBJECT_CHARS = 120;
export const MAX_URI_LENGTH = 1900;

export interface ContactPerson {
  id: "Lohith" | "Purna";
  name: string;
  role: string;
  specialization: string;
  /** Human-readable display format */
  phoneDisplay: string;
  /** Strict E.164 format with leading + and no spaces/dashes */
  phoneE164: `+91${string}`;
  /** Strict tel: URI using E.164 format */
  phoneHref: `tel:+91${string}`;
  /** Digits-only countrycode + number for wa.me (no +, spaces, or dashes) */
  whatsappDigits: `91${string}`;
  /** Base wa.me link without query parameters */
  whatsappUrl: `https://wa.me/91${string}`;
  /** Official contact email */
  email: string;
  portfolioUrl?: string;
}

export const OFFICIAL_EMAIL =
  process.env.NEXT_PUBLIC_OFFICIAL_EMAIL?.trim() || "menacebuilds19@gmail.com";

const lohithPhoneE164 = (process.env.NEXT_PUBLIC_LOHITH_PHONE_E164?.trim() ||
  "+919121824848") as `+91${string}`;
const lohithWhatsappDigits = (process.env.NEXT_PUBLIC_LOHITH_WHATSAPP_DIGITS
  ?.replace(/\D/g, "") || "919121824848") as `91${string}`;

const purnaPhoneE164 = (process.env.NEXT_PUBLIC_PURNA_PHONE_E164?.trim() ||
  "+919063616502") as `+91${string}`;
const purnaWhatsappDigits = (process.env.NEXT_PUBLIC_PURNA_WHATSAPP_DIGITS
  ?.replace(/\D/g, "") || "919063616502") as `91${string}`;

export const CONTACTS: readonly ContactPerson[] = [
  {
    id: "Lohith",
    name: "A. Lohith",
    role: "Software & AI Developer",
    specialization: "Web, Mobile Apps & Business Software",
    phoneDisplay:
      process.env.NEXT_PUBLIC_LOHITH_PHONE_DISPLAY?.trim() || "+91 91218 24848",
    phoneE164: lohithPhoneE164,
    phoneHref: `tel:${lohithPhoneE164}`,
    whatsappDigits: lohithWhatsappDigits,
    whatsappUrl: `https://wa.me/${lohithWhatsappDigits}`,
    email: OFFICIAL_EMAIL,
    portfolioUrl:
      process.env.NEXT_PUBLIC_LOHITH_PORTFOLIO_URL?.trim() ||
      "https://alohith-portfolio.vercel.app/",
  },
  {
    id: "Purna",
    name: "N. Purna",
    role: "Project & Systems Engineer",
    specialization: "IoT, Embedded Systems & Custom Projects",
    phoneDisplay:
      process.env.NEXT_PUBLIC_PURNA_PHONE_DISPLAY?.trim() || "+91 90636 16502",
    phoneE164: purnaPhoneE164,
    phoneHref: `tel:${purnaPhoneE164}`,
    whatsappDigits: purnaWhatsappDigits,
    whatsappUrl: `https://wa.me/${purnaWhatsappDigits}`,
    email: OFFICIAL_EMAIL,
  },
] as const;

export const PRIMARY_CONTACT: ContactPerson = CONTACTS[0];
export const OFFICIAL_EMAILS = Array.from(new Set(CONTACTS.map((c) => c.email)));

export interface InquiryPayload {
  track: "business" | "academic";
  topic: string;
  academicPackage?: string;
  name: string;
  org?: string;
  notes: string;
}

export interface InquiryValidationErrors {
  name?: string;
  topic?: string;
  notes?: string;
}

/**
 * Slices string by Unicode code points (never splitting surrogate pairs)
 * while normalizing CRLF/CR line endings to LF (\n -> %0A).
 */
export function normalizeAndCapText(input: string, maxChars: number = MAX_MESSAGE_CHARS): string {
  const normalized = input.replace(/\r\n?/g, "\n").trim();
  const codePoints = Array.from(normalized);
  if (codePoints.length <= maxChars) {
    return normalized;
  }
  return `${codePoints.slice(0, Math.max(1, maxChars - 1)).join("").trimEnd()}…`;
}

/**
 * Shrinks text until the built URI fits strictly within MAX_URI_LENGTH,
 * guaranteeing valid percent-encoding and intact UTF-16 code points.
 */
function fitTextIntoUri(
  rawText: string,
  maxChars: number,
  buildCandidate: (encodedText: string) => string
): string {
  let capped = normalizeAndCapText(rawText, maxChars);
  let uri = buildCandidate(encodeURIComponent(capped));

  while (uri.length > MAX_URI_LENGTH && capped.length > 16) {
    const pts = Array.from(capped.replace(/…$/, ""));
    const nextLen = Math.max(16, Math.floor(pts.length * 0.85));
    capped = `${pts.slice(0, nextLen).join("").trimEnd()}…`;
    uri = buildCandidate(encodeURIComponent(capped));
  }

  return uri;
}

/**
 * Canonical wa.me URL builder:
 * - Digits-only phone number (never +, spaces, or dashes)
 * - Preserves newlines as %0A via encodeURIComponent
 * - Caps character and total URI length safely
 */
export function buildWhatsAppUrl(person: ContactPerson, message?: string): string {
  const digits = person.whatsappDigits.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  if (!message || !message.trim()) {
    return base;
  }
  return fitTextIntoUri(message, MAX_MESSAGE_CHARS, (encoded) => `${base}?text=${encoded}`);
}

/**
 * Canonical direct WhatsApp URL shared identically by Founder Card buttons,
 * Footer WhatsApp links, and build-time WhatsAppQR SVGs.
 */
export function getDirectWhatsAppUrl(person: ContactPerson, context?: string | null): string {
  const cleanContext = context?.trim();
  const msg = cleanContext
    ? `Hi ${person.name} (BusinessRepo), I'd like to discuss: ${cleanContext}.`
    : `Hi ${person.name} (BusinessRepo), I'd like to discuss a project or software requirement.`;
  return buildWhatsAppUrl(person, msg);
}

/**
 * Canonical mailto: URL builder:
 * - Encodes subject and body with encodeURIComponent (spaces -> %20, \n -> %0A)
 * - Caps total URI length so desktop/mobile mail clients never truncate or fail
 */
export function buildMailtoUrl(
  email: string,
  subject: string,
  body: string
): string {
  const cleanEmail = email.trim();
  const cappedSubject = normalizeAndCapText(subject, MAX_SUBJECT_CHARS).replace(/\n+/g, " ");
  const encodedSubject = encodeURIComponent(cappedSubject);

  return fitTextIntoUri(
    body,
    MAX_MESSAGE_CHARS,
    (encodedBody) => `mailto:${cleanEmail}?subject=${encodedSubject}&body=${encodedBody}`
  );
}

/**
 * Composes a structured, multi-line inquiry message for WhatsApp and Email handoffs.
 */
export function composeInquiryMessage(
  person: ContactPerson,
  payload: InquiryPayload
): string {
  const trackLabel =
    payload.track === "business"
      ? "Business Software Solution"
      : "Engineering / Academic Project";
  const orgLabel =
    payload.track === "business" ? "Business / Sector" : "College / Department";

  const lines = [
    `Hi ${person.name} (BusinessRepo),`,
    `I want to enquire about a ${trackLabel}.`,
    payload.topic.trim() ? `• Service: ${payload.topic.trim()}` : "",
    payload.track === "academic" && payload.academicPackage?.trim()
      ? `• Package / Add-On: ${payload.academicPackage.trim()}`
      : "",
    payload.name.trim() ? `• Name: ${payload.name.trim()}` : "",
    payload.org?.trim() ? `• ${orgLabel}: ${payload.org.trim()}` : "",
    payload.notes.trim() ? `• Requirement: ${payload.notes.trim()}` : "",
  ].filter(Boolean);

  return normalizeAndCapText(lines.join("\n"), MAX_MESSAGE_CHARS);
}

/**
 * Validates required inquiry fields (name, service/topic, message/notes)
 * with clear, human-readable error copy.
 */
export function validateInquiry(payload: InquiryPayload): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (payload.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!payload.topic.trim()) {
    errors.topic = "Please select a solution or engineering domain.";
  }

  if (payload.notes.trim().length < 8) {
    errors.notes = "Please briefly describe your requirement (at least 8 characters).";
  }

  return errors;
}
