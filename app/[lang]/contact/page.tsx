import type { Metadata } from "next";
import { Page } from "@/components/design/pages/contact";

export const metadata: Metadata = {
  title: "Contact — Klerk AI",
  description: "Vragen over Klerk AI? Bekijk contactinformatie en probeer Klerk op jouw website.",
};

export default function ContactPage() {
  return <Page />;
}
