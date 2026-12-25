"use client";

import { NavSectors } from "./nav-sectors";
import { SectorChatDemo } from "./sector-chat-demo";
import { SupportLinks } from "./public-support";
import { Link } from "./link";
import { ArrowUpRight, Check, MessageSquare, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { sectorPages, type SectorKey } from "./sector-data";

export function SectorLanding({ sector }: { sector: SectorKey }) {
  const data = sectorPages[sector];
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-shell sector-landing">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Klerk AI startpagina">
            <MessageSquare size={24} />
            klerk<span className="brand-ai">AI.</span>
          </Link>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Hoofdnavigatie">
            <Link to="/" hash="functies">
              Wat Klerk doet
            </Link>
            <NavSectors />
            <Link to="/prijzen">Prijzen</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="header-actions">
            <Link to="/inloggen" className="login-button">
              Inloggen
            </Link>
            <Link to="/" hash="website-demo" className="button button-dark header-cta">
              Probeer op je site <ArrowUpRight size={15} />
            </Link>
            <button
              className="mobile-toggle"
              aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="container sector-landing-hero">
          <div>
            <div className="eyebrow">KLERK VOOR {data.name.toUpperCase()}</div>
            <h1>
              {data.title}
              <br />
              <em>{data.emphasis}</em>
            </h1>
            <p>{data.description}</p>
            <Link to="/" hash="website-demo" className="button button-dark">
              Probeer met jouw website <ArrowUpRight size={16} />
            </Link>
            <small>Vul je website-URL in en bekijk de voorbeelddemo. Geen account nodig.</small>
          </div>
          <aside className="sector-conversation" aria-label="Voorbeeldgesprek">
            <div className="sector-conversation-header">
              <Sparkles size={22} aria-label="AI-assistent" />
              <div>
                <strong>Je slimme website-assistent</strong>
                <small>Illustratief gesprek · {data.name}</small>
              </div>
            </div>
            <SectorChatDemo
              turns={data.intake}
              lead={data.lead}
            />
          </aside>
        </section>
        <section className="container sector-usecases">
          <div className="eyebrow">VAN EERSTE VRAAG NAAR DE VOLGENDE STAP</div>
          <h2>Zo helpt Klerk je websitebezoekers.</h2>
          <div className="sector-usecase-grid">
            {data.examples.map(([title, text]) => (
              <article key={title}>
                <span className="check-circle">
                  <Check size={18} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="sector-boundary">{data.boundary}</p>
        </section>
        <section className="container">
          <div className="public-pricing-help">
            <h2>Zie Klerk op jouw website.</h2>
            <p>
              Begin met je website-URL. In dit klikbare ontwerp zie je een voorbeeldwebsite met jouw
              domeinnaam, nog geen echte screenshot of aangesloten AI.
            </p>
            <Link to="/" hash="website-demo" className="button button-dark">
              Probeer met jouw website <ArrowUpRight size={16} />
            </Link>
            <Link to="/prijzen" className="text-link sector-pricing-link">
              Bekijk de voorbeeldpakketten <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <div className="sector-footer-links">
          <Link to="/">Startpagina</Link>
          <Link to="/administratiekantoren">Administratiekantoren</Link>
          <Link to="/adviesbureaus">Adviesbureaus</Link>
          <Link to="/opleidingsinstituten">Opleidingsinstituten</Link>
          <Link to="/prijzen">Prijzen</Link>
        </div>
        <div className="footer-bottom">
          <span>Klerk AI · Een slimme assistent op je website.</span>
          <span>Klikbaar ontwerp · Geen echte diensten aangesloten</span>
        </div>
        <SupportLinks />
      </footer>
    </div>
  );
}
