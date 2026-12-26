"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, Globe2, Loader2, Sparkles } from "lucide-react";

export type AssistantView = {
  key: string;
  siteUrl: string;
  name: string;
  assistantName: string;
  position: "left" | "right";
};

type Phase = "idle" | "reading" | "failed";

/** Setup in two steps: the website goes in, one line goes onto the website. */
export function AssistantSetup({ initial }: { initial: AssistantView | null }) {
  const [assistant, setAssistant] = useState<AssistantView | null>(initial);
  const [url, setUrl] = useState(initial?.siteUrl ?? "");
  const [phase, setPhase] = useState<Phase>("idle");
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(initial?.assistantName ?? "");
  const [saved, setSaved] = useState(false);
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => "https://www.klerkai.nl",
  );

  async function read(e?: React.FormEvent) {
    e?.preventDefault();
    if (!url.trim() || phase === "reading") return;
    setPhase("reading");
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = (await res.json().catch(() => null)) as { assistant?: AssistantView } | null;
      if (res.ok && json?.assistant) {
        setAssistant(json.assistant);
        setPhase("idle");
        return;
      }
    } catch {
      // falls through
    }
    setPhase("failed");
  }

  async function patch(body: { position?: "left" | "right"; assistantName?: string }) {
    const res = await fetch("/api/assistant", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => null)) as { assistant?: AssistantView | null } | null;
    if (res.ok && json?.assistant) {
      setAssistant(json.assistant);
      return true;
    }
    return false;
  }

  const snippet = assistant
    ? `<script src="${origin}/widget.js" data-key="${assistant.key}" async></script>`
    : "";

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
            disabled={phase === "reading"}
          />
          <button className="button button-dark" type="submit" disabled={phase === "reading" || !url.trim()}>
            {phase === "reading" ? (
              <>
                <Loader2 size={16} className="spin" /> Klerk leest je website…
              </>
            ) : assistant ? (
              "Opnieuw inlezen"
            ) : (
              <>
                <Sparkles size={16} /> Zet Klerk klaar
              </>
            )}
          </button>
        </form>
        {phase === "reading" && <p className="setup-note">Dit duurt ongeveer een minuut. Je kunt dit venster open laten staan.</p>}
        {phase === "failed" && (
          <p className="setup-note" role="alert">
            Die website kon ik niet lezen. Controleer het adres en probeer het nog eens.
          </p>
        )}
        {assistant && phase !== "reading" && (
          <p className="setup-note">
            <Check size={14} /> Klerk kent nu {assistant.name}.
          </p>
        )}
      </article>

      {assistant && (
        <article className="saas-card setup-card">
          <div className="card-heading">
            <div>
              <h2>2. Zet Klerk op je website</h2>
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
                    onClick={() => void patch({ position: side })}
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
                    setSaved(false);
                  }}
                  aria-label="Naam van de assistent"
                />
                <button
                  className="button button-outline"
                  onClick={async () => setSaved(await patch({ assistantName: name }))}
                >
                  {saved ? "Opgeslagen" : "Opslaan"}
                </button>
              </div>
              <small>De knop zegt: &ldquo;Vraag het {name.trim() || "Klerk"}&rdquo;.</small>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
