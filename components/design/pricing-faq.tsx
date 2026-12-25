"use client";

import { Link } from "./link";
import { Plus } from "lucide-react";
export function PricingFaq() {
  return (
    <section className="pricing-faq" aria-labelledby="pricing-faq-title">
      <div>
        <span className="eyebrow">GOED OM TE WETEN</span>
        <h2 id="pricing-faq-title">Vragen over de pakketten.</h2>
        <p>
          Heldere antwoorden bij dit klikbare ontwerp. Definitieve abonnementsafspraken volgen vóór
          de echte start.
        </p>
        <Link to="/contact" className="text-link">
          Heb je een andere vraag?
        </Link>
      </div>
      <div className="faq-list">
        <details>
          <summary>
            Zijn dit de definitieve prijzen?
            <Plus size={16} />
          </summary>
          <p>
            Nee. Start, Groei en Team bevatten verzonnen voorbeeldprijzen en limieten. Een pakket
            kiezen sluit geen abonnement af en er wordt niets afgeschreven.
          </p>
        </details>
        <details>
          <summary>
            Zijn de bedragen inclusief btw?
            <Plus size={16} />
          </summary>
          <p>
            De getoonde voorbeeldprijzen zijn exclusief btw. De voorbeeldbetaling laat het
            btw-bedrag en totaal apart zien.
          </p>
        </details>
        <details>
          <summary>
            Hoe werkt jaarlijks betalen?
            <Plus size={16} />
          </summary>
          <p>
            Bij jaarlijks betalen tonen we het maandbedrag ter vergelijking. Start is €24 per maand
            (€288 per jaar), Groei €66 (€792 per jaar) en Team €124 (€1.488 per jaar), exclusief
            btw. De voorbeeldbetaling toont het jaarbedrag.
          </p>
        </details>
        <details>
          <summary>
            Wat telt als een gesprek?
            <Plus size={16} />
          </summary>
          <p>
            De pakketten tonen 500, 2.000 en 5.000 gesprekken per maand als voorbeeldlimieten. Wat
            precies als één gesprek telt en wanneer een nieuwe telling begint, moet nog worden
            vastgesteld.
          </p>
        </details>
        <details>
          <summary>
            Wat gebeurt er als ik mijn limiet bereik?
            <Plus size={16} />
          </summary>
          <p>
            Dit ontwerp brengt geen extra kosten in rekening en blokkeert geen echte assistent. Voor
            de werkende dienst moeten waarschuwingen, eventuele extra kosten en mogelijkheden om te
            upgraden nog worden bepaald.
          </p>
        </details>
        <details>
          <summary>
            Kan ik eerst proberen, wisselen of opzeggen?
            <Plus size={16} />
          </summary>
          <p>
            Je kunt de URL-demo zonder account bekijken en tussen de voorbeeldpakketten klikken. De
            14 dagen proefperiode, wisselen en maandelijkse opzegbaarheid zijn ontwerpvoorstellen.
            Definitieve looptijden en opzegafspraken volgen in de voorwaarden.
          </p>
        </details>
      </div>
    </section>
  );
}
