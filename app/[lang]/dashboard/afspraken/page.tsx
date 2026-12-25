import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-afspraken";

export const metadata: Metadata = {
  title: "Afspraken — Klerk AI",
  description: "Klikbaar ontwerp van de Klerk AI werkruimte: afspraken.",
  robots: { index: false, follow: false },
};

export default function DashboardAfsprakenPage() {
  return <Page />;
}
