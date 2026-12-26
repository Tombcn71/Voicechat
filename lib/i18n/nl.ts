import { euro, plans, trialDays } from "../pricing";

export const nl = {
  meta: {
    title: "Klerk AI — een AI-assistent voor je website waar klanten tegen kunnen praten",
    description:
      "Zet een slimme AI-assistent op je website. Klanten typen of praten gewoon — en hij boekt afspraken, maakt offertes en stuurt leads door naar je CRM.",
  },
  nav: {
    links: [
      { href: "#workflow", label: "Functies" },
      { href: "#dashboard", label: "Dashboard" },
      { href: "#faq", label: "Vragen" },
    ],
    demo: "Probeer met je site",
    login: "Inloggen",
    cta: "Probeer gratis",
  },
  hero: {
    titleA: "Help meer klanten,",
    titleB: "zonder extra personeel",
    body: "Je slimme AI-assistent beantwoordt vragen, boekt afspraken en maakt offertes — dag en nacht, in meer dan 30 talen.",
    primary: "14 dagen gratis proberen",
    secondary: "Bekijk wat hij doet",
    tryPlaceholder: "Zet je URL erin en zie je demo in seconden",
    tryButton: "Bekijk live demo",
  },
  widget: {
    title: "De slimme AI-assistent",
    subtitle: "Antwoordt direct, plant afspraken, vangt nieuwe klanten op",
    greeting: "Hoi! Ik ben de assistent van Klerk AI. Waarmee kan ik helpen?",
    pill: "Vraag het Klerk",
    other: "Iets anders…",
    placeholder: "Typ of tik op de microfoon…",
    listening: "Ik luister…",
    close: "Sluiten",
    open: "Chat openen",
    send: "Verstuur",
    mic: "Praat tegen de chat",
    fallback:
      "Op jouw website antwoordt Klerk op alles wat op je site staat. Vul bovenaan je website-adres in en zie het zelf.",
    items: [
      {
        question: "Wat doet Klerk voor mijn bedrijf?",
        answer:
          "Klerk beantwoordt vragen van je bezoekers, plant afspraken en vangt aanvragen op, ook 's avonds. Voor wat voor bedrijf zoek je een assistent?",
        result: "Vraag beantwoord",
        choices: ["Administratiekantoor", "Adviesbureau", "Opleidingsinstituut", "Installatiebedrijf"],
      },
      {
        question: "Hoe werkt het?",
        answer:
          "Je geeft je website-adres, Klerk leest je site en staat zo op je website. Zal ik laten zien hoe dat eruitziet?",
        result: "Uitleg gegeven",
        choices: ["Zie het op jouw website", "Wat kost het?", "Welke talen?"],
      },
      {
        question: "Kan ik het eerst proberen?",
        answer:
          "Zeker, gratis en zonder account. Wil je meteen je website invullen?",
        result: "Demo klaar om te proberen",
        choices: ["Zie het op jouw website", "Hoe werkt het?", "Wat kost het?"],
      },
      {
        question: "Wat kost het?",
        answer:
          `Start ${euro(plans[0]!.monthly)}, Groei ${euro(plans[1]!.monthly)} per maand, excl. btw. ${trialDays} dagen gratis. Wil je weten wat erin zit?`,
        result: "Pakketten uitgelegd",
        choices: ["Wat zit er in Groei?", "Kan ik jaarlijks betalen?", "Zie het op jouw website"],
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
    rights: "© 2026 Klerk AI. Alle rechten voorbehouden.",
    links: ["Privacy", "Voorwaarden", "Contact"],
  },
  demo: {
    meta: {
      title: "Probeer Klerk AI met je website — direct een demo",
      description: "Plak het adres van je website en krijg meteen een AI-assistent die je bedrijf al kent.",
    },
    badge: "Live demo",
    title: "Zie hoe het eruitziet op je site",
    subtitle: "Plak het adres van je website en binnen seconden heb je een assistent die je bedrijf al kent.",
    placeholder: "jouwwebsite.nl",
    button: "Maak mijn demo",
    hint: "We lezen alleen de openbare informatie van je site.",
    steps: ["Je website lezen…", "Je diensten leren kennen…", "Je assistent voorbereiden…"],
    errors: {
      invalid: "Dat adres lijkt niet te kloppen. Probeer iets als jouwwebsite.nl",
      fetch: "Ik kon die website niet lezen. Controleer het adres en probeer het opnieuw.",
      rate: "Te veel demo's achter elkaar. Wacht even en probeer het opnieuw.",
      server: "Er ging iets mis bij het maken van de demo. Probeer het nog eens.",
    },
    chat: {
      pill: "Vraag het {name}",
      other: "Iets anders…",
      pillPrice: "Vraag het Klerk",
      titlePrefix: "Slimme assistent",
      subtitle: "Demo · Vraag maar raak",
      ask: "Vraag me wat je wilt…",
      placeholder: "Typ of tik op de microfoon…",
      listening: "Ik luister…",
      send: "Verstuur",
      mic: "Praat tegen de chat",
      micTip: "Tik op de microfoon en vertel het me gewoon.",
      close: "Sluiten",
      open: "Chat openen",
      error: "Ik kan nu niet antwoorden. Probeer het over even nog eens.",
    },
  },
  sectors: {
    label: "Sectoren",
    items: [{ slug: "administratiekantoren", name: "Administratiekantoren", description: "Voor administratie- en belastingadviesbureaus" }],
  },
  gestoria: {
    meta: {
      title: "Klerk AI voor administratiekantoren — beantwoord klanten direct, in hun eigen taal",
      description:
        "Een AI-assistent voor je administratiekantoor: hij noemt je pakketten en prijzen, beantwoordt vragen in elke taal, plant kennismakingen in en vangt nieuwe klanten op, dag en nacht.",
    },
    badge: "Administratiekantoren",
    titleA: "Je klanten krijgen direct antwoord.",
    titleB: "Ook om 22:00, in hun eigen taal.",
    body: "Ondernemers zoeken een administratiekantoor 's avonds en in het weekend. Als je niet antwoordt, vragen ze het aan het volgende kantoor. Met Klerk AI noemt je assistent je pakketten en prijzen, beantwoordt hij vragen in het Nederlands, Turks, Pools of een andere taal, en plant hij een kennismaking in.",
    primary: "14 dagen gratis proberen",
    secondary: "Praat met de assistent",
    bullets: ["Geen creditcard nodig", "Live in 30 minuten", "Altijd opzegbaar"],
    chat: {
      title: "De slimme AI-assistent",
      subtitle: "van je administratiekantoor · Vraag me wat je wilt",
      greeting: "Hoi! Ik ben de assistent van het kantoor. Waarmee kan ik helpen?",
      quickReplies: ["Wat kost een pakket?", "Starten als zzp'er", "Btw-aangifte", "Plan een kennismaking"],
      placeholder: "Typ of tik op de microfoon…",
      conversations: [
        {
          question: "Wat kost het als zzp'er om mijn boekhouding bij jullie te laten doen?",
          answer: "Dat hangt af van je bedrijfsvorm. Voor een eenmanszaak starten de pakketten vanaf € 89 per maand. Wat voor onderneming heb je?",
          result: "Pakketprijs gegeven",
        },
        {
          question: "Ik wil beginnen als zelfstandige. Kunnen jullie helpen?",
          answer: "Zeker. We regelen de inschrijving en je administratie. Op welke dag wil je kennismaken, dan plan ik het in?",
          result: "Kennismaking ingepland",
        },
        {
          question: "Merhaba, vergi beyannamemi yapabilir misiniz?",
          answer: "Evet, elbette. Belastingaangifte kunnen we doen. Hangi tür şirketiniz var: eenmanszaak, VOF of BV?",
          result: "Vraag beantwoord in het Turks",
        },
        {
          question: "Kunnen jullie ook de salarisadministratie doen?",
          answer: "Ja. Hoeveel medewerkers heb je? Dan noem ik de prijs per loonstrook.",
          result: "Aanvraag voor offerte",
        },
      ],
    },
    recognize: {
      title: "Herken je dit?",
      items: [
        {
          title: "Aanvragen die buiten kantooruren wegvallen",
          text: "Een starter zoekt om 21:30 een administratiekantoor en heeft een vraag. Niemand antwoordt. De volgende ochtend heeft hij al contact met een ander kantoor.",
        },
        {
          title: "Dezelfde vragen, elke dag",
          text: "Wat kost een pakket, wat zit erin, hoe lang zit ik vast, kunnen jullie mijn btw doen. Je team beantwoordt dezelfde dingen tientallen keren per week.",
        },
        {
          title: "Klanten die je taal niet spreken",
          text: "Veel ondernemers voelen zich het prettigst in hun eigen taal. Een Turkse of Poolse ondernemer die geen antwoord in zijn taal krijgt, zoekt verder.",
        },
      ],
    },
    solution: {
      title: "Zo lost Klerk AI het op",
      items: [
        {
          title: "Kent je pakketten en prijzen",
          text: "De assistent leest je website en noemt de prijs per pakket en per bedrijfsvorm, zoals eenmanszaak, VOF of BV. Jij hoeft niets in te vullen.",
        },
        {
          title: "Spreekt de taal van je klant",
          text: "Hij antwoordt in het Nederlands, Turks, Pools of een andere taal, op basis van wat de ondernemer schrijft of zegt.",
        },
        {
          title: "Kennismakingen en aanvragen, dag en nacht",
          text: "Hij plant een kennismaking in of neemt een aanvraag op, en jij krijgt direct een mail met naam, telefoonnummer en wat de ondernemer zoekt.",
        },
      ],
    },
    faq: {
      eyebrow: "Veelgestelde vragen",
      title: "Vragen van administratiekantoren",
      items: [
        {
          q: "Weet hij mijn pakketten en prijzen?",
          a: "Ja. Hij leest je website uit, inclusief je tarieven en pakketten. Staat er iets niet of verkeerd, dan kun je het in je dashboard aanvullen.",
        },
        {
          q: "Kan hij ook andere talen?",
          a: "Ja. Hij antwoordt in de taal waarin de ondernemer schrijft, zoals Turks of Pools.",
        },
        {
          q: "Wat gebeurt er met een aanvraag?",
          a: "Je krijgt direct een mail met de gegevens van de ondernemer en wat hij vroeg, en je ziet het ook in je dashboard.",
        },
        {
          q: "Hoe zet ik het op mijn website?",
          a: "Met één regel code die je op je site plakt, of met een plug-in voor WordPress. Geen technische kennis nodig.",
        },
        {
          q: "Hoe zit het met gegevensbescherming?",
          a: "Gegevens staan op servers in de EU en worden alleen gebruikt om namens jouw kantoor te antwoorden, nooit om openbare modellen te trainen.",
        },
      ],
    },
    cta: {
      title: "Laat je assistent klanten ontvangen terwijl jij adviseert",
      body: "Binnen minuten aan de slag. 14 dagen gratis, geen creditcard nodig.",
      button: "Start gratis proefperiode",
    },
  },
};

export type Dict = typeof nl;
