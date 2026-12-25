import type { Dict, Locale } from "./index";
import { getDictionary } from "./index";

// Landing pages for the other sectors reuse the gestoría page layout; only the words change.
type Page = Dict["gestoria"];
type Spec = {
  title: string;
  desc: string;
  badge: string;
  a: string;
  b: string;
  body: string;
  chatTitle: string;
  chatSub: string;
  greet: string;
  chips: string[];
  convs: [string, string, string][];
  recTitle: string;
  rec: [string, string][];
  solTitle: string;
  sol: [string, string][];
  faqTitle: string;
  faq: [string, string][];
  ctaTitle: string;
};

function build(base: Page, s: Spec): Page {
  return {
    ...base,
    meta: { title: s.title, description: s.desc },
    badge: s.badge,
    titleA: s.a,
    titleB: s.b,
    body: s.body,
    chat: {
      ...base.chat,
      title: s.chatTitle,
      subtitle: s.chatSub,
      greeting: s.greet,
      quickReplies: s.chips,
      conversations: s.convs.map(([question, answer, result]) => ({ question, answer, result })),
    },
    recognize: { title: s.recTitle, items: s.rec.map(([title, text]) => ({ title, text })) },
    solution: { title: s.solTitle, items: s.sol.map(([title, text]) => ({ title, text })) },
    faq: { ...base.faq, title: s.faqTitle, items: s.faq.map(([q, a]) => ({ q, a })) },
    cta: { ...base.cta, title: s.ctaTitle },
  };
}

export type SectorSlug = "gestorias" | "inmobiliarias" | "formacion" | "instaladores";
export const sectorSlugs: SectorSlug[] = ["gestorias", "inmobiliarias", "formacion", "instaladores"];

