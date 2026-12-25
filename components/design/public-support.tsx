"use client";

import { NavSectors } from "./nav-sectors";
import { Link } from "./link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

export function SupportLinks() {
  return (
    <nav className="support-links" aria-label="Contact en juridische informatie">
      <Link to="/contact">Contact</Link>
      <Link to="/privacy">Privacy</Link>
      <Link to="/voorwaarden">Voorwaarden</Link>
    </nav>
  );
}

export function supportHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Klerk AI` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Klerk AI` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export function PublicSupport({
  title,
  intro,
  legal = false,
  children,
}: {
  title: string;
  intro: string;
  legal?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Klerk AI startpagina">
            klerk<span className="brand-ai">AI.</span>
          </Link>
          <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Hoofdnavigatie">
            <Link to="/" hash="functies">
              Wat Klerk doet
            </Link>
            <NavSectors />
            <Link to="/prijzen">Prijzen</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="header-actions">
            <Link to="/" hash="website-demo" className="button button-dark header-cta">
              Probeer met jouw website <ArrowUpRight size={15} />
            </Link>
            <button
              className="mobile-toggle"
              aria-label={open ? "Menu sluiten" : "Menu openen"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="container support-main">
        <div className="support-intro">
          <span className="eyebrow">
            {legal ? "HELDER EN TRANSPARANT" : "LATEN WE KENNISMAKEN"}
          </span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {legal && (
          <aside className="legal-notice">
            <strong>Concept · Bijgewerkt op 25 december 2026</strong>
            <p>
              Dit is een standaardtekst voor het klikbare ontwerp. Vul de bedrijfsgegevens aan en
              laat de tekst vóór commercieel gebruik controleren en afstemmen op de daadwerkelijke
              dienst.
            </p>
          </aside>
        )}
        {children}
      </main>
      <footer className="site-footer container">
        <div className="footer-top">
          <Link to="/" className="brand">
            klerk<span className="brand-ai">AI.</span>
          </Link>
          <Link to="/prijzen">Prijzen</Link>
          <Link to="/" hash="website-demo">
            Probeer met jouw website
          </Link>
        </div>
        <SupportLinks />
      </footer>
    </div>
  );
}
