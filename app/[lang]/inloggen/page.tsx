import type { Metadata } from "next";
import { Page } from "@/components/design/pages/inloggen";

export const metadata: Metadata = {
  title: "Inloggen — Klerk AI",
  description: "De toekomstige inlogomgeving van Klerk AI. Ontdek alvast je digitale collega in de interactieve demo.",
  robots: { index: false, follow: false },
};

export default function InloggenPage() {
  return <Page />;
}
