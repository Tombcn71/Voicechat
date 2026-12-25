import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-abonnement";

export const metadata: Metadata = {
  title: "Abonnement — Klerk AI",
  description: "Klikbaar ontwerp van de Klerk AI werkruimte: abonnement.",
  robots: { index: false, follow: false },
};

export default function DashboardAbonnementPage() {
  return <Page />;
}
