import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Page } from "@/components/design/pages/aanmelden";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Aanmelden — Klerk AI",
  description: "Maak je Klerk AI werkruimte aan en probeer 14 dagen gratis.",
  robots: { index: false, follow: false },
};

async function Content({ params }: { params: PageProps<"/[lang]/aanmelden/[[...rest]]">["params"] }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <Page lang={lang} />;
}

// The address can carry Clerk's own steps (/inloggen/factor-one), so the page is rendered per request.
export default function AanmeldenPage(props: PageProps<"/[lang]/aanmelden/[[...rest]]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}
