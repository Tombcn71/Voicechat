import type { Metadata } from "next";
import { Suspense } from "react";
import { Page } from "@/components/design/pages/dashboard-betaling";

export const metadata: Metadata = {
  title: "Betaling — Klerk AI",
  description: "Een voorbeeld van de betaalervaring bij Klerk AI. Geen echte betaling.",
  robots: { index: false, follow: false },
};

export default function BetalingPage() {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  );
}
