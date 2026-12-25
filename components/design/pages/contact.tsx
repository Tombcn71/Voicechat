"use client";

import { Link } from "@/components/design/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { PublicSupport, supportHead } from "@/components/design/public-support";
function ContactPage() {
  return (
    <PublicSupport
      title="Een vraag? We denken graag mee."
      intro="Over Klerk op je website, een passend pakket of de mogelijkheden voor jouw organisatie."
    >
      <div className="contact-grid">
        <div className="contact-info">
          <Mail size={26} />
          <h2>Contact met Klerk</h2>
          <p>
            Mail ons via{" "}
            <a href="mailto:info@klerkai.nl" className="contact-email">
              info@klerkai.nl
            </a>
            . Je bericht verstuur je vanuit je eigen mailprogramma.
          </p>
          <div className="legal-notice">
            <strong>Bedrijfsgegevens volgen</strong>
            <p>Juridische bedrijfsnaam, adres en KvK-nummer zijn nog niet ingevuld.</p>
          </div>
          <h2>Eerst zelf bekijken?</h2>
          <p>Vul je website-URL in en bekijk Klerk op een voorbeeldwebsite met jouw domeinnaam.</p>
          <Link to="/" hash="website-demo" className="button button-dark">
            Probeer met jouw website <ArrowUpRight size={16} />
          </Link>
          <Link to="/prijzen" className="text-link sector-pricing-link">
            Bekijk pakketten en prijsvragen <ArrowUpRight size={15} />
          </Link>
        </div>
        <section className="contact-preview" aria-label="Contactformulier voorbeeld">
          <span className="eyebrow">
            <Sparkles size={15} /> ALLEEN EEN ONTWERPVOORBEELD
          </span>
          <h2>Vertel ons waar je naar zoekt.</h2>
          <p>
            Dit formulier is nog niet aangesloten. Je kunt niets versturen; er worden geen
            contactaanvragen opgeslagen of gemaild.
          </p>
          <fieldset disabled>
            <label className="field-label">
              Naam
              <input placeholder="Je naam" />
            </label>
            <label className="field-label">
              Zakelijk e-mailadres
              <input type="email" placeholder="jij@bedrijf.nl" />
            </label>
            <label className="field-label">
              Organisatie
              <input placeholder="Naam van je organisatie" />
            </label>
            <label className="field-label">
              Je vraag
              <textarea placeholder="Waar kunnen we je mee helpen?" rows={4} />
            </label>
            <button className="button button-dark" disabled>
              Versturen nog niet beschikbaar
            </button>
          </fieldset>
          <p className="muted-note">Gebruik geen echte persoonsgegevens in dit voorbeeld.</p>
        </section>
      </div>
    </PublicSupport>
  );
}

export const Page = ContactPage;
