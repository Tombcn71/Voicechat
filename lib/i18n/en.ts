import { euro, plans, trialDays } from "../pricing";
import type { Dict } from "./nl";

export const en: Dict = {
  meta: {
    title: "Klerk AI — an AI assistant for your website that customers can talk to",
    description:
      "Add a smart AI assistant to your website. Your customers type or simply speak — and it books appointments, drafts quotes and passes leads to your CRM.",
  },
  nav: {
    links: [
      { href: "#workflow", label: "What it does" },
      { href: "#dashboard", label: "Dashboard" },
      { href: "#faq", label: "FAQ" },
    ],
    demo: "Try it with your site",
    login: "Log in",
    cta: "Try free",
  },
  hero: {
    titleA: "Help more customers,",
    titleB: "without extra staff",
    body: "Your smart AI assistant answers questions, books appointments and drafts quotes — day and night, in 30+ languages.",
    primary: "Try free for 14 days",
    secondary: "See what it does",
    tryPlaceholder: "Enter your URL and see your demo in seconds",
    tryButton: "See live demo",
  },
  widget: {
    title: "The smart AI assistant",
    subtitle: "Answers instantly, books appointments, wins new clients",
    greeting:
      "Hi! I'm the Klerk AI assistant. How can I help?",
    pill: "Ask Klerk",
    other: "Something else…",
    placeholder: "Type or tap the mic…",
    listening: "Listening…",
    close: "Close",
    open: "Open chat",
    send: "Send",
    mic: "Talk to the chat",
    fallback:
      "On your website Klerk answers anything that is on your site. Enter your website address at the top and see it for yourself.",
    items: [
      {
        question: "What does Klerk do for my business?",
        answer:
          "Klerk answers your visitors' questions, books appointments and captures requests, also in the evening. What kind of business is it for?",
        result: "Question answered",
        choices: ["Administration firm", "Advisory firm", "Training institute", "Installation company"],
      },
      {
        question: "How does it work?",
        answer:
          "You give your website address, Klerk reads your site and sits on your website. Shall I show you what that looks like?",
        result: "Explained",
        choices: ["See it on your website", "What does it cost?", "Which languages?"],
      },
      {
        question: "Can I try it first?",
        answer:
          "Of course, free and without an account. Want to enter your website right away?",
        result: "Demo ready to try",
        choices: ["See it on your website", "How does it work?", "What does it cost?"],
      },
      {
        question: "What does it cost?",
        answer:
          `Start ${euro(plans[0]!.monthly)}, Growth ${euro(plans[1]!.monthly)} a month, excl. VAT. ${trialDays} days free. Want to know what is in them?`,
        result: "Plans explained",
        choices: ["What is in Growth?", "Can I pay yearly?", "See it on your website"],
      },
    ],
  },
  workflow: {
    eyebrow: "What your assistant handles",
    title: "Your assistant doesn't just answer. It gets things done.",
    tasks: [
      "Put appointments in the calendar",
      "Book viewings, visits and classes",
      "Draft and send quotes",
      "Answer “where is my order?”",
      "Take reservations",
      "Push leads into your CRM",
    ],
    cardLabel: "Workflow",
    cardTitle: "Put an appointment in the calendar",
    when: "When",
    whenText: "someone wants an appointment",
    steps: [
      { title: "Check availability", text: "Working hours and buffers from your calendar." },
      { title: "Offer a slot", text: "Only times that are genuinely free." },
      { title: "Book it in", text: "In your calendar, plus an invite if the customer left an email." },
    ],
    footer:
      "Nobody available? Your assistant collects the customer's details for a follow-up. Set it up once — it runs day and night.",
  },
  voice: {
    eyebrow: "Voice",
    title: "Customers can just talk to your chat.",
    body: "Switch on voice and visitors can speak straight into the chat window — no app and no extra hardware. Easier than typing, and just as smart.",
    points: [
      { title: "Lower the threshold", text: "Speaking is easier than typing — especially on mobile." },
      { title: "Real-time replies", text: "Natural conversation with sub-second response times." },
      { title: "Works everywhere", text: "Any modern browser, desktop or mobile. No app, no install." },
    ],
  },
  dashboard: {
    eyebrow: "Inside the app",
    title: "This is what you see when you log in",
    description:
      "Follow your assistant from one dashboard: what came in, what it delivered and what needs your attention.",
    nav: ["Inbox", "Dashboard", "Assistant", "Reports", "Help centre"],
    greeting: "Good afternoon",
    ready: "Mia is ready for you.",
    live: "LIVE NOW",
    channelActive: "Website channel active",
    periods: ["24 hours", "7 days", "30 days"],
    conversations: "Conversations",
    goals: "Goals reached",
    goalsHint: "Appointments, quotes and leads handled",
    liveNow: "Live now",
    activeConversations: "active conversations",
    vsPrevious: "vs. previous period",
    channel: "Channel",
    channelStatus: "Channel status",
    manage: "Manage channel",
    website: "Website",
    handling: "Handling conversations",
    active: "ACTIVE",
    conversationsLower: "conversations",
    recent: [
      { text: "Can I move my appointment to Friday?", result: "Appointment moved" },
      { text: "I'd like a quote for 12 windows", result: "Quote created" },
      { text: "Where is my order 20417?", result: "Order status looked up" },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Live in three simple steps",
    steps: [
      { title: "Connect your content", description: "Paste your website URL or upload documents. Your assistant learns in minutes." },
      { title: "Pick a personality & skills", description: "Choose a voice and tone, then switch on skills like quotes, bookings or lead capture." },
      { title: "Add one line of code", description: "Drop the widget on your site. Visitors can chat or speak right away." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions? We have answers.",
    items: [
      {
        q: "How does the voice feature work?",
        a: "Your chat widget gets a microphone button. Visitors tap it, speak naturally, and the assistant replies with a spoken answer while also showing the text. It works in any modern browser — nothing to install.",
      },
      {
        q: "Can the assistant really create quotes?",
        a: "Yes. With a custom assistant, you define the products, price rules and quote template. The assistant asks the right questions, calculates the price and sends a ready-to-approve quote by email or to your CRM.",
      },
      {
        q: "What languages are supported?",
        a: "Over 30 languages, including English, Dutch, German, French, Spanish and Polish. The assistant detects the visitor's language and replies in it.",
      },
      {
        q: "What happens if the assistant doesn't know the answer?",
        a: "It says so honestly and can hand the conversation over to a human — by collecting contact details or notifying your team on email or Slack.",
      },
      { q: "Is there a free trial?", a: "Every paid plan comes with a 14-day free trial. No credit card required." },
      {
        q: "Where is my data stored?",
        a: "On EU servers. Your content is only used to answer questions for your assistants and is never used to train public models.",
      },
    ],
  },
  cta: {
    title: "Let your smart AI assistant take the routine work off your plate",
    body: "Launch your first assistant in minutes. 14 days free, no credit card required.",
    button: "Start free trial",
  },
  footer: {
    tagline: "AI assistant for your website, that customers can talk to.",
    rights: "© 2026 Klerk AI. All rights reserved.",
    links: ["Privacy", "Terms", "Contact"],
  },
  demo: {
    meta: {
      title: "Try Klerk AI with your website — instant demo",
      description: "Paste your website address and instantly get an AI assistant that already knows your business.",
    },
    badge: "Live demo",
    title: "See how it would look on your site",
    subtitle: "Paste your website address and in seconds you'll have an assistant that already knows your business.",
    placeholder: "yourwebsite.com",
    button: "Create my demo",
    hint: "We only read the public information on your site.",
    steps: ["Reading your website…", "Learning your services…", "Preparing your assistant…"],
    errors: {
      invalid: "That address doesn't look valid. Try something like yourwebsite.com",
      fetch: "I couldn't read that website. Check the address and try again.",
      rate: "Too many demos in a row. Wait a moment and try again.",
      server: "Something went wrong preparing the demo. Please try again.",
    },
    chat: {
      pill: "Ask {name}",
      other: "Something else…",
      pillPrice: "Ask Klerk",
      titlePrefix: "Smart assistant",
      subtitle: "Demo · Ask me anything",
      ask: "Ask me anything…",
      placeholder: "Type or tap the mic…",
      listening: "Listening…",
      send: "Send",
      mic: "Talk to the chat",
      micTip: "Tap the microphone and just tell me.",
      close: "Close",
      open: "Open chat",
      error: "I can't answer right now. Please try again in a moment.",
    },
  },
  sectors: {
    label: "Sectors",
    items: [{ slug: "administratiekantoren", name: "Administration firms", description: "For administration and tax advisory firms" }],
  },
  gestoria: {
    meta: {
      title: "Klerk AI for accountancy and administration firms — answer clients instantly, in their own language",
      description:
        "An AI assistant for your administration firm: it states your packages and prices, answers questions in any language, books introductory meetings and captures new clients, day and night.",
    },
    badge: "Administration firms",
    titleA: "Your clients get an instant answer.",
    titleB: "Even at 10 pm, in their own language.",
    body: "Business owners look for an administration firm in the evening and at weekends. If you don't answer, they ask the next firm. With Klerk AI your assistant states your packages and prices, answers in Dutch, Turkish, Polish or any other language, and books an introductory meeting.",
    primary: "Try free for 14 days",
    secondary: "Talk to the assistant",
    bullets: ["No credit card needed", "Live in 30 minutes", "Cancel anytime"],
    chat: {
      title: "The smart AI assistant",
      subtitle: "of your administration firm · Ask me anything",
      greeting: "Hi! I'm the firm's assistant. How can I help?",
      quickReplies: ["What does a package cost?", "Starting as a freelancer", "VAT return", "Book an intro meeting"],
      placeholder: "Type or tap the microphone…",
      conversations: [
        {
          question: "What does it cost to have you do my bookkeeping as a freelancer?",
          answer: "That depends on your business type. For a sole proprietorship, packages start from € 89 per month. What kind of business do you have?",
          result: "Package price given",
        },
        {
          question: "I want to start as self-employed. Can you help?",
          answer: "Of course. We handle the registration and your administration. Which day would you like to meet, and I'll book it?",
          result: "Intro meeting booked",
        },
        {
          question: "Merhaba, vergi beyannamemi yapabilir misiniz?",
          answer: "Evet, elbette. We can do your tax return. Hangi tür şirketiniz var: sole proprietorship, partnership or BV?",
          result: "Question answered in Turkish",
        },
        {
          question: "Can you also do payroll?",
          answer: "Yes. How many employees do you have? Then I'll tell you the price per payslip.",
          result: "Quote request",
        },
      ],
    },
    recognize: {
      title: "Sound familiar?",
      items: [
        {
          title: "Enquiries that are lost after hours",
          text: "A starter looks for an administration firm at 9:30 pm and has a question. Nobody answers. By the next morning they are talking to another firm.",
        },
        {
          title: "The same questions, every day",
          text: "What does a package cost, what is included, how long am I tied in, can you do my VAT. Your team answers the same things dozens of times a week.",
        },
        {
          title: "Clients who don't speak your language",
          text: "Many business owners feel most comfortable in their own language. A Turkish or Polish entrepreneur who gets no answer in their language looks elsewhere.",
        },
      ],
    },
    solution: {
      title: "How Klerk AI solves it",
      items: [
        {
          title: "Knows your packages and prices",
          text: "The assistant reads your website and states the price per package and business type, such as sole proprietorship, partnership or BV. You fill in nothing.",
        },
        {
          title: "Speaks your client's language",
          text: "It answers in Dutch, Turkish, Polish or any other language, based on what the business owner writes or says.",
        },
        {
          title: "Intro meetings and requests, day and night",
          text: "It books an introductory meeting or takes a request, and you get an email straight away with name, phone number and what the business owner is looking for.",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently asked questions",
      title: "Questions from administration firms",
      items: [
        {
          q: "Does it know my packages and prices?",
          a: "Yes. It reads your website, including your rates and packages. If something is missing or wrong, you can add it in your dashboard.",
        },
        {
          q: "Can it handle other languages?",
          a: "Yes. It answers in the language the business owner writes in, such as Turkish or Polish.",
        },
        {
          q: "What happens to a request?",
          a: "You get an email straight away with the business owner's details and what they asked, and you see it in your dashboard.",
        },
        {
          q: "How do I add it to my website?",
          a: "With one line of code you paste into your site, or with a WordPress plugin. No technical knowledge needed.",
        },
        {
          q: "What about data protection?",
          a: "Data is stored on servers in the EU and only used to answer on behalf of your firm, never to train public models.",
        },
      ],
    },
    cta: {
      title: "Let your assistant welcome clients while you advise",
      body: "Up and running in minutes. 14 days free, no credit card needed.",
      button: "Start free trial",
    },
  },
};
