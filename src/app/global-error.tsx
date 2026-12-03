"use client";

import "./globals.css";
import { ErrorFallback } from "@/components/ui/ErrorFallback";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>BusinessRepo | Something went wrong</title>
      </head>
      <body>
        <main id="main-content">
          <ErrorFallback error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
