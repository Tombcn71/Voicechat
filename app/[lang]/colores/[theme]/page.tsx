import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, hasLocale } from "@/lib/i18n";
import { Home } from "@/components/landing/home";
import { themes } from "@/lib/themes";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return locales.flatMap((lang) => themes.map((theme) => ({ lang, theme })));
}

export default async function ThemePreview({ params }: PageProps<"/[lang]/colores/[theme]">) {
  const { lang, theme } = await params;
  if (!hasLocale(lang) || !(themes as readonly string[]).includes(theme)) notFound();
  return (
    <div data-theme={theme} className="flex min-h-screen flex-col bg-background text-foreground">
      <Home lang={lang} />
    </div>
  );
}
