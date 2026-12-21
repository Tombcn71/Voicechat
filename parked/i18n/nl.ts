import type { Dict } from "./en";

export const nl: Dict = {
  meta: {
    title: "Voicechat — AI-assistent voor je website waar klanten tegen kunnen praten",
    description:
      "Zet een slimme AI-assistent op je website. Klanten typen of praten gewoon — en hij boekt afspraken, maakt offertes en stuurt leads door naar je CRM.",
  },
  nav: {
    links: [
      { href: "#workflow", label: "Wat hij doet" },
      { href: "#voice", label: "Spraak" },
      { href: "#dashboard", label: "Dashboard" },
      { href: "#faq", label: "Veelgestelde vragen" },
    ],
    login: "Inloggen",
    cta: "Probeer gratis",
  },
  hero: {
    badge: "Nieuw: praat met je chat — spraak ingebouwd",
    titleA: "Help meer klanten,",
    titleB: "zonder extra personeel",
    body: "Je slimme AI-assistent beantwoordt vragen, boekt afspraken en maakt offertes — dag en nacht. Klanten typen of praten gewoon in de chat.",
    primary: "14 dagen gratis proberen",
    secondary: "Bekijk wat hij doet",
    bullets: ["Geen creditcard nodig", "Live in 30 minuten", "Altijd opzegbaar"],
  },
  widget: {
    title: "De slimme AI-assistent",
    subtitle: "van Voicechat · Vraag maar raak",
    greeting:
      "Hoi! Ik ben de slimme AI-assistent van Voicechat. Ik leg uit hoe het werkt, beantwoord je vragen of plan een demo voor je in. Typ een bericht, of tik op de microfoon en praat gewoon tegen me.",
    pill: "Hulp nodig?",
    placeholder: "Typ of tik op de microfoon…",
    listening: "Ik luister…",
    close: "Sluiten",
    open: "Chat openen",
    send: "Verstuur",
    mic: "Praat tegen de chat",
    fallback:
      "Dit is een demo, dus ik antwoord hier met vaste voorbeelden. Op jouw website antwoordt de assistent op alles wat er op jouw site staat. Wil je een demo met jouw eigen informatie?",
    items: [
      {
        question: "Wat kan mijn klant ermee?",
        answer: "Je klant kan offertes aanvragen, afspraken maken, informatie opvragen en dingen bestellen — gewoon in de chat, getypt of gesproken.",
        result: "Vraag beantwoord",
      },
      {
        question: "Offerte aanvragen?",
        answer: "Ja! Ik vraag naar de wensen, reken de prijs uit en stuur de offerte meteen naar je klant.",
        result: "Offerte gemaakt",
      },
      {
        question: "Afspraak maken?",
        answer: "Dat kan ook. Ik kijk in jouw agenda, stel een vrij moment voor en boek het direct in.",
        result: "Afspraak ingepland",
      },
      {
        question: "Demo aanvragen",
        answer: "Zeker! Geef me je website, dan maak ik een demo met jouw eigen informatie. Wat is je e-mailadres?",
        result: "Demo aangevraagd",
      },
    ],
  },
  workflow: {
    eyebrow: "Wat je assistent regelt",
    title: "Je assistent geeft niet alleen antwoord. Hij regelt het.",
    tasks: [
      "Afspraken in de agenda zetten",
      "Bezichtigingen, bezoeken en lessen boeken",
      "Offertes maken en versturen",
      "“Waar is mijn bestelling?” beantwoorden",
      "Reserveringen aannemen",
      "Leads doorsturen naar je CRM",
    ],
    cardLabel: "Workflow",
    cardTitle: "Een afspraak in de agenda zetten",
    when: "Wanneer",
    whenText: "iemand een afspraak wil",
    steps: [
      { title: "Beschikbaarheid checken", text: "Werktijden en buffers uit je agenda." },
      { title: "Een tijdstip voorstellen", text: "Alleen momenten die echt vrij zijn." },
      { title: "Inboeken", text: "In je agenda, plus een uitnodiging als de klant een e-mailadres achterliet." },
    ],
    footer:
      "Niemand beschikbaar? Dan noteert je assistent de gegevens van de klant voor opvolging. Eén keer instellen — hij werkt dag en nacht.",
  },
  voice: {
    eyebrow: "Spraak",
    title: "Klanten kunnen gewoon tegen je chat praten.",
    body: "Zet spraak aan en bezoekers praten rechtstreeks in het chatvenster — geen app en geen extra apparatuur. Makkelijker dan typen, en net zo slim.",
    points: [
      { title: "Lagere drempel", text: "Praten is makkelijker dan typen — zeker op mobiel." },
      { title: "Direct antwoord", text: "Een natuurlijk gesprek met reactietijden onder de seconde." },
      { title: "Werkt overal", text: "Elke moderne browser, op computer of mobiel. Geen app, geen installatie." },
    ],
  },
  dashboard: {
    eyebrow: "In de app",
    title: "Dit zie je als je inlogt",
    description:
      "Volg je assistent vanuit één dashboard: wat er binnenkwam, wat hij heeft opgeleverd en waar je aandacht nodig is.",
    nav: ["Inbox", "Dashboard", "Assistent", "Rapporten", "Helpcentrum"],
    greeting: "Goedemiddag",
    ready: "Mia staat voor je klaar.",
    live: "NU LIVE",
    channelActive: "Kanaal website actief",
    periods: ["24 uur", "7 dagen", "30 dagen"],
    conversations: "Gesprekken",
    goals: "Doelen bereikt",
    goalsHint: "Afspraken, offertes en leads afgehandeld",
    liveNow: "Nu live",
    activeConversations: "actieve gesprekken",
    vsPrevious: "t.o.v. vorige periode",
    channel: "Kanaal",
    channelStatus: "Kanaalstatus",
    manage: "Kanaal beheren",
    website: "Website",
    handling: "Gesprekken afhandelen",
    active: "ACTIEF",
    conversationsLower: "gesprekken",
    recent: [
      { text: "Kan ik mijn afspraak naar vrijdag verzetten?", result: "Afspraak verzet" },
      { text: "Ik wil een offerte voor 12 ramen", result: "Offerte gemaakt" },
      { text: "Waar is mijn bestelling 20417?", result: "Bestelstatus opgezocht" },
    ],
  },
  how: {
    eyebrow: "Zo werkt het",
    title: "In drie stappen live",
    steps: [
      { title: "Koppel je content", description: "Plak je website-URL of upload documenten. Je assistent leert binnen minuten." },
      { title: "Kies karakter en vaardigheden", description: "Kies een stem en toon, en zet vaardigheden aan zoals offertes, afspraken of leadverzameling." },
      { title: "Plaats één regel code", description: "Zet de widget op je site. Bezoekers kunnen meteen chatten of praten." },
    ],
  },
  faq: {
    eyebrow: "Veelgestelde vragen",
    title: "Vragen? Wij hebben antwoorden.",
    items: [
      {
        q: "Hoe werkt de spraakfunctie?",
        a: "Je chatwidget krijgt een microfoonknop. Bezoekers tikken erop, praten gewoon, en de assistent antwoordt hardop terwijl de tekst ook zichtbaar is. Het werkt in elke moderne browser — niets te installeren.",
      },
      {
        q: "Kan de assistent echt offertes maken?",
        a: "Ja. Bij een eigen assistent bepaal jij de producten, prijsregels en het offertesjabloon. De assistent stelt de juiste vragen, rekent de prijs uit en stuurt een offerte klaar voor akkoord per e-mail of naar je CRM.",
      },
      {
        q: "Welke talen worden ondersteund?",
        a: "Meer dan 30 talen, waaronder Nederlands, Engels, Duits, Frans, Spaans en Pools. De assistent herkent de taal van de bezoeker en antwoordt in diezelfde taal.",
      },
      {
        q: "Wat gebeurt er als de assistent het antwoord niet weet?",
        a: "Dat zegt hij eerlijk, en hij kan het gesprek overdragen aan een medewerker — door contactgegevens op te vragen of je team te waarschuwen via e-mail of Slack.",
      },
      { q: "Is er een gratis proefperiode?", a: "Elk betaald abonnement start met 14 dagen gratis proberen. Geen creditcard nodig." },
      {
        q: "Waar worden mijn gegevens opgeslagen?",
        a: "Op servers in de EU. Je content wordt alleen gebruikt om vragen te beantwoorden voor je eigen assistenten en nooit om openbare modellen te trainen.",
      },
    ],
  },
  cta: {
    title: "Laat je slimme AI-assistent het routinewerk overnemen",
    body: "Start je eerste assistent in minuten. 14 dagen gratis, geen creditcard nodig.",
    button: "Start gratis proefperiode",
  },
  footer: {
    tagline: "AI-assistent voor je website, waar klanten tegen kunnen praten.",
    rights: "© 2026 Voicechat. Alle rechten voorbehouden.",
    links: ["Privacy", "Voorwaarden", "Contact"],
  },
};
