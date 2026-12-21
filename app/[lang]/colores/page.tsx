import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Kleurrichtingen", robots: { index: false, follow: false } };

const options = [
  { theme: "trend", title: "Optie 3 — Trend: crème + inkt + oranje", note: "Warme basis, diepe inkt en één fel oranje accent met subtiele korrel. Volgt de laatste trend." },
  { theme: "azul", title: "Optie 1 — Diepblauw + saffraan", note: "Rustig, betrouwbaar, warm accent. Past bij gestorías en mkb." },
  { theme: "terracota", title: "Optie 2 — Terracotta + salie", note: "Persoonlijker en warmer. Groen blijft vrij voor 'gelukt' in de app." },
  { theme: "teal", title: "Optie 4 — Diep zeegroen (teal)", note: "Het advies dat je plakte: #0F5C5E met fris zeegroen en een koraal accent. Rustig en vertrouwd." },
] as const;

export default async function Colores({ params }: PageProps<"/[lang]/colores">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <main className="min-h-screen bg-neutral-100 px-6 py-8 text-neutral-900">
      <h1 className="text-2xl font-bold">Kleurrichtingen naast elkaar</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Scroll in elk venster om de hele pagina te zien. Klik op de titel om een optie op volledige grootte te openen.
      </p>
      <div className="mt-6 flex gap-6 overflow-x-auto pb-4">
        {options.map((o) => (
          <section key={o.theme} className="w-[720px] shrink-0">
            <a href={`/${lang}/colores/${o.theme}`} target="_blank" rel="noreferrer" className="block">
              <h2 className="text-lg font-semibold hover:underline">{o.title}</h2>
            </a>
            <p className="mb-3 text-sm text-neutral-600">{o.note}</p>
            <div className="h-[900px] w-[720px] overflow-hidden rounded-2xl border bg-white shadow-lg">
              <iframe
                title={o.title}
                src={`/${lang}/colores/${o.theme}`}
                className="h-[1800px] w-[1440px] origin-top-left scale-50 border-0"
              />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
