"use client";

import { Link } from "@/components/design/link";
import { PublicSupport, supportHead } from "@/components/design/public-support";
function TermsPage() {
  return (
    <PublicSupport
      title="Algemene voorwaarden"
      intro="Een helder uitgangspunt voor het gebruik van Klerk."
      legal
    >
      <article className="legal-copy">
        <section>
          <h2>1. Aanbieder</h2>
          <p>Klerk AI is een slimme digitale website-assistent voor zakelijke klanten. Je bereikt ons via <a href="mailto:info@klerkai.nl">info@klerkai.nl</a>.</p>
        </section>
        <section>
          <h2>2. De dienst</h2>
          <p>Klerk beantwoordt vragen van je websitebezoekers, helpt bij afspraken en verzamelt aanvragen, met de informatie die jij beschikbaar stelt.</p>
        </section>
        <section>
          <h2>3. Gebruik</h2>
          <p>Je zorgt dat de informatie die je aan Klerk geeft juist is en dat je het recht hebt die te gebruiken. Je gebruikt Klerk niet voor onwettige doeleinden.</p>
        </section>
        <section>
          <h2>4. Prijzen en betaling</h2>
          <p>De prijzen staan op de <Link to="/prijzen">prijzenpagina</Link>, exclusief btw. Je betaalt per maand of per jaar.</p>
        </section>
        <section>
          <h2>5. Proefperiode en opzegging</h2>
          <p>Je kunt Klerk 14 dagen gratis proberen. Daarna kun je maandelijks opzeggen.</p>
        </section>
        <section>
          <h2>6. Privacy</h2>
          <p>Hoe we met gegevens omgaan, lees je in de <Link to="/privacy">privacyverklaring</Link>.</p>
        </section>
        <section>
          <h2>7. Jouw inhoud</h2>
          <p>Je behoudt de rechten op je eigen inhoud. Klerk gebruikt die alleen om de dienst voor jou uit te voeren.</p>
        </section>
        <section>
          <h2>8. Verantwoordelijkheid</h2>
          <p>Klerk geeft antwoorden op basis van jouw informatie. Persoonlijk fiscaal of financieel advies blijft bij jouw medewerkers.</p>
        </section>
      </article>
    </PublicSupport>
  );
}

export const Page = TermsPage;
