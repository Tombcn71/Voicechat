"use client";

import { NavSectors } from "@/components/design/nav-sectors";
import { PricingFaq } from "@/components/design/pricing-faq";
import { SupportLinks } from "@/components/design/public-support";
import { Link, useLang } from "@/components/design/link";
import { AuthActions } from "@/components/home/auth-actions";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Billing } from "@/components/design/saas-screens";


function PricingPage() {
  const lang = useLang() as "nl" | "en";
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-shell public-pricing">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Klerk AI startpagina">
            klerk<span className="brand-ai">AI.</span>
          </Link>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Hoofdnavigatie">
            <Link to="/" hash="functies">
              Wat Klerk doet
            </Link>
            <Link to="/" hash="zo-werkt-het">
              Zo werkt het
            </Link>
            <NavSectors />
            <Link to="/prijzen" aria-current="page" onClick={() => setMenuOpen(false)}>
              Prijzen
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
            <Link to="/" hash="vragen">
              Vragen
            </Link>
          </nav>
          <div className="header-actions">
            <AuthActions lang={lang} login="Inloggen" />
            <Link to="/" hash="website-demo" className="button button-dark header-cta">
              Probeer gratis <ArrowUpRight size={15} />
            </Link>
            <button
              className="mobile-toggle"
              aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <main className="container public-pricing-main">
        <div className="public-pricing-intro">
          <div className="eyebrow">EEN SLIMMERE WEBSITE. EEN PASSEND PAKKET.</div>
          <h1>
            Meer hulp voor je bezoekers.
            <br />
            <em>Ruimte om te groeien.</em>
          </h1>
          <p>
            In elk pakket zit alles: vragen beantwoorden, afspraken, offertes en spraakgesprekken. Je kiest alleen het aantal
            gesprekken dat bij jouw bedrijf past.
          </p>
        </div>
        <Billing publicPage />
        <p className="pricing-more">
          Meer gesprekken nodig? <Link to="/contact">Neem contact op</Link>.
        </p>
        <PricingFaq />
        <section className="public-pricing-help">
          <h2>Eerst zien hoe Klerk op jouw website past?</h2>
          <p>Vul je website-URL in op de startpagina en zie Klerk op je eigen website.</p>
          <Link to="/" hash="website-demo" className="button button-dark">
            Zie het op jouw website <ArrowUpRight size={16} />
          </Link>
        </section>
      </main>
      <footer className="site-footer container">
        <div className="footer-top">
          <Link to="/" className="brand">
            klerk<span className="brand-ai">AI.</span>
          </Link>
          <p>
            Een slimme website-assistent.
            <br />
            Meer hulp voor je bezoekers.
          </p>
          <Link to="/">Startpagina</Link>
          <Link to="/prijzen">Prijzen</Link>
          <Link to="/" hash="website-demo">Probeer gratis</Link>
        </div>
        <SupportLinks />
      </footer>
    </div>
  );
}

export const Page = PricingPage;
