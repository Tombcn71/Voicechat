import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-index";

export const metadata: Metadata = {
  title: "Overzicht — Klerk AI",
  description: "Klikbaar ontwerp van de Klerk AI werkruimte: overzicht.",
  robots: { index: false, follow: false },
};

export default function DashboardIndexPage() {
  return <Page />;
}
