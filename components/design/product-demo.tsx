"use client";

import { useEffect, useState } from "react";
import { ArrowUp, CalendarDays, Check, MessageSquare, Mic, Sparkles } from "lucide-react";

const examples = [
  {
    question: "Welke documenten moet ik aanleveren?",
    answer:
      "Voor je administratie ontvangen we graag je inkoop- en verkoopfacturen, bankafschriften en eventuele bonnetjes. Wil je een afspraak maken om dit samen door te nemen?",
    label: "Vraag beantwoord",
    icon: MessageSquare,
  },
  {
    question: "Ik wil graag een kennismaking plannen",
    answer:
      "Natuurlijk! Voor een kennismaking van 30 minuten zijn er bijvoorbeeld deze momenten beschikbaar. Welk moment komt je het beste uit?",
    label: "Afspraak inplannen",
    icon: CalendarDays,
  },
  {
    question: "Kunnen jullie een offerte maken?",
    answer:
      "Ik help je graag op weg. Gaat het om een eenmanszaak of een bv? Dan kan ik de juiste gegevens verzamelen voor een passende offerte.",
    label: "Offerte voorbereiden",
    icon: Sparkles,
  },
];

type Phase = "typingQ" | "sentQ" | "thinking" | "typingA" | "hold";

const TYPE_Q = 38;
const TYPE_A = 16;

export function ProductDemo({ expanded = false }: { expanded?: boolean }) {
  const [selected, setSelected] = useState(0);
  // Plays through the examples on its own, until the visitor touches the chat.
  const [auto, setAuto] = useState(true);
  const [phase, setPhase] = useState<Phase>("typingQ");
  const [chars, setChars] = useState(0);
  const [custom, setCustom] = useState("");
  const [sent, setSent] = useState("");
  const [booked, setBooked] = useState("");
  const example = examples[selected] ?? examples[0]!;
  const Icon = example.icon;

  useEffect(() => {
    if (!auto) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number, fn: () => void) => setTimeout(fn, reduced ? 0 : ms);
    let id: ReturnType<typeof setTimeout>;
    if (reduced) {
      id = setTimeout(() => setAuto(false), 0);
    } else if (phase === "typingQ") {
      if (chars < example.question.length) id = wait(TYPE_Q, () => setChars((c) => c + 1));
      else id = wait(500, () => setPhase("sentQ"));
    } else if (phase === "sentQ") {
      id = wait(500, () => setPhase("thinking"));
    } else if (phase === "thinking") {
      id = wait(1000, () => {
        setChars(0);
        setPhase("typingA");
      });
    } else if (phase === "typingA") {
      if (chars < example.answer.length) id = wait(TYPE_A, () => setChars((c) => c + 1));
      else id = wait(300, () => setPhase("hold"));
    } else {
      id = wait(4200, () => {
        setSelected((i) => (i + 1) % examples.length);
        setChars(0);
        setPhase("typingQ");
      });
    }
    return () => clearTimeout(id);
  }, [auto, phase, chars, example.question.length, example.answer.length]);

  const typingQ = auto && phase === "typingQ";
  const visitorShown = !auto || phase !== "typingQ";
  const answerShown = !auto || phase === "thinking" || phase === "typingA" || phase === "hold";
  const done = !auto || phase === "hold";
  return (
    <div className={`product-demo ${expanded ? "expanded" : ""}`} onPointerDown={() => setAuto(false)}>
      <div className="demo-top">
        <div className="demo-identity">
          <div className="assistant-avatar">
            <Sparkles size={19} />
          </div>
          <div>
            <strong>Je slimme website-assistent</strong>
            <span>
              <i /> Online · staat voor je klaar
            </span>
          </div>
        </div>
        <span className="demo-badge">INTERACTIEVE DEMO</span>
      </div>
      <div className="demo-conversation" aria-live="polite">
        <div className="demo-day">Een gesprek, minder werk.</div>
        <div className="chat-line assistant">
          <div className="tiny-avatar">
            <Sparkles size={12} />
          </div>
          <div className="chat-bubble">
            Welkom! Ik ben de digitale assistent van deze website. Waar kan ik je mee helpen?{" "}
            <span className="bubble-time">09:41</span>
          </div>
        </div>
        <div className={visitorShown ? "chat-line visitor" : "chat-line visitor pending"}>
          <div className="chat-bubble">
            {sent || example.question}
            <span className="bubble-time">
              09:42 <Check size={11} />
            </span>
          </div>
        </div>
        <div className={answerShown ? "chat-line assistant" : "chat-line assistant pending"}>
          <div className="tiny-avatar">
            <Sparkles size={12} />
          </div>
          <div className={auto ? "chat-bubble has-typed" : "chat-bubble"}>
            {auto ? (
              <>
                <span className="ghost">{example.answer}</span>
                <span className="typed">
                  {phase === "thinking" ? (
                    <span className="typing-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <>
                      {phase === "typingA" ? example.answer.slice(0, chars) : phase === "hold" ? example.answer : ""}
                      {phase === "typingA" && <b className="typing-caret" />}
                    </>
                  )}
                </span>
              </>
            ) : sent ? (
              "Dit is een voorbeelddemo. Een echte Klerk gebruikt de informatie van jouw bedrijf om deze vraag te beantwoorden. Probeer hieronder ook een voorbeeldvraag."
            ) : (
              example.answer
            )}
            {selected === 1 && !sent && (
              <div className={done ? "time-options" : "time-options pending"}>
                {["Di 12 jan · 10:00", "Wo 13 jan · 14:30"].map((time) => (
                  <button key={time} onClick={() => setBooked(time)}>
                    {booked === time ? <Check size={12} /> : <CalendarDays size={12} />}
                    {time}
                  </button>
                ))}
              </div>
            )}
            <span className={done ? "bubble-time" : "bubble-time pending"}>09:42</span>
          </div>
        </div>
        <div className={done ? "demo-outcome" : "demo-outcome pending"}>
          <span>
            <Icon size={13} />
            {booked && selected === 1 ? `Voorbeeldafspraak: ${booked}` : example.label}
          </span>
          <Check size={13} />
        </div>
      </div>
      <div className="demo-controls">
        <form
          className="demo-input"
          onSubmit={(event) => {
            event.preventDefault();
            if (custom.trim()) {
              setSent(custom.trim());
              setCustom("");
            }
          }}
        >
          <input
            aria-label="Je bericht voor de demo"
            placeholder="Stel je vraag…"
            value={typingQ ? example.question.slice(0, chars) : custom}
            onFocus={() => setAuto(false)}
            onChange={(event) => {
              setAuto(false);
              setCustom(event.target.value);
            }}
          />
          <span className={typingQ ? "demo-mic listening" : "demo-mic"} aria-hidden="true">
            <Mic size={12} />
          </span>
          <button aria-label="Bericht versturen" type="submit" disabled={!custom.trim()}>
            <ArrowUp size={17} />
          </button>
        </form>
        <div className="demo-credit">
          <Sparkles size={10} /> Met de kennis van jouw bedrijf. Aangedreven door Klerk AI.
        </div>
      </div>
    </div>
  );
}
