import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-gesprekken";

export const metadata: Metadata = {
  title: "Gesprekken — Klerk AI",
  description: "De Klerk AI werkruimte: gesprekken.",
  robots: { index: false, follow: false },
};

export default function DashboardGesprekkenPage() {
  return <Page />;
}
