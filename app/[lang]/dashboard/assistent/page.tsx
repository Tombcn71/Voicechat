import type { Metadata } from "next";
import { Page } from "@/components/design/pages/dashboard-assistent";

export const metadata: Metadata = {
  title: "Mijn Klerk — Klerk AI",
  description: "De Klerk AI werkruimte: mijn klerk.",
  robots: { index: false, follow: false },
};

export default function DashboardAssistentPage() {
  return <Page />;
}
