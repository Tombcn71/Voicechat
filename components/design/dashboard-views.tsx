import { AlertTriangle, ArrowRight, CalendarCheck, Check, FileText, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "./link";
import { euro } from "@/lib/demo/price";
import type { OwnerRequest } from "@/lib/requests";

const ZONE = "Europe/Amsterdam";
const dayTime = (d: Date) =>
  new Intl.DateTimeFormat("nl-NL", { timeZone: ZONE, weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(d);

/** "vandaag 10:42", "gisteren 09:15" or "12 januari". */
function received(d: Date): string {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("nl-NL", { timeZone: ZONE, ...o });
  const key = (x: Date) => f({ year: "numeric", month: "2-digit", day: "2-digit" }).format(x);
  const now = new Date();
  const time = f({ hour: "2-digit", minute: "2-digit" }).format(d);
  if (key(d) === key(now)) return `vandaag ${time}`;
  if (key(d) === key(new Date(now.getTime() - 86400000))) return `gisteren ${time}`;
  return f({ day: "numeric", month: "long" }).format(d);
}

export type Step = { label: string; hint: string; done: boolean; to: string };

/** One calm line when everything is connected; otherwise a notice for each thing that is not. */
export function Status({ steps }: { steps: Step[] }) {
  const missing = steps.filter((s) => !s.done);
  if (missing.length === 0) {
    return (
      <p className="dash-status">
        <span>
          <Check size={16} />
        </span>
        <strong>Alles is gekoppeld. Klerk staat klaar.</strong>
      </p>
    );
  }
  return (
    <div className="dash-alerts">
      {missing.map((s) => (
        <div key={s.label} className="dash-alert" role="alert">
          <AlertTriangle size={20} />
          <span>
            <strong>{s.label}</strong>
            <small>{s.hint}</small>
          </span>
          <Link className="dash-link" to={s.to}>
            Regel dit <ArrowRight size={14} />
          </Link>
        </div>
      ))}
    </div>
  );
}

export function Stat({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className="dash-stat">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

export function RequestCard({ r }: { r: OwnerRequest }) {
  const lines = r.items.filter((i) => i.matched);
  return (
    <article className="dash-request">
      <header>
        <div>
          <strong>{r.name}</strong>
          <span className={`dash-badge ${r.appointmentStart ? "appointment" : ""}`}>{r.appointmentStart ? "Afspraak" : "Aanvraag"}</span>
        </div>
        <small>{received(r.createdAt)}</small>
      </header>
      {r.appointmentStart && (
        <p className="dash-when">
          <CalendarCheck size={16} />
          <span className="dash-cap">{dayTime(r.appointmentStart)}</span>
          <span className="dash-note">{r.inCalendar ? "Staat in je agenda" : "Zet hem zelf in je agenda"}</span>
        </p>
      )}
      {!r.appointmentStart && r.when && (
        <p className="dash-when">
          <CalendarCheck size={16} /> Voorkeur: {r.when}
        </p>
      )}
      <p className="dash-contact">
        <a href={`tel:${r.phone.replace(/\s/g, "")}`}>
          <Phone size={14} /> {r.phone}
        </a>
        {r.email && (
          <a href={`mailto:${r.email}`}>
            <Mail size={14} /> {r.email}
          </a>
        )}
        {r.place && (
          <span>
            <MapPin size={14} /> {r.place}
          </span>
        )}
      </p>
      {(lines.length > 0 || r.description) && (
        <p className="dash-what">
          <FileText size={14} />
          <span>
            {lines.map((l) => l.matched).join(", ")}
            {r.totalCents ? ` · ${euro(r.totalCents)}${r.priceAccepted ? ", akkoord" : ""}` : ""}
            {r.description ? `${lines.length > 0 ? " — " : ""}${r.description}` : ""}
          </span>
        </p>
      )}
      {r.conversation.length > 0 && (
        <details>
          <summary>Bekijk het gesprek</summary>
          <ol>
            {r.conversation.map((m, i) => (
              <li key={i} className={m.role === "user" ? "from-visitor" : "from-klerk"}>
                <b>{m.role === "user" ? r.name : "Klerk"}</b> {m.content}
              </li>
            ))}
          </ol>
        </details>
      )}
    </article>
  );
}
