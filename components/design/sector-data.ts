export const sectorPages = {
  administratiekantoren: {
    name: "Administratiekantoren",
    title: "Meer aandacht voor je klanten.",
    emphasis: "Je website helpt alvast mee.",
    description:
      "Van vragen over je dienstverlening tot een eerste kennismaking. Klerk helpt bezoekers op je website, terwijl jij aandacht hebt voor hun administratie.",
    question: "Welke documenten neem ik mee voor een kennismaking?",
    answer:
      "Op deze website vragen we je om een korte omschrijving van je bedrijf en je huidige administratiepakket. De adviseur bespreekt met je wat verder nodig is. Zal ik je helpen een kennismaking aan te vragen?",
    examples: [
      [
        "Duidelijkheid over documenten",
        "Laat bezoekers zien welke informatie ze volgens jouw werkwijze moeten voorbereiden.",
      ],
      [
        "Een passende kennismaking",
        "Verzamel bedrijfsnaam, contactgegevens en de hulpvraag voor een eerste gesprek.",
      ],
      [
        "Je diensten toegelicht",
        "Beantwoord vragen over boekhouding, salarisadministratie en de manier waarop jouw kantoor werkt.",
      ],
    ],
    intake: [
      { from: "klerk", text: "Hoi, ik ben Klerk, de slimme assistent van dit kantoor. Ik help je met vragen over administratie en plan een kennismaking. Wat kan ik voor je doen?" },
      { from: "visitor", text: "Hoi, ik ben net een eenmanszaak gestart. Kunnen jullie mijn administratie doen?" },
      { from: "klerk", text: "Gefeliciteerd met je start! Daar helpt het kantoor graag bij. Zodat ik je goed kan doorverbinden heb ik een paar korte vragen. Wat voor werk doe je?" },
      { from: "visitor", text: "Ik ben grafisch ontwerper." },
      { from: "klerk", text: "Dank je. Wat wil je het liefst uitbesteden: de boekhouding, de btw-aangifte of allebei?" },
      { from: "visitor", text: "Boekhouding en btw." },
      { from: "klerk", text: "Dan plan ik graag een kennismaking met een adviseur. Op welke naam zet ik de aanvraag, en wat is je e-mailadres of telefoonnummer?" },
      { from: "visitor", text: "Mark de Vries, mark.devries@gmail.com" },
      { from: "klerk", text: "Bedankt Mark! Ik heb je aanvraag doorgegeven. Het kantoor neemt snel contact met je op om een moment voor de kennismaking af te spreken." },
    ],
    lead: {
      title: "Nieuwe kennismakingsaanvraag",
      rows: [
        ["Naam", "Mark de Vries"],
        ["Onderneming", "Eenmanszaak · grafisch ontwerper"],
        ["Hulpvraag", "Boekhouding en btw"],
        ["Contact", "mark.devries@gmail.com"],
      ],
      status: "Doorgegeven aan het kantoor",
    },
    boundary:
      "Klerk geeft uitleg vanuit jouw informatie. Persoonlijk fiscaal of financieel advies blijft bij jouw medewerkers.",
  },
  adviesbureaus: {
    name: "Adviesbureaus",
    title: "Laat je expertise het werk doen.",
    emphasis: "Klerk vangt de eerste vragen op.",
    description:
      "Voor organisatie-, bedrijfs- en HR-advies. Help websitebezoekers begrijpen wat je doet en begeleid hen naar een kennismakingsaanvraag.",
    question: "Kunnen jullie helpen bij het verbeteren van onze werkprocessen?",
    answer:
      "Het bureau biedt procesadvies aan. Tijdens een kennismaking bespreekt een adviseur de situatie en jullie doelen. Wil je je vraag en contactgegevens achterlaten?",
    examples: [
      [
        "Je expertise begrijpelijk",
        "Leg diensten en trajecten uit met de informatie die jouw bureau beschikbaar stelt.",
      ],
      [
        "Een goed voorbereid gesprek",
        "Verzamel de uitdaging, het type organisatie en de contactgegevens van een geïnteresseerde bezoeker.",
      ],
      [
        "Van interesse naar aanvraag",
        "Help bezoekers een kennismaking of voorstel aan te vragen, zonder direct een oplossing te beloven.",
      ],
    ],
    intake: [
      { from: "klerk", text: "Hoi, ik ben Klerk, de slimme assistent van dit adviesbureau. Ik beantwoord je vragen en regel een eerste gesprek met een adviseur. Waar kan ik je mee helpen?" },
      { from: "visitor", text: "Hallo, we willen onze werkprocessen verbeteren. Kunnen jullie ons helpen?" },
      { from: "klerk", text: "Dat bespreekt een adviseur graag met je. Zodat het gesprek goed voorbereid is, heb ik een paar vragen. Wat voor organisatie hebben jullie?" },
      { from: "visitor", text: "Een technisch installatiebedrijf met zestig medewerkers." },
      { from: "klerk", text: "Duidelijk. Waar lopen jullie nu het meest tegenaan?" },
      { from: "visitor", text: "Planning en overdracht tussen afdelingen gaan vaak mis." },
      { from: "klerk", text: "Dank je. Op welke naam zet ik de aanvraag, en wat is je e-mailadres of telefoonnummer?" },
      { from: "visitor", text: "Sanne Bakker, sanne.bakker@outlook.com" },
      { from: "klerk", text: "Bedankt Sanne! Ik heb je vraag doorgegeven. Een adviseur neemt snel contact met je op en gaat graag met je aan de slag om jullie processen soepeler te laten lopen." },
    ],
    lead: {
      title: "Nieuwe kennismakingsaanvraag",
      rows: [
        ["Naam", "Sanne Bakker"],
        ["Organisatie", "Installatiebedrijf · 60 medewerkers"],
        ["Uitdaging", "Planning en overdracht tussen afdelingen"],
        ["Contact", "sanne.bakker@outlook.com"],
      ],
      status: "Doorgegeven aan een adviseur",
    },
    boundary:
      "Klerk maakt je dienstverlening toegankelijk. De analyse, het advies en de uiteindelijke offerte blijven bij jouw adviseurs.",
  },
  opleidingsinstituten: {
    name: "Opleidingsinstituten",
    title: "Help bezoekers hun volgende stap kiezen.",
    emphasis: "Ook buiten de lesuren.",
    description:
      "Geef toekomstige cursisten en werkgevers duidelijkheid over je opleidingen. Klerk beantwoordt eerste vragen en helpt een informatie- of inschrijvingsaanvraag voorbereiden.",
    question: "Kan ik deze opleiding combineren met mijn werk?",
    answer:
      "Je kunt kiezen voor een deeltijdopleiding met avondlessen. De opleidingsadviseur kan met je bespreken welke vorm past. Voor welke opleiding wil je meer informatie?",
    examples: [
      [
        "Opleidingen uitgelegd",
        "Beantwoord vragen over lesvormen, duur en toelating op basis van jouw opleidingsinformatie.",
      ],
      [
        "Van oriëntatie naar contact",
        "Verzamel de gewenste opleiding en contactgegevens voor een gesprek met een opleidingsadviseur.",
      ],
      [
        "Ook voor bedrijfstrainingen",
        "Laat werkgevers hun leerdoel en groepsgrootte doorgeven voor een gerichte aanvraag.",
      ],
    ],
    intake: [
      { from: "klerk", text: "Hoi, ik ben Klerk, de slimme assistent van dit opleidingsinstituut. Ik help je kiezen en regel je aanmelding. Waar ben je naar op zoek?" },
      { from: "visitor", text: "Ik wil graag meer weten over de opleiding projectmanagement. Kan ik die combineren met mijn werk?" },
      { from: "klerk", text: "Goed dat je het vraagt. De opleidingsadviseur bespreekt met je welke vorm past. Om je goed te kunnen helpen heb ik een paar vragen. Hoeveel uur werk je per week?" },
      { from: "visitor", text: "Ik werk fulltime, dus het liefst in de avond." },
      { from: "klerk", text: "Duidelijk. Wil je een opleiding voor jezelf, of zoek je een training voor je team?" },
      { from: "visitor", text: "Voor mezelf." },
      { from: "klerk", text: "Op welke naam zet ik de aanvraag, en wat is je e-mailadres of telefoonnummer?" },
      { from: "visitor", text: "Ahmed Yilmaz, ahmed.yilmaz@gmail.com" },
      { from: "klerk", text: "Bedankt Ahmed! Ik heb je aanvraag doorgegeven. De opleidingsadviseur neemt snel contact met je op en vertelt je alles over de avondlessen en jouw mogelijkheden." },
    ],
    lead: {
      title: "Nieuwe informatieaanvraag",
      rows: [
        ["Naam", "Ahmed Yilmaz"],
        ["Opleiding", "Projectmanagement"],
        ["Voorkeur", "Avondlessen naast fulltime werk"],
        ["Contact", "ahmed.yilmaz@gmail.com"],
      ],
      status: "Doorgegeven aan de opleidingsadviseur",
    },
    boundary:
      "Klerk helpt bij de oriëntatie. Je instituut bevestigt toelating, actuele beschikbaarheid en de definitieve inschrijving.",
  },
  installatiebedrijven: {
    name: "Installatiebedrijven",
    title: "Meer installaties aangevraagd.",
    emphasis: "Ook als je op het dak staat.",
    description:
      "Bezoekers die een warmtepomp, airco, zonnepanelen of badkamer willen laten installeren, krijgen direct antwoord. Klerk verzamelt wat jouw team nodig heeft voor een goede offerte en plant een opname, ook 's avonds en in het weekend.",
    question: "Ik wil graag een offerte voor een warmtepomp.",
    answer:
      "Mooi, daar helpen we je graag bij. Wat voor woning heb je en uit welk bouwjaar? Dan kan het bedrijf een goede offerte maken.",
    examples: [
      ["Offerteaanvragen goed voorbereid", "Verzamel type woning, bouwjaar, huidige verwarming en postcode, zodat je een offerte kunt maken zonder terug te bellen."],
      ["Een opname plannen", "Laat bezoekers een moment kiezen voor een bezoek aan de woning, ook 's avonds en in het weekend."],
      ["Alle installaties op één plek", "Of het nu om een warmtepomp, airco, zonnepanelen of een nieuwe badkamer gaat: Klerk neemt de aanvraag op."],
    ],
    intake: [
      { from: "klerk", text: "Hoi, ik ben Klerk, de slimme assistent van dit installatiebedrijf. Ik beantwoord je vragen en bereid je offerte voor. Waar kan ik je mee helpen?" },
      { from: "visitor", text: "Ik wil graag een offerte voor een warmtepomp." },
      { from: "klerk", text: "Mooi, daar helpen we je graag bij. Een paar korte vragen, dan kan het bedrijf een goede offerte maken. Wat voor woning heb je, en uit welk bouwjaar?" },
      { from: "visitor", text: "Een tussenwoning uit 1995." },
      { from: "klerk", text: "Dank je. Heb je al vloerverwarming, of werk je nu met radiatoren?" },
      { from: "visitor", text: "Met radiatoren." },
      { from: "klerk", text: "Genoteerd. Wat is je postcode, en op welk e-mailadres of telefoonnummer mag het bedrijf je bereiken?" },
      { from: "visitor", text: "Lisa Jansen, 3511 AB, lisa.jansen@gmail.com" },
      { from: "klerk", text: "Bedankt Lisa! Ik heb je aanvraag doorgegeven. Het bedrijf neemt snel contact met je op voor een afspraak om de woning te bekijken." },
    ],
    lead: {
      title: "Nieuwe offerteaanvraag",
      rows: [
        ["Naam", "Lisa Jansen"],
        ["Wens", "Warmtepomp"],
        ["Woning", "Tussenwoning, bouwjaar 1995"],
        ["Verwarming", "Radiatoren"],
        ["Postcode", "3511 AB"],
        ["Contact", "lisa.jansen@gmail.com"],
      ],
      status: "Doorgegeven aan het bedrijf",
    },
    boundary:
      "Klerk neemt de aanvraag zorgvuldig op. Jij maakt de offerte en bevestigt de opname.",
  },
} as const;

export type SectorKey = keyof typeof sectorPages;
export function sectorHead(key: SectorKey) {
  const data = sectorPages[key];
  return {
    meta: [
      { title: `Klerk voor ${data.name.toLowerCase()} — Klerk AI` },
      { name: "description", content: data.description },
      { property: "og:title", content: `Klerk voor ${data.name.toLowerCase()}` },
      { property: "og:description", content: data.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export type IntakeTurn = { from: "visitor" | "klerk"; text: string };
