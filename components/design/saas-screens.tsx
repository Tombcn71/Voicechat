"use client";

import { euro, plans as plansData } from "@/lib/pricing";
import { Link, useLang } from "./link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileText,
  Globe2,
  MessageSquare,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { ProductDemo } from "./product-demo";

type Screen =
  | "overview"
  | "conversations"
  | "assistant"
  | "knowledge"
  | "appointments"
  | "billing"
  | "settings";
const titles: Record<Screen, { title: string; subtitle: string }> = {
  overview: {
    title: "Goedemorgen, Robin",
    subtitle: "Een nieuwe werkdag. Klerk heeft alvast een voorsprong genomen.",
  },
  conversations: {
    title: "Alle gesprekken",
    subtitle: "Wat je klanten vragen. En wat Klerk voor ze regelt.",
  },
  assistant: {
    title: "Maak kennis met jouw Klerk",
    subtitle: "De kennis van je kantoor. Met een persoonlijk karakter.",
  },
  knowledge: {
    title: "Alles wat Klerk moet weten",
    subtitle: "Een goed antwoord begint met de juiste informatie.",
  },
  appointments: {
    title: "Ruimte voor een goed gesprek",
    subtitle: "Je afspraken en kennismakingen, op één plek.",
  },
  billing: {
    title: "Een Klerk die bij je past",
    subtitle: "Kies de ruimte die jouw kantoor nodig heeft.",
  },
  settings: {
    title: "Precies zoals jij het wilt",
    subtitle: "Je kantoor, je team en je voorkeuren.",
  },
};
const conversationData = [
  {
    initials: "JV",
    name: "Jan de Vries",
    topic: "Een kennismaking plannen",
    time: "10:42",
    status: "Afspraak gepland",
    question:
      "Goedemorgen! Ik zoek een administratiekantoor voor mijn eenmanszaak. Kunnen we kennismaken?",
    answer:
      "Natuurlijk, Jan. Een kennismaking duurt 30 minuten. Dinsdag om 10:00 is er bijvoorbeeld ruimte. Zal ik die voor je klaarzetten?",
  },
  {
    initials: "SB",
    name: "Sanne Bakker",
    topic: "Documenten voor de btw-aangifte",
    time: "10:28",
    status: "Afgehandeld",
    question: "Welke documenten moet ik aanleveren voor de btw-aangifte?",
    answer:
      "Je kunt je verkoopfacturen, inkoopfacturen en bankafschriften aanleveren. Heb je vragen over een specifieke bon? Dan geef ik die graag door aan je contactpersoon.",
  },
  {
    initials: "MD",
    name: "Mark Dijkstra",
    topic: "Vraag over een zakelijke auto",
    time: "09:56",
    status: "Aandacht nodig",
    question: "Kan ik mijn nieuwe auto beter zakelijk of privé kopen?",
    answer:
      "Dat vraagt om persoonlijk advies op basis van jouw situatie. Ik noteer je vraag voor je adviseur, zodat die contact met je kan opnemen.",
  },
  {
    initials: "LM",
    name: "Lisa Meijer",
    topic: "Offerte voor een nieuwe bv",
    time: "09:31",
    status: "Aanvraag ontvangen",
    question: "Ik ben net een bv begonnen. Wat kost jullie dienstverlening?",
    answer:
      "Ik verzamel graag wat informatie voor een passende offerte. Hoeveel transacties verwacht je per maand, en heb je medewerkers?",
  },
];

export function SaasScreen({ screen, billing }: { screen: Screen; billing?: React.ComponentProps<typeof Billing> }) {
  const info = titles[screen];
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <span className="status-dot" /> JE KLERK IS AAN HET WERK
          </div>
          <h1>
            {info.title}
            {screen === "overview" && <span className="greeting-sun">☀</span>}
          </h1>
          <p>{info.subtitle}</p>
        </div>
        <div>
          {screen === "overview" ? (
            <Link className="button button-dark" to="/dashboard/assistent">
              <Sparkles size={16} /> Mijn Klerk
            </Link>
          ) : null}
        </div>
      </div>
      {screen === "overview" ? (
        <Overview />
      ) : screen === "conversations" ? (
        <Conversations />
      ) : screen === "assistant" ? (
        <Assistant />
      ) : screen === "knowledge" ? (
        <Knowledge />
      ) : screen === "appointments" ? (
        <Appointments />
      ) : screen === "billing" ? (
        <Billing {...billing} />
      ) : (
        <Settings />
      )}
    </>
  );
}

