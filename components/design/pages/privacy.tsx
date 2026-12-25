"use client";

import { Link } from "@/components/design/link";
import { PublicSupport, supportHead } from "@/components/design/public-support";

function PrivacyPage() {
  return (
    <PublicSupport
      title="Privacyverklaring"
      intro="Duidelijkheid over je gegevens, onze voorbeeldsite en de diensten die deze website ondersteunen."
      legal
    >
      <article className="legal-copy">
        <section>
          <h2>1. Wie is verantwoordelijk?</h2>
          <p>
            Klerk AI is de merknaam van deze website. De juridische bedrijfsnaam, het
            vestigingsadres, KvK-nummer en het privacycontact moeten nog worden ingevuld. Zie de{" "}
            <Link to="/contact">contactpagina</Link> voor de huidige contactstatus.
          </p>
        </section>
        <section>
          <h2>2. Het huidige klikbare ontwerp</h2>
          <p>
            Deze website is een UI-prototype. Er worden geen echte accounts aangemaakt, betalingen
            verwerkt, agenda’s gekoppeld of AI-antwoorden gegenereerd. De URL-demo gebruikt je
            domeinnaam voor een voorbeeldwebsite; de ingevoerde website wordt niet opgehaald.
          </p>
          <p>
            Ingevoerde demo-informatie en instellingen worden tijdelijk in de open pagina gebruikt
            en niet als account, gesprek of contactaanvraag door Klerk opgeslagen of verzonden.
            Gebruik geen echte wachtwoorden, betaalgegevens of vertrouwelijke gegevens. Het
            contactvoorbeeld kan niet worden verstuurd.
          </p>
        </section>
        <section>
          <h2>3. Bezoekstatistieken via Lovable</h2>
          <p>
            Op de gepubliceerde website verzamelt Lovable voor ons bezoekstatistieken. De
            editorpreview wordt niet meegeteld. Deze statistieken gebruiken geen cookies, slaan
            niets op je apparaat op, bewaren geen IP-adressen en identificeren je niet.
          </p>
          <p>
            We meten bezochte pagina’s, waar bezoekers vandaan komen, hun land, browser,
            besturingssysteem en apparaattype, hoe lang zij blijven, hoe snel pagina’s laden, fouten
            en klikken op knoppen en links. Foutmeldingen uit de app kunnen via Lovable worden
            gerapporteerd.
          </p>
          <p>
            We registreren klikken en andere acties voor iedere bezoeker, tenzij je browser een
            Global Privacy Control-signaal verstuurt. We tellen basisbezoekstatistieken voor iedere
            bezoeker: bezochte pagina’s, tijd op de pagina, paginasnelheid en fouten. Dit gebruikt
            geen cookies en identificeert je niet.
          </p>
          <p>
            Gedetailleerde gegevens worden 90 dagen bewaard; dagelijkse samenvattingen een jaar.
            Lovable verzamelt deze gegevens voor ons.{" "}
            <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
              Het privacybeleid van Lovable
            </a>{" "}
            legt uit hoe Lovable ermee omgaat.
          </p>
        </section>
        <section>
          <h2>4. Noodzakelijke hostingcookie</h2>
          <p>
            Onze hostingprovider plaatst één strikt noodzakelijke cookie. Die zorgt ervoor dat
            iedere pagina die je laadt afkomstig is van dezelfde versie van de website. De cookie
            bevat geen informatie over jou en verloopt binnen 7 dagen.
          </p>
        </section>
        <section>
          <h2>5. Lettertypen van Google Fonts</h2>
          <p>
            Deze website haalt lettertypen op via Google Fonts. Daarbij ontvangt Google je IP-adres,
            de aangevraagde URL en technische aanvraaggegevens, waaronder je browser,
            besturingssysteem en verwijzende pagina. Volgens Google plaatst de Google Fonts API geen
            cookies en gebruikt Google deze informatie niet voor bezoekersprofielen of gerichte
            advertenties. Lees de{" "}
            <a
              href="https://developers.google.com/fonts/faq/privacy"
              target="_blank"
              rel="noreferrer"
            >
              privacyuitleg van Google Fonts
            </a>
            .
          </p>
        </section>
        <section>
          <h2>6. Andere diensten en externe links</h2>
          <p>
            Dit ontwerp bevat geen advertentiepixels, ingebedde externe video’s of echte aanmeld-,
            betaal- of AI-diensten. Als je een externe link opent, gelden daar de privacyregels van
            die aanbieder.
          </p>
        </section>
        <section>
          <h2>7. Je rechten en contact</h2>
          <p>
            Waar de AVG van toepassing is, kun je verzoeken om inzage, correctie, verwijdering of
            beperking van persoonsgegevens, en waar van toepassing bezwaar maken of
            gegevensoverdracht verzoeken. Je kunt ook een klacht indienen bij de Autoriteit
            Persoonsgegevens. De bezoekstatistieken identificeren je niet; individuele bezoeken
            kunnen daardoor niet aan jou worden gekoppeld.
          </p>
          <p>
            Voor privacyvragen en verzoeken kun je mailen naar{" "}
            <a href="mailto:info@klerkai.nl">info@klerkai.nl</a>.
          </p>
        </section>
        <section>
          <h2>8. Vóór de echte dienst start</h2>
          <p>
            Bij het aansluiten van accounts, slimme website-assistenten, contactverzending of betalingen
            moet deze verklaring worden uitgebreid met de daadwerkelijk verwerkte gegevens, doelen,
            grondslagen, ontvangers, bewaartermijnen en eventuele internationale doorgiften. Voor
            klantgesprekken moet ook worden vastgelegd wie verantwoordelijke en verwerker is en
            welke verwerkersafspraken nodig zijn.
          </p>
        </section>
      </article>
    </PublicSupport>
  );
}

export const Page = PrivacyPage;
