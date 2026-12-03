"use client";

import { ErrorFallback } from "@/components/ui/ErrorFallback";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorFallback error={error} retry={retry} />;
}