function Overview() {
  const [period, setPeriod] = useState("week");
  return (
    <>
      <div className="overview-welcome">
        <div>
          <span className="welcome-icon">
            <Sparkles size={22} />
          </span>
          <div>
            <strong>Jij de aandacht. Klerk het regelwerk.</strong>
            <p>Je digitale collega is online en helpt je bezoekers verder.</p>
          </div>
        </div>
        <Link to="/dashboard/gesprekken">
          Bekijk de gesprekken <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="overview-period">
        <h2>Je werkdag in cijfers</h2>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger aria-label="Periode" className="period-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Deze week</SelectItem>
            <SelectItem value="month">Deze maand</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="metric-grid">
        {[
          {
            title: "Gesprekken",
            value: period === "week" ? "128" : "482",
            change: "+18%",
            text: "vs. vorige periode",
            icon: MessageSquare,
          },
          {
            title: "Afspraken gepland",
            value: period === "week" ? "24" : "86",
            change: "+12%",
            text: "meer goede gesprekken",
            icon: CalendarDays,
          },
          {
            title: "Nieuwe aanvragen",
            value: period === "week" ? "10" : "38",
            change: "+8%",
            text: "klaar voor opvolging",
            icon: FileText,
          },
          {
            title: "Aandacht nodig",
            value: "3",
            change: "Jij bent aan zet",
            text: "persoonlijk advies gevraagd",
            icon: Sparkles,
          },
        ].map((item) => (
          <article className="metric-card" key={item.title}>
            <div>
              <span>{item.title}</span>
              <item.icon size={18} />
            </div>
            <strong>{item.value}</strong>
            <p>
              <b>{item.change}</b> {item.text}
            </p>
          </article>
        ))}
      </div>
      <div className="overview-grid">
        <article className="saas-card">
          <div className="card-heading">
            <div>
              <h2>Een week vol goede gesprekken</h2>
              <p>Gesprekken die Klerk van je heeft overgenomen</p>
            </div>
            <span className="chart-key">
              <i /> Gesprekken
            </span>
          </div>
          <div className="bar-chart">
            {[58, 82, 63, 96, 73, 28, 19].map((height, i) => (
              <div key={i}>
                <span>{[17, 24, 19, 28, 22, 10, 8][i]}</span>
                <i style={{ height: `${height}%` }} />
                <small>{["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"][i]}</small>
              </div>
            ))}
          </div>
        </article>
        <article className="saas-card attention-card">
          <div className="card-heading">
            <div>
              <h2>Even jouw aandacht</h2>
              <p>Klerk helpt. Jij maakt het verschil.</p>
            </div>
            <span className="count-badge">3</span>
          </div>
          <Link to="/dashboard/gesprekken" className="attention-item">
            <span className="profile-avatar">MD</span>
            <div>
              <strong>Mark heeft een adviesvraag</strong>
              <p>Zakelijke auto · Persoonlijk advies</p>
            </div>
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/dashboard/afspraken" className="attention-item">
            <span className="profile-avatar">JV</span>
            <div>
              <strong>Nieuwe kennismaking</strong>
              <p>Dinsdag 12 januari · 10:00</p>
            </div>
            <ArrowUpRight size={16} />
          </Link>
          <Link className="text-link" to="/dashboard/gesprekken">
            Bekijk alle gesprekken <ArrowRight size={14} />
          </Link>
        </article>
      </div>
      <article className="saas-card recent-card">
        <div className="card-heading">
          <div>
            <h2>Zojuist geregeld</h2>
            <p>De laatste gesprekken van je kantoor</p>
          </div>
          <Link to="/dashboard/gesprekken" className="text-link">
            Alles bekijken <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="table-scroll">
          <table className="saas-table">
            <thead>
              <tr>
                <th>Bezoeker</th>
                <th>Gesprek</th>
                <th>Resultaat</th>
                <th>Tijd</th>
              </tr>
            </thead>
            <tbody>
              {conversationData.map((item) => (
                <tr key={item.name}>
                  <td>
                    <span className="table-person">
                      <i>{item.initials}</i>
                      {item.name}
                    </span>
                  </td>
                  <td>{item.topic}</td>
                  <td>
                    <span
                      className={`status-pill ${item.status === "Aandacht nodig" ? "needs-attention" : ""}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </>
  );
}

function Conversations() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [onlyAttention, setOnlyAttention] = useState(false);
  const [handled, setHandled] = useState(false);
  const item = conversationData[selected] ?? conversationData[0]!;
  return (
    <div className="conversations-panel saas-card">
      <div className="conversation-sidebar">
        <div className="search-field">
          <Search size={16} />
          <input
            aria-label="Gesprekken zoeken"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Zoek een gesprek…"
          />
        </div>
        <button
          className={`filter-button ${onlyAttention ? "active" : ""}`}
          onClick={() => setOnlyAttention(!onlyAttention)}
        >
          {onlyAttention ? "Alle gesprekken tonen" : "Alleen aandacht nodig"}
        </button>
        {conversationData.map((entry, index) =>
          (!query || `${entry.name} ${entry.topic}`.toLowerCase().includes(query.toLowerCase())) &&
          (!onlyAttention || entry.status === "Aandacht nodig") ? (
            <button
              key={entry.name}
              className={`conversation-entry ${selected === index ? "selected" : ""}`}
              onClick={() => {
                setSelected(index);
                setHandled(false);
              }}
            >
              <span className="profile-avatar">{entry.initials}</span>
              <div>
                <strong>
                  {entry.name}
                  <small>{entry.time}</small>
                </strong>
                <p>{entry.topic}</p>
                <span className="status-pill">{entry.status}</span>
              </div>
            </button>
          ) : null,
        )}
        {query &&
          !conversationData.some((entry) =>
            `${entry.name} ${entry.topic}`.toLowerCase().includes(query.toLowerCase()),
          ) && <p className="empty-state">Geen gesprekken gevonden.</p>}
      </div>
      <div className="conversation-detail">
        <div className="conversation-detail-heading">
          <div>
            <strong>{item.name}</strong>
            <p>Website</p>
          </div>
          <button className="button button-outline" onClick={() => setHandled(!handled)}>
            {handled ? (
              <>
                <Check size={14} /> Afgehandeld
              </>
            ) : (
              "Markeer als afgehandeld"
            )}
          </button>
        </div>
        <div className="conversation-messages">
          <span className="conversation-date">Vandaag, {item.time}</span>
          <div className="visitor-message">{item.question}</div>
          <div className="assistant-message">
            <span>
              <Sparkles size={16} />
            </span>
            <p>{item.answer}</p>
          </div>
          <div className="message-result">
            <CheckCircle2 size={16} />
            {handled ? "Door jou afgehandeld" : item.status}
          </div>
        </div>
      </div>
    </div>
  );
}

function Assistant() {
  const [name, setName] = useState("Klerk");
  const [enabled, setEnabled] = useState(true);
  const [tone, setTone] = useState("vriendelijk");
  const [saved, setSaved] = useState(false);
  return (
    <div className="settings-grid">
      <div>
        <article className="saas-card form-card">
          <div className="card-heading">
            <div>
              <h2>Een collega met karakter</h2>
              <p>Zo stelt jouw Klerk zich aan je bezoekers voor.</p>
            </div>
            <Sparkles size={20} />
          </div>
          <label className="field-label">
            Naam van je assistent
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
            />
          </label>
          <label className="field-label">
            Welkomstbericht
            <textarea defaultValue="Goedemorgen! Ik ben de digitale assistent van Van Dijk & Partners. Waar kan ik je mee helpen?" />
          </label>
          <label className="field-label">
            Toon
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vriendelijk">Vriendelijk en professioneel</SelectItem>
                <SelectItem value="zakelijk">Kort en zakelijk</SelectItem>
                <SelectItem value="persoonlijk">Warm en persoonlijk</SelectItem>
              </SelectContent>
            </Select>
          </label>
          <div className="setting-row">
            <div>
              <strong>Klerk op je website</strong>
              <p>
                {enabled ? "Je digitale collega is online." : "Je digitale collega is gepauzeerd."}
              </p>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={setEnabled}
              aria-label="Klerk op je website"
            />
          </div>
          <button className="button button-dark" onClick={() => setSaved(true)}>
            {saved ? (
              <>
                <Check size={15} /> Opgeslagen
              </>
            ) : (
              "Wijzigingen opslaan"
            )}
          </button>
        </article>
        <article className="saas-card skills-card">
          <h2>Wat mag Klerk regelen?</h2>
          {[
            "Klantvragen beantwoorden",
            "Afspraken inplannen",
            "Offertegegevens verzamelen",
            "Spraakgesprekken",
          ].map((skill, i) => (
            <div className="setting-row" key={skill}>
              <strong>{skill}</strong>
              <Switch defaultChecked={i !== 3} aria-label={skill} />
            </div>
          ))}
        </article>
      </div>
      <div className="assistant-preview">
        <div className="preview-heading">
          <span className="eyebrow">JOUW KLERK OP JE WEBSITE</span>
          <span className="demo-pill">{name || "Klerk"}</span>
        </div>
        <ProductDemo expanded />
      </div>
    </div>
  );
}

function Knowledge() {
  const [sources, setSources] = useState([
    {
      name: "vandijkpartners.nl",
      type: "Website",
      detail: "12 pagina’s · Bijgewerkt vandaag",
    },
    {
      name: "Diensten & tarieven.pdf",
      type: "Document",
      detail: "8 pagina’s · Toegevoegd 22 december",
    },
    {
      name: "Veelgestelde klantvragen.pdf",
      type: "Document",
      detail: "4 pagina’s · Toegevoegd 21 december",
    },
  ]);
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  return (
    <>
      <div className="knowledge-intro">
        <div className="knowledge-icon">
          <Globe2 size={28} />
        </div>
        <div>
          <h2>Jouw kennis maakt het verschil.</h2>
          <p>
            Koppel je website of voeg een document toe. Jij kiest welke informatie je Klerk
            gebruikt.
          </p>
        </div>
        <button className="button button-dark" onClick={() => setOpen(true)}>
          <Plus size={16} /> Bron toevoegen
        </button>
      </div>
      <div className="source-grid">
        {sources.map((source, i) => (
          <article className="saas-card source-card" key={source.name}>
            <div>
              <span className="source-icon">
                {source.type === "Website" ? <Globe2 size={24} /> : <FileText size={24} />}
              </span>
              <button
                aria-label={`Verwijder ${source.name}`}
                onClick={() => setSources(sources.filter((_, index) => index !== i))}
              >
                <X size={16} />
              </button>
            </div>
            <span className="source-type">{source.type}</span>
            <h2>{source.name}</h2>
            <p>{source.detail}</p>
            <span className="status-pill">
              <Check size={12} /> Actief
            </span>
          </article>
        ))}
        <button className="source-add" onClick={() => setOpen(true)}>
          <Plus size={25} />
          <strong>Geef Klerk meer kennis</strong>
          <span>Website of document toevoegen</span>
        </button>
      </div>
      <div className="help-note">
        <ShieldCheck size={18} />
        <div>
          <strong>Jij bepaalt wat Klerk weet.</strong>
          <p>Voeg een website of document toe en Klerk gebruikt het om vragen te beantwoorden.</p>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Een nieuwe kennisbron</DialogTitle>
          <DialogDescription>
            Voeg een website toe waar Klerk van mag leren.
          </DialogDescription>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (url.trim()) {
                setSources([
                  ...sources,
                  { name: url.trim(), type: "Website", detail: "Zojuist toegevoegd" },
                ]);
                setUrl("");
                setOpen(false);
              }
            }}
          >
            <label className="field-label">
              Website
              <input
                placeholder="https://jouwkantoor.nl"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </label>
            <button className="button button-dark" type="submit">
              <Plus size={15} /> Bron toevoegen
            </button>
          </form>
          <label className="upload-area">
            <Upload size={24} />
            <strong>Of kies een document</strong>
            <span>Alleen de bestandsnaam wordt getoond</span>
            <input
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSources([
                    ...sources,
                    {
                      name: file.name,
                      type: "Document",
                      detail: "Zojuist gekozen · Niet geüpload",
                    },
                  ]);
                  setOpen(false);
                }
              }}
            />
          </label>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Appointments() {
  const [active, setActive] = useState<number | null>(null);
  const [cancelled, setCancelled] = useState<number[]>([]);
  const appointments = [
    {
      day: "12",
      month: "JAN",
      title: "Kennismaking met Jan de Vries",
      time: "Dinsdag · 10:00 – 10:30",
      info: "Eenmanszaak · Online kennismaking",
    },
    {
      day: "13",
      month: "JAN",
      title: "Administratie bespreken met Sanne",
      time: "Woensdag · 14:30 – 15:00",
      info: "Btw-aangifte · Op kantoor",
    },
    {
      day: "14",
      month: "JAN",
      title: "Nieuwe bv van Lisa Meijer",
      time: "Donderdag · 11:00 – 11:30",
      info: "Nieuwe klant · Online kennismaking",
    },
  ];
  const item = active === null ? null : appointments[active];
  return (
    <>
      <div className="appointments-grid">
        <article className="saas-card appointments-list">
          <div className="card-heading">
            <div>
              <h2>Op de agenda</h2>
              <p>Januari 2027</p>
            </div>
            <CalendarDays size={20} />
          </div>
          {appointments.map((appointment, i) => (
            <button
              className="appointment-item"
              key={appointment.title}
              onClick={() => setActive(i)}
            >
              <span className="appointment-date">
                <strong>{appointment.day}</strong>
                <small>{appointment.month}</small>
              </span>
              <div>
                <strong>{appointment.title}</strong>
                <p>{appointment.time}</p>
                <small>{appointment.info}</small>
              </div>
              <span className="status-pill">
                {cancelled.includes(i) ? "Geannuleerd" : "Bevestigd"}
              </span>
              <ChevronRight size={17} />
            </button>
          ))}
        </article>
        <article className="saas-card form-card">
          <div className="feature-icon">
            <CalendarDays size={22} />
          </div>
          <h2>Jouw agenda. Jouw regels.</h2>
          <p className="muted-note">Klerk plant alleen binnen de tijden die jij opgeeft.</p>
          <label className="field-label">
            Duur kennismaking
            <Select defaultValue="30">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minuten</SelectItem>
                <SelectItem value="30">30 minuten</SelectItem>
                <SelectItem value="60">60 minuten</SelectItem>
              </SelectContent>
            </Select>
          </label>
          {["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag"].map((day) => (
            <div className="availability-row" key={day}>
              <span>{day}</span>
              <small>09:00 – 17:00</small>
              <Switch defaultChecked aria-label={`${day} beschikbaar`} />
            </div>
          ))}
        </article>
      </div>
      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{item?.title ?? "Afspraak"}</DialogTitle>
          <DialogDescription>De details van deze afspraak.</DialogDescription>
          <div className="appointment-dialog">
            <CalendarDays size={25} />
            <strong>{item?.time}</strong>
            <p>{item?.info}</p>
          </div>
          <button
            className="button button-outline"
            onClick={() => {
              if (active !== null) setCancelled([...cancelled, active]);
              setActive(null);
            }}
          >
            Annuleer afspraak
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** What the signed-in user's subscription looks like (from the database, kept in step by Stripe). */
export type BillingAccount = {
  plan: string | null;
  interval: "month" | "year" | null;
  status: string | null;
  trialEnd: string | null;
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean;
};

const dateText = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }) : "";

export function Billing({
  publicPage = false,
  account = null,
  preselect,
  notice,
}: {
  publicPage?: boolean;
  account?: BillingAccount | null;
  preselect?: { plan: string; interval: "month" | "year" };
  notice?: "success" | "cancelled" | null;
}) {
  const lang = useLang();
  const [annual, setAnnual] = useState((account?.interval ?? preselect?.interval) === "year");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const running = account?.status === "trialing" || account?.status === "active" || account?.status === "past_due";
  const current = running ? account?.plan?.toLowerCase() : null;
  const highlight = (running ? current : preselect?.plan.toLowerCase()) ?? "groei";
  const plans = plansData.map((p) => ({ name: p.name, price: annual ? p.yearly : p.monthly, desc: p.desc, perks: p.perks }));

  // Starts the checkout (new customers) or opens the Stripe portal (everyone with a subscription).
  async function go(path: "checkout" | "portal", plan?: string) {
    setBusy(plan ?? "portal");
    setError(false);
    try {
      const res = await fetch(`/api/stripe/${path}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ plan: plan?.toLowerCase(), interval: annual ? "year" : "month", lang }),
      });
      const json = (await res.json().catch(() => null)) as { url?: string } | null;
      if (json?.url) {
        window.location.assign(json.url);
        return;
      }
    } catch {
      // falls through to the message
    }
    setError(true);
    setBusy(null);
  }

  const statusPill =
    account?.status === "trialing"
      ? "Gratis proefperiode"
      : account?.status === "active"
        ? "Actief"
        : account?.status === "past_due"
          ? "Betaling mislukt"
          : null;

  return (
    <>
      {!publicPage && notice === "success" && (
        <div className="billing-current saas-card">
          <span className="welcome-icon">
            <CheckCircle2 size={22} />
          </span>
          <div>
            <strong>Welkom bij Klerk.</strong>
            <p>Je proefperiode is gestart. Het kan een paar seconden duren voor je abonnement hieronder staat.</p>
          </div>
        </div>
      )}
      {!publicPage && (
        <div className="billing-current saas-card">
          <span className="welcome-icon">
            <Sparkles size={22} />
          </span>
          {running && account ? (
            <>
              <div>
                <strong>
                  Klerk {plansData.find((p) => p.name.toLowerCase() === current)?.name ?? ""}
                  {account.interval === "year" ? " · jaarlijks" : " · maandelijks"}
                </strong>
                <p>
                  {account.status === "trialing"
                    ? `Je proefperiode loopt tot ${dateText(account.trialEnd)}. Daarna gaat je abonnement vanzelf in.`
                    : account.cancelAtPeriodEnd
                      ? `Je abonnement stopt op ${dateText(account.periodEnd)}.`
                      : `Je volgende betaling is op ${dateText(account.periodEnd)}.`}
                </p>
              </div>
              <span className="status-pill">{statusPill}</span>
              <button className="button button-outline" onClick={() => go("portal")} disabled={busy !== null}>
                Beheer abonnement
              </button>
            </>
          ) : (
            <>
              <div>
                <strong>Start gratis met Klerk</strong>
                <p>Kies een pakket en probeer 14 dagen gratis. Je kunt altijd opzeggen.</p>
              </div>
              <span className="status-pill">Nog geen abonnement</span>
            </>
          )}
        </div>
      )}
      {error && (
        <p className="pricing-disclaimer" role="alert">
          Dat lukte niet. Probeer het zo nog eens, of neem contact met ons op.
        </p>
      )}
      <div className="billing-toggle">
        <span>Maandelijks</span>
        <Switch checked={annual} onCheckedChange={setAnnual} aria-label="Jaarlijks betalen" />
        <span>
          Jaarlijks <b>2 maanden gratis</b>
        </span>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => {
          const id = plan.name.toLowerCase();
          const recommended = id === highlight;
          return (
            <article className={`saas-card pricing-card ${recommended ? "recommended-plan" : ""}`} key={plan.name}>
              {recommended && (
                <span className="recommended-label">
                  {publicPage ? "MEEST GEKOZEN" : current === id ? "JOUW PAKKET" : "DE FIJNSTE COLLEGA VOOR JE KANTOOR"}
                </span>
              )}
              <h2>{plan.name}</h2>
              <p>{publicPage && plan.name === "Groei" ? "Meer ruimte voor je website." : plan.desc}</p>
              <div className="plan-price">
                €{plan.price}
                <span>/ maand</span>
              </div>
              <small>
                {annual
                  ? `Bij jaarlijkse betaling · ${euro(plansData.find((x) => x.name === plan.name)!.yearTotal)} per jaar`
                  : "Maandelijks opzegbaar"}
              </small>
              {publicPage ? (
                <Link
                  to="/dashboard/abonnement"
                  search={{ plan: id, interval: annual ? "year" : "month" }}
                  className={`button ${recommended ? "button-dark" : "button-outline"}`}
                >
                  Probeer {plan.name} gratis <ArrowUpRight size={16} />
                </Link>
              ) : (
                <button
                  className={`button ${recommended ? "button-dark" : "button-outline"}`}
                  onClick={() => (running ? go("portal") : go("checkout", plan.name))}
                  disabled={busy !== null || current === id}
                >
                  {current === id ? "Jouw pakket" : running ? `Wissel naar ${plan.name}` : `Start ${plan.name} gratis`}
                  {current !== id && <ArrowUpRight size={16} />}
                </button>
              )}
              <div className="plan-perks">
                {plan.perks.map((perk) => (
                  <span key={perk}>
                    <Check size={15} />
                    {perk}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <p className="pricing-disclaimer">Alle prijzen zijn exclusief btw. Klerk is er voor bedrijven in Nederland.</p>
      {!publicPage && (
        <article className="saas-card invoices-card">
          <div className="card-heading">
            <div>
              <h2>Facturen</h2>
              <p>Je betaaloverzicht.</p>
            </div>
            <CreditCard size={20} />
          </div>
          {running ? (
            <div className="invoice-empty">
              <FileText size={25} />
              <strong>Je facturen en betaalgegevens</strong>
              <button className="text-link" onClick={() => go("portal")} disabled={busy !== null}>
                Bekijk ze in je beheer <ArrowUpRight size={15} />
              </button>
            </div>
          ) : (
            <div className="invoice-empty">
              <FileText size={25} />
              <strong>Nog helemaal fris.</strong>
              <span>Je proefperiode is gratis. Er zijn nog geen facturen.</span>
            </div>
          )}
        </article>
      )}
    </>
  );
}

function Settings() {
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState("kantoor");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invited, setInvited] = useState(false);
  return (
    <>
      <div className="saas-tabs">
        {["kantoor", "team", "meldingen"].map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>
            {item === "kantoor" ? "Je kantoor" : item === "team" ? "Je team" : "Meldingen"}
          </button>
        ))}
      </div>
      {tab === "kantoor" ? (
        <article className="saas-card form-card settings-width">
          <h2>Jouw werkruimte</h2>
          <div className="workspace-preview">
            <span className="workspace-avatar">VK</span>
            <div>
              <strong>Van Dijk & Partners</strong>
              <small>Een persoonlijk kantoor. Een slimme collega.</small>
            </div>
          </div>
          <label className="field-label">
            Naam werkruimte
            <input defaultValue="Van Dijk & Partners" />
          </label>
          <label className="field-label">
            Website
            <input defaultValue="https://vandijkpartners.nl" />
          </label>
          <label className="field-label">
            Taal
            <Select defaultValue="nl">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nl">Nederlands</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </label>
          <button className="button button-dark" onClick={() => setSaved(true)}>
            {saved ? (
              <>
                <Check size={15} /> Opgeslagen
              </>
            ) : (
              "Voorkeuren opslaan"
            )}
          </button>
          <p className="muted-note">Wijzigingen zijn tijdelijk en worden niet bewaard.</p>
        </article>
      ) : tab === "team" ? (
        <article className="saas-card form-card">
          <div className="card-heading">
            <div>
              <h2>Samen met je team</h2>
              <p>De mensen achter je kantoor</p>
            </div>
            <button className="button button-dark" onClick={() => setInviteOpen(true)}>
              <Plus size={15} /> Collega uitnodigen
            </button>
          </div>
          {[
            { name: "Robin van Dijk", role: "Beheerder", initials: "RV" },
            { name: "Eva de Groot", role: "Medewerker", initials: "EG" },
            ...(invited
              ? [{ name: "Nieuwe collega", role: "Uitgenodigd", initials: "NC" }]
              : []),
          ].map((item) => (
            <div className="team-row" key={item.name}>
              <span className="profile-avatar">{item.initials}</span>
              <strong>{item.name}</strong>
              <span className="status-pill">{item.role}</span>
            </div>
          ))}
        </article>
      ) : (
        <article className="saas-card form-card settings-width">
          <h2>Wat wil je horen van Klerk?</h2>
          {[
            "Een gesprek heeft aandacht nodig",
            "Een nieuwe afspraak is gepland",
            "Wekelijks overzicht",
            "Productnieuws van Klerk",
          ].map((name, i) => (
            <div className="setting-row" key={name}>
              <strong>{name}</strong>
              <Switch defaultChecked={i !== 3} aria-label={name} />
            </div>
          ))}
        </article>
      )}
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogTitle>Een collega erbij</DialogTitle>
          <DialogDescription>
            Nodig een collega uit om samen met Klerk te werken.
          </DialogDescription>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setInvited(true);
              setInviteOpen(false);
            }}
          >
            <label className="field-label">
              E-mailadres
              <input type="email" placeholder="collega@kantoor.nl" required />
            </label>
            <button className="button button-dark" type="submit">
              Uitnodiging versturen <Plus size={15} />
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
