import React from "react";
import QRCode from "qrcode";
import {
  CONTACTS,
  getDirectWhatsAppUrl,
  type ContactPerson,
} from "@/lib/contact";

interface WhatsAppQRProps {
  personId?: ContactPerson["id"];
  url?: string;
  label: string;
}

export async function renderWhatsAppQRSvg(targetUrl: string): Promise<string> {
  return QRCode.toString(targetUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 1,
    color: {
      dark: "#050811",
      light: "#FFFFFF",
    },
  });
}

export async function WhatsAppQR({ personId, url, label }: WhatsAppQRProps) {
  const person = CONTACTS.find((c) => c.id === personId) ?? CONTACTS[0];
  const targetUrl = url ?? getDirectWhatsAppUrl(person);
  const svgString = await renderWhatsAppQRSvg(targetUrl);

  return (
    <div
      className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-2xl bg-white p-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] ring-1 ring-white/40 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
      role="img"
      aria-label={label}
      data-qr-url={targetUrl}
      dangerouslySetInnerHTML={{ __html: svgString }}
    />
  );
}
