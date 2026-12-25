import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-instellingen";

export const metadata: Metadata = {
  title: "Instellingen — Klerk AI",
  description: "Klikbaar ontwerp van de Klerk AI werkruimte: instellingen.",
  robots: { index: false, follow: false },
};

export default function DashboardInstellingenPage() {
  return <Page />;
}
