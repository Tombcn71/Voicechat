"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, FileText, Globe2, Loader2, Sparkles, Trash2, Upload } from "lucide-react";
import { Link } from "./link";
import { CalendarSetup } from "./calendar-setup";
import { toast } from "./toast";

export type AssistantView = {
  key: string;
  siteUrl: string;
  name: string;
  assistantName: string;
  position: "left" | "right";
  prices: string;
  notifyEmail: string;
};

type Patch = { position?: "left" | "right"; assistantName?: string; prices?: string; notifyEmail?: string };

/** Customers always load the widget from the live site, wherever the dashboard is opened. */
const SITE = "https://www.klerkai.nl";

async function patchAssistant(body: Patch): Promise<AssistantView | null> {
  const res = await fetch("/api/assistant", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const json = (await res.json().catch(() => null)) as { assistant?: AssistantView | null } | null;
  return res.ok && json?.assistant ? json.assistant : null;
}

const ERRORS: Record<string, string> = {
  size: "Dit bestand is te groot (maximaal 5 MB).",
  type: "Dit bestandstype kan ik niet lezen.",
  empty: "In dit bestand staat geen tekst die ik kan lezen (een scan?).",
  full: "Je hebt het maximum aantal documenten bereikt.",
  read: "Dit bestand kon ik niet lezen.",
  rate: "Even rustig aan. Probeer het zo nog eens.",
};

type DocFile = { id: string; name: string; chars: number };

/** Train Klerk AI: the website, the prices, the documents. */
export function TrainSetup({ initial }: { initial: AssistantView | null }) {
  const [assistant, setAssistant] = useState<AssistantView | null>(initial);
  const [url, setUrl] = useState(initial?.siteUrl ?? "");
  const [reading, setReading] = useState<"idle" | "reading" | "failed">("idle");
  const [prices, setPrices] = useState(initial?.prices ?? "");
  const [pricesState, setPricesState] = useState<"idle" | "reading" | "saved" | "error">("idle");
  const [pricesNote, setPricesNote] = useState("");
  const [docs, setDocs] = useState<DocFile[]>([]);
  const [docBusy, setDocBusy] = useState(false);
  const priceInput = useRef<HTMLInputElement>(null);
  const docInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!initial) return;
    let alive = true;
    fetch("/api/assistant/documents")
      .then((r) => (r.ok ? (r.json() as Promise<{ files: DocFile[] }>) : null))
      .then((j) => alive && j && setDocs(j.files))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [initial]);

  async function read(e?: React.FormEvent) {
    e?.preventDefault();
    if (!url.trim() || reading === "reading") return;
    setReading("reading");
    try {
      const res = await fetch("/api/assistant", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url }) });
      const json = (await res.json().catch(() => null)) as { assistant?: AssistantView } | null;
      if (res.ok && json?.assistant) {
        setAssistant(json.assistant);
        setReading("idle");
        toast(`Klerk kent nu ${json.assistant.name}.`);
        return;
      }
    } catch {
      // falls through
    }
    setReading("failed");
    toast("Die website kon ik niet lezen. Controleer het adres en probeer het nog eens.", "error");
  }

  async function uploadPrices(file: File) {
    setPricesState("reading");
    setPricesNote("");
    const form = new FormData();
    form.set("file", file);
    const res = await fetch("/api/assistant/prices", { method: "POST", body: form }).catch(() => null);
    const json = (await res?.json().catch(() => null)) as { lines?: string[]; error?: string } | null;
    if (!res?.ok || !json?.lines) {
      setPricesState("error");
      toast(ERRORS[json?.error ?? "read"] ?? ERRORS.read, "error");
      return;
    }
    if (json.lines.length === 0) {
      setPricesState("error");
      toast("Ik vond geen prijzen in dit bestand. Controleer het bestand of typ ze hieronder.", "error");
      return;
    }
    setPrices((p) => [p.trim(), ...json.lines!].filter(Boolean).join("\n"));
    setPricesState("idle");
    setPricesNote(`${json.lines.length} prijzen gevonden. Controleer ze hieronder en klik op Opslaan.`);
    toast(`${json.lines.length} prijzen gevonden. Controleer ze en klik op Opslaan.`);
  }

  async function savePrices() {
    const a = await patchAssistant({ prices });
    if (a) {
      setAssistant(a);
      setPricesState("saved");
      setPricesNote("");
      toast("Je prijzen zijn opgeslagen.");
    } else {
      setPricesState("error");
      toast("Opslaan is niet gelukt. Probeer het nog eens.", "error");
    }
  }

  async function uploadDocs(files: FileList) {
    setDocBusy(true);
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.set("file", file);
      const res = await fetch("/api/assistant/documents", { method: "POST", body: form }).catch(() => null);
      const json = (await res?.json().catch(() => null)) as { files?: DocFile[]; error?: string } | null;
      if (res?.ok && json?.files) {
        setDocs(json.files);
        toast(`${file.name} is toegevoegd. Klerk kent het nu.`);
      } else {
        toast(`${file.name}: ${ERRORS[json?.error ?? "read"] ?? ERRORS.read}`, "error");
        break;
      }
    }
    setDocBusy(false);
  }

  async function removeDoc(id: string) {
    const res = await fetch(`/api/assistant/documents?id=${id}`, { method: "DELETE" });
    const json = (await res.json().catch(() => null)) as { files?: DocFile[] } | null;
    if (res.ok && json?.files) {
      setDocs(json.files);
      toast("Document verwijderd.");
    }
  }

  return (
    <div className="setup-stack">
      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>1. Je website</h2>
            <p>Klerk leest je website en weet daarna alles wat jouw bezoekers vragen.</p>
          </div>
          <Globe2 size={20} />
        </div>
        <form className="setup-form" onSubmit={read}>
          <input
            type="text"
            inputMode="url"
            placeholder="www.jouwbedrijf.nl"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-label="Website-adres"
            disabled={reading === "reading"}
          />
          <button className="button button-dark" type="submit" disabled={reading === "reading" || !url.trim()}>
            {reading === "reading" ? (
              <>
                <Loader2 size={16} className="spin" /> Klerk leest je website…
              </>
            ) : assistant ? (
              "Opnieuw inlezen"
            ) : (
              <>
                <Sparkles size={16} /> Train Klerk AI
              </>
            )}
          </button>
        </form>
        {reading === "reading" && <p className="setup-note">Dit duurt ongeveer een minuut. Je kunt dit venster open laten staan.</p>}
        {assistant && reading !== "reading" && (
          <p className="setup-note">
            <Check size={14} /> Klerk kent nu {assistant.name}.
          </p>
        )}
      </article>

      {assistant && (
        <>
          <article className="saas-card setup-card">
            <div className="card-heading">
              <div>
                <h2>2. Je prijzen</h2>
                <p>Upload je prijslijst of typ ze. Klerk noemt ze aan je bezoekers en rekent er een offerte mee uit.</p>
              </div>
            </div>
            <div className="setup-form">
              <input
                ref={priceInput}
                type="file"
                accept=".pdf,.xlsx,.csv,.txt"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (f) void uploadPrices(f);
                }}
              />
              <button className="button button-outline" onClick={() => priceInput.current?.click()} disabled={pricesState === "reading"}>
                {pricesState === "reading" ? (
                  <>
                    <Loader2 size={15} className="spin" /> Klerk leest je bestand…
                  </>
                ) : (
                  <>
                    <Upload size={15} /> Prijslijst uploaden
                  </>
                )}
              </button>
              <small className="setup-hint">PDF, Excel of CSV</small>
            </div>
            <textarea
              className="setup-textarea"
              rows={7}
              value={prices}
              maxLength={6000}
              placeholder={"Jaarrekening eenmanszaak: € 450\nBTW-aangifte per kwartaal: € 85\nAdvies per uur: € 95"}
              onChange={(e) => {
                setPrices(e.target.value);
                setPricesState("idle");
              }}
              aria-label="Je prijzen"
            />
            <small className="setup-hint">Eén dienst per regel: de naam, een dubbele punt en de prijs.</small>
            <div className="setup-form">
              <button className="button button-dark" onClick={() => void savePrices()} disabled={pricesState === "reading"}>
                Opslaan
              </button>
            </div>
            {pricesNote && <p className="setup-note">{pricesNote}</p>}
          </article>

          <article className="saas-card setup-card">
            <div className="card-heading">
              <div>
                <h2>3. Je documenten</h2>
                <p>Een brochure, je voorwaarden, je werkwijze. Klerk leest ze en gebruikt ze in zijn antwoorden.</p>
              </div>
              <FileText size={20} />
            </div>
            {docs.length > 0 && (
              <ul className="doc-list">
                {docs.map((d) => (
                  <li key={d.id}>
                    <FileText size={16} />
                    <span>{d.name}</span>
                    <button aria-label={`${d.name} verwijderen`} onClick={() => void removeDoc(d.id)}>
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="setup-form">
              <input
                ref={docInput}
                type="file"
                accept=".pdf,.txt"
                multiple
                hidden
                onChange={(e) => {
                  const f = e.target.files;
                  if (f && f.length > 0) void uploadDocs(f);
                  e.target.value = "";
                }}
              />
              <button className="button button-outline" onClick={() => docInput.current?.click()} disabled={docBusy}>
                {docBusy ? (
                  <>
                    <Loader2 size={15} className="spin" /> Klerk leest…
                  </>
                ) : (
                  <>
                    <Upload size={15} /> Document uploaden
                  </>
                )}
              </button>
              <small className="setup-hint">PDF of tekstbestand, maximaal 5 MB</small>
            </div>
          </article>
        </>
      )}
    </div>
  );
}

/** Agenda & website: where requests go, the agenda, the line for the website. */
export function ConnectSetup({ initial }: { initial: AssistantView | null }) {
  const [assistant, setAssistant] = useState<AssistantView | null>(initial);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(initial?.assistantName ?? "");
  const [email, setEmail] = useState(initial?.notifyEmail ?? "");

  if (!assistant) {
    return (
      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>Eerst Klerk trainen</h2>
            <p>Klerk moet je website kennen voordat je hem kunt koppelen.</p>
          </div>
        </div>
        <div className="setup-form">
          <Link className="button button-dark" to="/dashboard/train">
            <Sparkles size={16} /> Train Klerk AI
          </Link>
        </div>
      </article>
    );
  }

  const snippet = `<script src="${SITE}/widget.js" data-key="${assistant.key}" async></script>`;

  return (
    <div className="setup-stack">
      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>1. Waar sturen we aanvragen naartoe?</h2>
            <p>Elke aanvraag en afspraak krijg je per e-mail. Komt een mail in je spam, markeer hem dan als veilig.</p>
          </div>
        </div>
        <div className="setup-form">
          <input
            type="email"
            value={email}
            placeholder="info@jouwbedrijf.nl"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            aria-label="E-mailadres voor aanvragen"
          />
          <button
            className="button button-dark"
            onClick={async () => {
              const a = await patchAssistant({ notifyEmail: email });
              if (a) setAssistant(a);
              toast(a ? "Je e-mailadres is opgeslagen." : "Dit e-mailadres klopt niet. Controleer het en probeer het opnieuw.", a ? "ok" : "error");
            }}
          >
            Opslaan
          </button>
        </div>
      </article>

      <CalendarSetup />

      <article className="saas-card setup-card">
        <div className="card-heading">
          <div>
            <h2>3. Zet Klerk op je website</h2>
            <p>Plak deze regel in je website, vlak voor het sluiten van de body. Klerk zweeft dan over je pagina.</p>
          </div>
        </div>
        <div className="install-code">
          <code>{snippet}</code>
          <button
            className="button button-outline"
            onClick={() => {
              void navigator.clipboard.writeText(snippet);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? (
              <>
                <Check size={15} /> Gekopieerd
              </>
            ) : (
              <>
                <Copy size={15} /> Kopieer
              </>
            )}
          </button>
        </div>

        <div className="setup-options">
          <div>
            <strong>Waar staat de knop op een computer?</strong>
            <div className="segmented" role="group" aria-label="Plek van de knop">
              {(["left", "right"] as const).map((side) => (
                <button
                  key={side}
                  className={assistant.position === side ? "active" : ""}
                  onClick={async () => {
                    const a = await patchAssistant({ position: side });
                    if (a) setAssistant(a);
                    toast(a ? "De plek van de knop is opgeslagen." : "Opslaan is niet gelukt.", a ? "ok" : "error");
                  }}
                  aria-pressed={assistant.position === side}
                >
                  {side === "left" ? "Links onder" : "Rechts onder"}
                </button>
              ))}
            </div>
            <small>Op een telefoon staat de knop altijd in het midden.</small>
          </div>
          <div>
            <strong>Naam op de knop</strong>
            <div className="setup-form">
              <input
                type="text"
                value={name}
                placeholder="Klerk"
                maxLength={40}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                aria-label="Naam van de assistent"
              />
              <button
                className="button button-outline"
                onClick={async () => {
                  const a = await patchAssistant({ assistantName: name });
                  if (a) setAssistant(a);
                  toast(a ? "De naam op de knop is opgeslagen." : "Opslaan is niet gelukt.", a ? "ok" : "error");
                }}
              >
                Opslaan
              </button>
            </div>
            <small>De knop zegt: &ldquo;Vraag het {name.trim() || "Klerk"}&rdquo;.</small>
          </div>
        </div>
      </article>
    </div>
  );
}
