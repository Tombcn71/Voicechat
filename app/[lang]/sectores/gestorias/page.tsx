import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { Navbar } from "@/components/landing/navbar";
import { SectorHero } from "@/components/landing/sector-hero";
import { Recognize, Solution } from "@/components/landing/sector-sections";
import { Faq } from "@/components/landing/faq";
import { Cta, Footer } from "@/components/landing/cta-footer";

export async function generateMetadata({ params }: PageProps<"/[lang]/sectores/gestorias">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return getDictionary(lang).gestoria.meta;
}

export default async function GestoriasPage({ params }: PageProps<"/[lang]/sectores/gestorias">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const g = t.gestoria;

  return (
    <>
      <Navbar t={t} lang={lang} path="/sectores/gestorias" />
      <main className="flex-1">
        <SectorHero g={g} />
        <Recognize g={g} />
        <Solution g={g} />
        <div className="pt-24">
          <Faq t={t} content={g.faq} />
        </div>
        <Cta t={t} content={g.cta} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
