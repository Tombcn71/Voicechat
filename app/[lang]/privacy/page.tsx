import type { Metadata } from "next";
import { Page } from "@/components/design/pages/privacy";

export const metadata: Metadata = {
  title: "Privacyverklaring — Klerk AI",
  description: "Lees hoe de Klerk AI-voorbeeldsite omgaat met gegevens, bezoekstatistieken en cookies.",
};

export default function PrivacyPage() {
  return <Page />;
}
