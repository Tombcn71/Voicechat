"use client";

import { Link } from "@/components/design/link";
import { PublicSupport, supportHead } from "@/components/design/public-support";
function TermsPage() {
  return (
    <PublicSupport
      title="Algemene voorwaarden"
      intro="Een helder uitgangspunt voor het gebruik van Klerk. Deze voorwaarden zijn nog een concept, geen definitieve abonnementsafspraken."
      legal
    >
      <article className="legal-copy">
        <section>
          <h2>1. Aanbieder en toepasselijkheid</h2>
          <p>
            Klerk AI is een slimme digitale website-assistent voor zakelijke klanten. De juridische naam
            van de aanbieder, vestigingsadres en KvK-nummer moeten nog worden ingevuld. Het
            contactadres is info@klerkai.nl. Dit concept moet vóór het aangaan van echte
            overeenkomsten worden afgestemd op de dienst en beschikbaar worden gesteld aan klanten.
          </p>
        </section>
        <section>
          <h2>2. Huidig ontwerp en totstandkoming</h2>
          <p>
            Deze website is een klikbaar prototype. Aanmelden, een pakket kiezen of een
            voorbeeldbetaling bevestigen maakt geen echt account aan, veroorzaakt geen afschrijving
            en sluit geen abonnement af. De getoonde prijzen, limieten en gesprekken zijn
            voorbeelden.
          </p>
          <p>
            Voor de toekomstige dienst moeten de bestelprocedure, bevestiging, ingangsdatum en
            toepasselijke afspraken nog worden vastgesteld.
          </p>
        </section>
        <section>
          <h2>3. De dienstverlening</h2>
          <p>
            Klerk is bedoeld om websitebezoekers te helpen met informatie en aanvragen, op basis van
            door de klant beschikbaar gestelde inhoud. Welke functies, ondersteuning en koppelingen
            daadwerkelijk worden geleverd, moet worden vastgelegd in het gekozen abonnement of de
            overeenkomst.
          </p>
          <p>
            Antwoorden van een AI-assistent kunnen onjuist of onvolledig zijn. De assistent vervangt
            geen persoonlijk fiscaal, financieel, juridisch of ander specialistisch advies.
            Belangrijke antwoorden en toezeggingen vragen menselijke controle.
          </p>
        </section>
        <section>
          <h2>4. Verantwoordelijkheden van de klant</h2>
          <p>
            De klant zorgt voor juiste, actuele informatie en de benodigde rechten op aangeleverde
            inhoud. De klant bepaalt welke taken de assistent mag uitvoeren en hoe aanvragen worden
            opgevolgd. Vertrouwelijke of bijzondere persoonsgegevens horen niet zonder passende
            afspraken en maatregelen in de assistent.
          </p>
          <p>
            Gebruik voor onrechtmatige inhoud, misleiding, spam of inbreuk op rechten van anderen is
            niet toegestaan.
          </p>
        </section>
        <section>
          <h2>5. Prijzen, betaling en limieten</h2>
          <p>
            De <Link to="/prijzen">prijzenpagina</Link> bevat uitsluitend voorbeeldprijzen,
            exclusief btw. Voor commercieel gebruik moeten de definitieve prijzen, betaaltermijnen,
            facturatie, gesprekstelling en gevolgen van overschrijding worden vastgelegd.
            Jaarprijzen worden in dit ontwerp als een maandbedrag bij jaarlijkse betaling getoond.
          </p>
        </section>
        <section>
          <h2>6. Looptijd, proefperiode en opzegging</h2>
          <p>
            Proefperiode, looptijd, verlenging, opzegtermijn, restitutie en eventuele
            prijswijzigingen moeten vóór de echte start worden bevestigd. De proefperiode en
            maandelijkse opzegbaarheid op deze voorbeeldsite zijn nog geen bindende
            abonnementsvoorwaarden.
          </p>
        </section>
        <section>
          <h2>7. Privacy en klantgegevens</h2>
          <p>
            De <Link to="/privacy">privacyverklaring</Link> beschrijft de huidige voorbeeldsite.
            Voor verwerking van gegevens uit klantwebsites moeten verantwoordelijkheden,
            beveiliging, bewaartermijnen, export en verwijdering worden vastgelegd, zo nodig in een
            verwerkersovereenkomst.
          </p>
        </section>
        <section>
          <h2>8. Intellectueel eigendom</h2>
          <p>
            De klant behoudt de rechten op eigen aangeleverde inhoud. Voor de echte dienst moet
            worden vastgelegd welke gebruiksrechten nodig zijn om die inhoud te verwerken en hoe het
            gebruiksrecht op Klerk wordt verleend. Dit concept draagt geen eigendomsrechten over.
          </p>
        </section>
        <section>
          <h2>9. Beschikbaarheid en aansprakelijkheid</h2>
          <p>
            Dit prototype geeft geen beschikbaarheids- of resultaatgarantie. Voor de echte dienst
            moeten afspraken over onderhoud, storingen, ondersteuning, overmacht en
            aansprakelijkheid worden uitgewerkt. In dit concept zijn geen aansprakelijkheidsbedragen
            of uitsluitingen vastgesteld.
          </p>
        </section>
        <section>
          <h2>10. Vragen, wijzigingen en geschillen</h2>
          <p>
            Zie de <Link to="/contact">contactpagina</Link> voor de contactstatus. De
            klachtenprocedure, aankondiging van wijzigingen, het toepasselijke recht en de bevoegde
            rechter moeten in de definitieve voorwaarden worden vastgesteld. Dwingende wettelijke
            rechten blijven van toepassing.
          </p>
        </section>
      </article>
    </PublicSupport>
  );
}

export const Page = TermsPage;
