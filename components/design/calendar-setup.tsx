"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "./toast";

type Settings = { days: number[]; startHour: number; endHour: number; minutes: number; mode: "direct" | "ask" };
type View = {
  connection: { provider: "google" | "microsoft"; account: string; settings: Settings } | null;
  available: { google: boolean; microsoft: boolean };
};

const DAYS = ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"];
const MINUTES = [15, 30, 45, 60, 90, 120];
const NAME = { google: "Google Agenda", microsoft: "Outlook" } as const;

const outcome = () => new URLSearchParams(window.location.search).get("agenda");

/** Connect the agenda and choose three things: which days and hours, how long, and whether Klerk books straight away. */
export function CalendarSetup() {
  const [view, setView] = useState<View | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [busy, setBusy] = useState(false);
  const flag = useSyncExternalStore(() => () => {}, outcome, () => null);

  useEffect(() => {
    let alive = true;
    fetch("/api/calendar")
      .then((r) => (r.ok ? (r.json() as Promise<View>) : null))
      .then((v) => {
        if (!alive || !v) return;
        setView(v);
        setSettings(v.connection?.settings ?? null);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function save() {
    if (!settings) return;
    setBusy(true);
    const res = await fetch("/api/calendar", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(settings) });
    setBusy(false);
    toast(res.ok ? "Je agenda-instellingen zijn opgeslagen." : "Opslaan is niet gelukt. Probeer het nog eens.", res.ok ? "ok" : "error");
  }

  async function disconnect() {
    setBusy(true);
    const res = await fetch("/api/calendar", { method: "DELETE" });
    setBusy(false);
    if (res.ok) {
      setView((await res.json()) as View);
      setSettings(null);
      toast("Je agenda is ontkoppeld.");
    }
  }

  const change = (patch: Partial<Settings>) => setSettings((s) => (s ? { ...s, ...patch } : s));

  return (
    <article className="saas-card setup-card">
      <div className="card-heading">
        <div>
          <h2>2. Koppel je agenda</h2>
          <p>Klerk ziet wanneer je vrij bent en zet afspraken direct in je agenda.</p>
        </div>
      </div>

      {flag === "gekoppeld" && (
        <p className="setup-note">
          <Check size={14} /> Je agenda is gekoppeld.
        </p>
      )}
      {flag === "mislukt" && (
        <p className="setup-note" role="alert">
          Het koppelen is niet gelukt. Probeer het nog eens.
        </p>
      )}

      {!view && <p className="setup-note">Even laden…</p>}

      {view && !view.connection && (
        <div className="setup-form">
          {(["google", "microsoft"] as const).map((p) =>
            view.available[p] ? (
              <a key={p} className="button button-dark" href={`/api/calendar/connect/${p}`}>
                Koppel {NAME[p]}
              </a>
            ) : (
              <button key={p} className="button button-outline" disabled>
                {NAME[p]} volgt binnenkort
              </button>
            ),
          )}
        </div>
      )}

      {view?.connection && settings && (
        <div className="setup-options">
          <p className="setup-note">
            <Check size={14} /> Gekoppeld: {NAME[view.connection.provider]}
            {view.connection.account ? ` (${view.connection.account})` : ""}
          </p>
          <div>
            <strong>Op welke dagen mag Klerk afspraken maken?</strong>
            <div className="segmented" role="group" aria-label="Werkdagen">
              {DAYS.map((label, i) => (
                <button
                  key={label}
                  className={settings.days.includes(i + 1) ? "active" : ""}
                  aria-pressed={settings.days.includes(i + 1)}
                  onClick={() => {
                    const day = i + 1;
                    const days = settings.days.includes(day) ? settings.days.filter((d) => d !== day) : [...settings.days, day];
                    if (days.length > 0) change({ days: days.sort() });
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <strong>Tussen welke uren?</strong>
            <div className="setup-form">
              <select className="setup-select" value={settings.startHour} onChange={(e) => change({ startHour: Number(e.target.value) })} aria-label="Van">
                {Array.from({ length: 23 }, (_, h) => (
                  <option key={h} value={h} disabled={h >= settings.endHour}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
              <select className="setup-select" value={settings.endHour} onChange={(e) => change({ endHour: Number(e.target.value) })} aria-label="Tot">
                {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
                  <option key={h} value={h} disabled={h <= settings.startHour}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <strong>Hoe lang duurt een afspraak?</strong>
            <select className="setup-select" value={settings.minutes} onChange={(e) => change({ minutes: Number(e.target.value) })} aria-label="Duur">
              {MINUTES.map((m) => (
                <option key={m} value={m}>
                  {m} minuten
                </option>
              ))}
            </select>
          </div>
          <div>
            <strong>Wat doet Klerk met een afspraak?</strong>
            <div className="segmented" role="group" aria-label="Inplannen">
              <button className={settings.mode === "direct" ? "active" : ""} aria-pressed={settings.mode === "direct"} onClick={() => change({ mode: "direct" })}>
                Direct inplannen
              </button>
              <button className={settings.mode === "ask" ? "active" : ""} aria-pressed={settings.mode === "ask"} onClick={() => change({ mode: "ask" })}>
                Eerst aan mij vragen
              </button>
            </div>
            <small>Bij &ldquo;eerst vragen&rdquo; krijg je een bericht en zet jij de afspraak zelf in je agenda.</small>
          </div>
          <div className="setup-form">
            <button className="button button-dark" onClick={() => void save()} disabled={busy}>
              {busy ? <Loader2 size={15} className="spin" /> : "Opslaan"}
            </button>
            <button className="button button-outline" onClick={() => void disconnect()} disabled={busy}>
              Agenda ontkoppelen
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
