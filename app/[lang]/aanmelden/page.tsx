import type { Metadata } from "next";
import { Page } from "@/components/design/pages/aanmelden";

export const metadata: Metadata = {
  title: "Ontmoet jouw Klerk — Klerk AI",
  description: "Maak kennis met Klerk AI. Probeer de interactieve demo van je nieuwe digitale collega.",
  robots: { index: false, follow: false },
};

export default function AanmeldenPage() {
  return <Page />;
}
