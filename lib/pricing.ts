/**
 * The plans and prices of Klerk AI. One source: the pricing page, the FAQ, the chat widget's answers and
 * what the assistant knows about prices all read from here. Change a number here and it changes everywhere.
 * Prices are per month, excluding VAT. Paying yearly = 10 months for 12.
 */
export type Plan = {
  name: "Start" | "Groei";
  monthly: number;
  /** Per month, when paying yearly (two months free). */
  yearly: number;
  /** Total per year when paying yearly. */
  yearTotal: number;
  conversations: number;
  desc: string;
  perks: string[];
};

const nl = (n: number) => n.toLocaleString("nl-NL");

/** Everything in Klerk is in every plan. The plans only differ in the number of conversations per month. */
const included = ["Je website als kennis", "Vragen beantwoorden en leads opvangen", "Afspraken en offertes", "Spraakgesprekken"];

const make = (name: Plan["name"], monthly: number, conversations: number, desc: string): Plan => ({
  name,
  monthly,
  yearly: Math.round((monthly * 10) / 12),
  yearTotal: monthly * 10,
  conversations,
  desc,
  perks: [`${nl(conversations)} gesprekken per maand`, ...included],
});

export const plans: Plan[] = [
  make("Start", 99, 200, "Een slimme eerste stap."),
  make("Groei", 149, 500, "Meer ruimte voor je kantoor."),
];

/** Extra conversations beyond the plan: the price of a block of 50. */
export const extraBlock = { price: 15, conversations: 50 };
export const trialDays = 14;

export const euro = (n: number) => `€${nl(n)}`;

/** Plain sentence for the assistant's knowledge. */
export function pricingKnowledge(): string {
  const lines = plans.map(
    (p) =>
      `${p.name}: ${euro(p.monthly)} per maand (${euro(p.yearly)} per maand bij jaarlijks betalen, ${euro(p.yearTotal)} per jaar), ${nl(p.conversations)} gesprekken per maand.`,
  );
  return (
    `Prijzen van Klerk AI (exclusief btw): ${lines.join(" ")} ` +
    `In elk pakket zit alles: de website als kennis, vragen beantwoorden, leads opvangen, afspraken, offertes en spraakgesprekken. Het verschil is alleen het aantal gesprekken. Jaarlijks betalen = 2 maanden gratis. ${trialDays} dagen gratis proberen, daarna maandelijks opzegbaar. ` +
    `Extra gesprekken: ${euro(extraBlock.price)} per ${extraBlock.conversations} gesprekken.`
  );
}
