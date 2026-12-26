"use client";

import { euro, plans as plansData } from "@/lib/pricing";
import { Link, useLang } from "./link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Sparkles,
} from "lucide-react";
import { Switch } from "./ui/switch";
import { ConnectSetup, TrainSetup, type AssistantView } from "./assistant-setup";

type Screen = "train" | "connect" | "billing";
const titles: Record<Screen, { title: string; subtitle: string }> = {
  train: {
    title: "Train Klerk AI",
    subtitle: "Je website, je prijzen en je documenten. Zo weet Klerk alles over jouw bedrijf.",
  },
  connect: {
    title: "Koppelingen",
    subtitle: "Koppel je agenda en zet Klerk op je website.",
  },
  billing: {
    title: "Je abonnement",
    subtitle: "Kies wat bij je past. Opzeggen kan altijd.",
  },
};

export function SaasScreen({
  screen,
  billing,
  assistant,
}: {
  screen: Screen;
  billing?: React.ComponentProps<typeof Billing>;
  assistant?: AssistantView | null;
}) {
  const info = titles[screen];
  return (
    <div className="dash">
      <header className="dash-head">
        <h1>{info.title}</h1>
        <p>{info.subtitle}</p>
      </header>
      {screen === "train" ? <TrainSetup initial={assistant ?? null} /> : screen === "connect" ? <ConnectSetup initial={assistant ?? null} /> : <Billing {...billing} />}
    </div>
  );
}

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