const nl: Record<Exclude<SectorSlug, "gestorias">, Spec> = {
  inmobiliarias: {
    title: "Klerk AI voor makelaars — beantwoord elke gegadigde direct",
    desc: "Een AI-assistent voor je makelaarskantoor: kent je woningen, beantwoordt vragen, plant bezichtigingen en vangt verkopers op, ook 's avonds.",
    badge: "Makelaars",
    a: "Elke gegadigde krijgt direct antwoord.",
    b: "Eerder dan je concurrent.",
    body: "Wie een huis zoekt, mailt meerdere makelaars en blijft bij degene die het eerst antwoordt. Met Klerk AI beantwoord je vragen over je woningen, plan je bezichtigingen en vang je verkopers op, op elk uur.",
    chatTitle: "De slimme AI-assistent",
    chatSub: "van je makelaarskantoor · Vraag me wat je wilt",
    greet: "Hoi! Ik ben de assistent van het kantoor. Zoek je een woning, wil je verkopen of laten taxeren?",
    chips: ["Ik zoek een woning", "Wat is mijn huis waard?", "Bezichtiging plannen", "Ik wil verkopen"],
    convs: [
      ["Hebben jullie een drie-kamerwoning onder € 400.000?", "Ja, we hebben er een paar. In welke plaats zoek je?", "Contact met budget en plaats"],
      ["Wat is mijn huis waard?", "Daar help ik je mee. Waar staat het en hoe groot is het ongeveer?", "Waardebepaling aangevraagd"],
      ["Kan ik zaterdag de woning aan de Oranjelaan bekijken?", "Zeker. Ik heb ruimte om 11:00 of 12:30. Wat past je?", "Bezichtiging gepland"],
    ],
    recTitle: "Herkenbaar?",
    rec: [
      ["Gegadigden die 's avonds schrijven", "Iemand ziet om 22:00 een woning en stelt een vraag. Niemand antwoordt. De volgende ochtend heeft hij al bij een ander gekeken."],
      ["Steeds dezelfde vragen", "Prijs, kosten, ligging, huisdieren. Je team beantwoordt tientallen keren hetzelfde in plaats van huizen te laten zien."],
      ["Bezichtigingen die moeilijk te plannen zijn", "Heen-en-weer berichten om een tijdstip te prikken. Veel mensen haken af."],
    ],
    solTitle: "Zo lost Klerk AI het op",
    sol: [
      ["Kent je woningen", "Leest je site en antwoordt met de echte gegevens van elke woning: prijs, oppervlakte, plaats en kenmerken."],
      ["Bezichtigingen zonder gedoe", "Stelt vrije tijden voor en zet de bezichtiging klaar, met de gegevens van de gegadigde."],
      ["Vangt ook verkopers op", "Wie wil verkopen of laten taxeren laat zijn gegevens achter en jij krijgt direct een melding."],
    ],
    faqTitle: "Vragen van makelaars",
    faq: [
      ["Kent hij mijn woningen?", "Ja. Hij leest de woningen op je site en antwoordt met hun gegevens. Weet hij iets niet, dan zegt hij dat en vraagt contactgegevens."],
      ["Kan hij bezichtigingen plannen?", "Ja. Hij stelt tijden voor en zet de aanvraag in je overzicht, met naam, telefoon en woning."],
      ["Hoe zet ik hem op mijn site?", "Met één regel code of een plug-in. In 30 minuten aan het werk."],
    ],
    ctaTitle: "Laat je assistent de gegadigden opvangen terwijl jij huizen laat zien",
  },
  formacion: {
    title: "Klerk AI voor business schools en trainingsinstituten — beantwoord bedrijven en professionals direct",
    desc: "Een AI-assistent voor je business school of trainingsinstituut: beantwoordt vragen over programma's, data, kosten en incompany trainingen en neemt aanvragen aan.",
    badge: "Professionele opleidingen",
    a: "Elk bedrijf en elke professional krijgt direct antwoord.",
    b: "En vraagt meteen een plek aan.",
    body: "Wie een opleiding zoekt, vergelijkt programma's en kiest wie het eerst antwoordt. Met Klerk AI beantwoord je vragen over programma's, data, kosten en incompany trainingen en vang je aanvragen en inschrijvingen op, op elk uur.",
    chatTitle: "De slimme AI-assistent",
    chatSub: "van je opleiding · Vraag me wat je wilt",
    greet: "Hoi! Ik ben de assistent van de opleiding. Zoek je een programma voor jezelf of een training voor je team?",
    chips: ["Programma's en data", "Training voor mijn team", "Prijzen", "Adviseur spreken"],
    convs: [
      ["We zoeken een leiderschapstraining voor 12 leidinggevenden.", "Dat kan incompany of bij ons op locatie. Wanneer willen jullie starten?", "Aanvraag voorstel"],
      ["Wat kost het programma projectmanagement?", "De prijs is per deelnemer en hangt af van de editie. Voor hoeveel personen zou het zijn?", "Vraag beantwoord"],
      ["Ik wil naar de infosessie komen.", "Prima. Die is donderdag om 18:30, ter plaatse of online. Wat past je?", "Aanmelding infosessie"],
    ],
    recTitle: "Herkenbaar?",
    rec: [
      ["Bedrijven die informatie vragen en geen antwoord krijgen", "Een HR-manager vraagt 's avonds informatie over een training voor zijn team. Niemand antwoordt en hij vraagt een voorstel aan bij een andere opleider."],
      ["Studieadvies dat steeds hetzelfde antwoordt", "Data, duur, prijs, certificering en toelatingseisen: elke dag dezelfde vragen."],
      ["Vragen buiten kantoortijd", "Professionals zoeken 's avonds en in het weekend informatie, als niemand antwoordt."],
    ],
    solTitle: "Zo lost Klerk AI het op",
    sol: [
      ["Antwoordt met de informatie van je programma's", "Leert van je site en je brochures: inhoud, data, duur, prijs en certificering."],
      ["Aanvragen voor trainingen zonder te bellen", "Bedrijven vragen een incompany training aan met aantal deelnemers en gewenste periode, en jij ziet het in een overzicht."],
      ["Met stem en in meerdere talen", "Praat of typ, in de taal die iemand prefereert."],
    ],
    faqTitle: "Vragen van opleiders en business schools",
    faq: [
      ["Kan hij vragen over programma's, data en prijzen beantwoorden?", "Ja, met de informatie van je site en de documenten die je toevoegt."],
      ["Kan hij aanvragen van bedrijven opvangen?", "Ja: bedrijf, aantal deelnemers, thema en gewenste periode. Je krijgt de volledige aanvraag."],
      ["Hoe zet ik hem op de site van de opleiding?", "Met één regel code of een plug-in. In 30 minuten aan het werk."],
    ],
    ctaTitle: "Laat je assistent bedrijven en professionals opvangen terwijl jij opleidt",
  },
  instaladores: {
    title: "Klerk AI voor installateurs — direct een prijs, storingen met alle gegevens",
    desc: "Een AI-assistent voor je installatiebedrijf: geeft een indicatieprijs, vangt storingen met spoed op en plant afspraken.",
    badge: "Installateurs",
    a: "Elke klant krijgt direct een prijs.",
    b: "En storingen komen binnen met alle gegevens.",
    body: "Wie een storing heeft of een installatie wil, belt meerdere bedrijven en kiest degene die antwoordt. Met Klerk AI geef je een indicatieprijs, vraag je merk, type en spoed uit en plan je de afspraak.",
    chatTitle: "De slimme AI-assistent",
    chatSub: "van je bedrijf · Vraag me wat je wilt",
    greet: "Hoi! Ik ben de assistent van het bedrijf. Heb je een storing of wil je een offerte?",
    chips: ["Mijn cv doet het niet", "Wat kost een airco?", "Zonnepanelen", "Onderhoud inplannen"],
    convs: [
      ["Mijn cv-ketel doet het niet en ik heb geen warm water.", "Vervelend. Welk merk is het en staat er een foutcode op het scherm?", "Spoedmelding gemaakt"],
      ["Wat kost een airco voor mijn woonkamer?", "Dat hangt af van de grootte. Hoeveel m² is de woonkamer ongeveer?", "Indicatieprijs gegeven"],
      ["Ik wil jaarlijks onderhoud aan mijn ketel.", "Prima. Welke dag past je het best voor de controle?", "Afspraak gepland"],
    ],
    recTitle: "Herkenbaar?",
    rec: [
      ["Telefoontjes die je niet kunt opnemen", "Je staat op een klus, op een dak. De klant belt, je neemt niet op en hij belt de volgende."],
      ["Voor niets rijden voor een offerte", "Je gaat langs, meet op, maakt een offerte en de klant heeft al voor een ander gekozen. Uren kwijt."],
      ["Storingen zonder gegevens", "De klant zegt alleen dat het niet werkt. Je gaat erheen zonder merk, type of foutcode."],
    ],
    solTitle: "Zo lost Klerk AI het op",
    sol: [
      ["Direct een indicatieprijs", "Met je eigen tarieven geeft hij een prijs per installatie of dienst. Je krijgt alleen klanten die de prijs al kennen."],
      ["Storingen met alle gegevens", "Vraagt merk, type, foutcode, adres en spoed uit voordat je vertrekt."],
      ["Afspraken ingepland", "De klant kiest een moment en jij krijgt de aanvraag in je overzicht."],
    ],
    faqTitle: "Vragen van installateurs",
    faq: [
      ["Kan hij prijzen geven?", "Ja, met de tarieven van je site of die je toevoegt. Het totaal rekent het systeem uit, geen schatting uit het hoofd."],
      ["En als het een spoedgeval is?", "Hij markeert de aanvraag als spoed en stuurt je direct een mail."],
      ["Hoe zet ik hem op mijn site?", "Met één regel code of een plug-in. In 30 minuten aan het werk."],
    ],
    ctaTitle: "Laat je assistent de klanten opvangen terwijl jij installeert",
  },
};

const specs: Record<Locale, Record<Exclude<SectorSlug, "gestorias">, Spec>> = { nl };

export function getSectorPage(lang: Locale, slug: SectorSlug): Page {
  const base = getDictionary(lang).gestoria;
  if (slug === "gestorias") return base;
  return build(base, specs[lang][slug]);
}

/** Menu entries for the Sectors dropdown. */
export const sectorMenu: Record<Locale, { slug: SectorSlug; name: string; description: string }[]> = {
  nl: [{ slug: "gestorias", name: "Administratiekantoren", description: "Voor administratie- en belastingadviesbureaus" }],
};
