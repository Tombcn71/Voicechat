import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-kennis";

export const metadata: Metadata = {
  title: "Kennisbronnen — Klerk AI",
  description: "Klikbaar ontwerp van de Klerk AI werkruimte: kennisbronnen.",
  robots: { index: false, follow: false },
};

export default function DashboardKennisPage() {
  return <Page />;
}
