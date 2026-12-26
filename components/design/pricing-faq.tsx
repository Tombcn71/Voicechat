"use client";

import { euro, extraBlock, plans, trialDays } from "@/lib/pricing";
import { Link } from "./link";
import { Plus } from "lucide-react";
export function PricingFaq() {
  return (
    <section className="pricing-faq" aria-labelledby="pricing-faq-title">
      <div>
        <span className="eyebrow">GOED OM TE WETEN</span>
        <h2 id="pricing-faq-title">Vragen over de pakketten.</h2>
        <p>
          Heldere antwoorden over de pakketten, de prijzen en het opzeggen.
        </p>
        <Link to="/contact" className="text-link">
          Heb je een andere vraag?
        </Link>
      </div>
      <div className="faq-list">
        <details>
          <summary>
            Wat kost Klerk?
            <Plus size={16} />
          </summary>
          <p>{plans.map((p) => `${p.name} ${euro(p.monthly)}`).join(", ").replace(/, ([^,]*)$/, " en $1")} per maand, exclusief btw. Je kiest het pakket dat bij je past en kunt later wisselen.</p>
        </details>
        <details>
          <summary>
            Zijn de bedragen inclusief btw?
            <Plus size={16} />
          </summary>
          <p>De getoonde prijzen zijn exclusief btw. Op je factuur staan het btw-bedrag en het totaal apart.</p>
        </details>
        <details>
          <summary>
            Hoe werkt jaarlijks betalen?
            <Plus size={16} />
          </summary>
          <p>Bij jaarlijks betalen krijg je twee maanden gratis. {plans.map((p) => `${p.name} is ${euro(p.yearly)} per maand (${euro(p.yearTotal)} per jaar)`).join(", ")}, exclusief btw.</p>
        </details>
        <details>
          <summary>
            Wat telt als een gesprek?
            <Plus size={16} />
          </summary>
          <p>{plans.map((p) => `${p.name} bevat ${p.conversations.toLocaleString("nl-NL")}`).join(", ")} gesprekken per maand. Eén gesprek is één bezoeker die met Klerk in gesprek gaat.</p>
        </details>
        <details>
          <summary>
            Wat gebeurt er als ik mijn limiet bereik?
            <Plus size={16} />
          </summary>
          <p>Je krijgt een melding voordat je je limiet bereikt. Heb je meer nodig, dan koop je extra gesprekken bij ({euro(extraBlock.price)} per {extraBlock.conversations}) of stap je over op een groter pakket.</p>
        </details>
        <details>
          <summary>
            Kan ik eerst proberen, wisselen of opzeggen?
            <Plus size={16} />
          </summary>
          <p>Ja. Je kunt de demo zonder account proberen met je eigen website, je krijgt {trialDays} dagen gratis, en je kunt maandelijks opzeggen of van pakket wisselen.</p>
        </details>
      </div>
    </section>
  );
}
