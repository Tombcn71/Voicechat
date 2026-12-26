import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Page } from "@/components/design/pages/inloggen";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Inloggen — Klerk AI",
  description: "Log in op je Klerk AI werkruimte.",
  robots: { index: false, follow: false },
};

async function Content({ params }: { params: PageProps<"/[lang]/inloggen/[[...rest]]">["params"] }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <Page lang={lang} />;
}

// The address can carry Clerk's own steps (/inloggen/factor-one), so the page is rendered per request.
export default function InloggenPage(props: PageProps<"/[lang]/inloggen/[[...rest]]">) {
  return (
    <Suspense>
      <Content params={props.params} />
    </Suspense>
  );
}
