import type { Metadata } from "next";
import { Suspense } from "react";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/components/design/link";
import { RequestCard, Stat, Status, type Step } from "@/components/design/dashboard-views";
import { getAssistantForUser } from "@/lib/assistants";
import { getAccount, hasAccess } from "@/lib/billing/accounts";
import { getConnection } from "@/lib/calendar/store";
import { monthCounts, requestsFor } from "@/lib/requests";

export const metadata: Metadata = {
  title: "Overzicht — Klerk AI",
  description: "Wat Klerk voor je heeft gedaan.",
  robots: { index: false, follow: false },
};

const daysLeft = (d: Date | null) => (d ? Math.max(0, Math.ceil((d.getTime() - Date.now()) / 86400000)) : 0);

async function Overview() {
  const { userId } = await auth();
  if (!userId) return null;
  const [user, account, assistant, calendar, counts, latest] = await Promise.all([
    currentUser(),
    getAccount(userId),
    getAssistantForUser(userId),
    getConnection(userId),
    monthCounts(userId),
    requestsFor(userId, 5),
  ]);
  const subscribed = hasAccess(account);
  const steps: Step[] = [
    { label: "Klerk kent je website nog niet", hint: "Vul je website in, dan leest Klerk hem.", done: Boolean(assistant), to: "/dashboard/train" },
    { label: "Je prijzen ontbreken nog", hint: "Zodat Klerk een prijs kan noemen.", done: Boolean(assistant?.prices.trim()), to: "/dashboard/train" },
    { label: "Je e-mailadres voor aanvragen ontbreekt", hint: "Zonder dit weet je niet wanneer er iets binnenkomt.", done: Boolean(assistant?.notifyEmail), to: "/dashboard/assistent" },
    { label: "Je agenda is niet gekoppeld", hint: "Dan komen afspraken vanzelf in je agenda.", done: Boolean(calendar), to: "/dashboard/assistent" },
  ];
  const ready = steps.every((s) => s.done);
  const name = user?.firstName;
  return (
    <div className="dash">
      <header className="dash-head">
        <h1>{name ? `Welkom terug, ${name}.` : "Welkom terug."}</h1>
        <p>{ready ? "Dit is wat Klerk voor je heeft gedaan." : "Nog een paar stappen en Klerk is klaar."}</p>
      </header>

      {!subscribed ? (
        <Link className="dash-banner" to="/dashboard/abonnement">
          <span>
            <strong>Start je gratis proefperiode</strong>
            <small>14 dagen gratis. Opzeggen kan altijd.</small>
          </span>
          <ArrowRight size={18} />
        </Link>
      ) : account?.status === "trialing" ? (
        <p className="dash-trial">Proefperiode: nog {daysLeft(account.trialEnd)} dagen.</p>
      ) : null}

      <Status steps={steps} />

      <section className="dash-stats">
        <Stat label="Aanvragen" value={counts.requests} note="deze maand" />
        <Stat label="Afspraken" value={counts.appointments} note="deze maand" />
      </section>

      <section className="dash-card">
        <div className="dash-card-head">
          <h2>Laatste aanvragen</h2>
          {latest.length > 0 && (
            <Link className="dash-link" to="/dashboard/aanvragen">
              Alles bekijken <ArrowRight size={14} />
            </Link>
          )}
        </div>
        {latest.length === 0 ? (
          <p className="dash-empty">
            Nog geen aanvragen. Zodra een bezoeker een afspraak of offerte vraagt, staat die hier.
          </p>
        ) : (
          <div className="dash-list">
            {latest.map((r) => (
              <RequestCard key={r.id} r={r} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default function DashboardIndexPage() {
  return (
    <Suspense>
      <Overview />
    </Suspense>
  );
}
