"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AudioLines, Mic, SendHorizontal, Sparkles, X } from "lucide-react";
import { getRecognition, type Recognition } from "@/lib/speech";
import { speechLocales, type Dict, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Waveform } from "./waveform";

type Message = { role: "user" | "assistant"; text: string };

const TYPE_SPEED = 14;

export function DemoChat({
  name,
  greeting,
  quickReplies,
  knowledge,
  lang,
  labels,
}: {
  name: string;
  greeting: string;
  quickReplies: string[];
  knowledge: string;
  lang: Locale;
  labels: Dict["demo"]["chat"];
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [chars, setChars] = useState(0);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognition = useRef<Recognition | null>(null);
  const canListen = useSyncExternalStore(
    () => () => {},
    () => Boolean(getRecognition()),
    () => false,
  );

  useEffect(() => {
    if (pending === null) return;
    if (chars < pending.length) {
      const id = setTimeout(() => setChars((c) => c + 1), TYPE_SPEED);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: pending }]);
      setPending(null);
      setChars(0);
    }, 150);
    return () => clearTimeout(id);
  }, [pending, chars]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, thinking, chars, open]);

  useEffect(() => () => recognition.current?.stop(), []);

  async function ask(question: string, base: Message[]) {
    const convo = [...base, { role: "user" as const, text: question }];
    setMessages(convo);
    setThinking(true);
    let reply = labels.error;
    try {
      const res = await fetch("/api/demo/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          knowledge,
          messages: convo.slice(1).map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      if (res.ok) reply = ((await res.json()) as { text?: string }).text || reply;
    } catch {
      // keep the friendly error reply
    }
    setThinking(false);
    setChars(0);
    setPending(reply);
  }

  function openChat(question?: string) {
    setOpen(true);
    if (messages.length > 0 || pending !== null) return;
    if (question) {
      // Opened from a bubble: the greeting is already there, go straight to the answer.
      const base: Message[] = [{ role: "assistant", text: greeting }];
      setMessages(base);
      void ask(question, base);
    } else {
      setChars(0);
      setPending(greeting);
    }
  }

  function submit(text = input) {
    const q = text.trim();
    if (!q || thinking || pending !== null) return;
    setInput("");
    void ask(q, messages);
  }

  function toggleMic() {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const Ctor = getRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = speechLocales[lang];
    rec.interimResults = true;
    let finalText = "";
    rec.onresult = (e) => {
      finalText = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join("");
      setInput(finalText);
    };
    rec.onend = () => {
      setListening(false);
      if (finalText.trim()) submit(finalText);
    };
    rec.onerror = () => setListening(false);
    recognition.current = rec;
    setListening(true);
    rec.start();
  }

  const busy = thinking || pending !== null;
  const showChips = messages.length === 1 && !busy;
  const fresh = messages.length === 0 && pending === null;

  if (!open) {
    return (
      <div className="fixed bottom-4 left-4 z-[70] flex flex-col items-start gap-2.5 md:bottom-6 md:left-6">
        {fresh &&
          quickReplies.map((q, i) => (
            <button
              key={q}
              onClick={() => openChat(q)}
              className={cn(
                "animate-in fade-in slide-in-from-bottom-3 max-w-[80vw] rounded-2xl bg-(--demo-soft) px-4 py-2.5 text-left text-[0.95rem] text-ink shadow-lg ring-1 ring-black/5 transition hover:brightness-95 duration-500 [animation-fill-mode:backwards]",
                i === 0 && "[animation-delay:1200ms]",
                i === 1 && "[animation-delay:1400ms]",
                i === 2 && "[animation-delay:1600ms]",
                i >= 3 && "[animation-delay:1800ms]",
              )}
            >
              {q}
            </button>
          ))}
        <button
          onClick={() => openChat()}
          aria-label={labels.open}
          className="animate-in fade-in zoom-in-50 flex size-14 items-center justify-center rounded-full bg-(--demo-brand) text-(--demo-on) shadow-xl duration-500 [animation-delay:1000ms] [animation-fill-mode:backwards] hover:scale-105"
        >
          <AudioLines className="size-6" />
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 fixed inset-x-3 bottom-3 z-[70] flex h-[78dvh] max-h-[40rem] flex-col overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-2xl shadow-black/30 duration-300 md:inset-x-auto md:bottom-6 md:left-6 md:h-[36rem] md:w-[26rem]">
      <div className="relative flex items-center gap-4 overflow-hidden bg-linear-to-r from-(--demo-brand) to-(--demo-light) px-5 py-4 text-(--demo-on)">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shimmer bg-linear-to-r from-transparent via-white/25 to-transparent motion-reduce:hidden"
        />
        <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-(--demo-brand)">
          <Sparkles className="size-5" />
        </div>
        <div className="relative min-w-0 flex-1">
          <p className="truncate text-sm font-bold tracking-widest uppercase">
            {labels.titlePrefix} {name}
          </p>
          <p className="text-xs opacity-80">{labels.subtitle}</p>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label={labels.close}
          className="relative rounded-full p-1.5 opacity-90 hover:bg-white/15"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-5 text-[0.95rem]">
        {messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "max-w-[88%] rounded-2xl px-4 py-2.5 whitespace-pre-line",
              m.role === "user" ? "ml-auto rounded-br-sm bg-(--demo-soft)" : "rounded-bl-sm bg-muted",
            )}
          >
            {m.text}
          </div>
        ))}
        {thinking && (
          <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-muted px-4 py-3.5">
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
          </div>
        )}
        {pending !== null && (
          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5 whitespace-pre-line">
            {pending.slice(0, chars)}
            <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-blink bg-foreground" />
          </div>
        )}
        {showChips && (
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => submit(q)}
                className="animate-in fade-in slide-in-from-bottom-1 rounded-full bg-(--demo-soft) px-3.5 py-1.5 text-sm text-ink transition hover:brightness-95"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex items-center gap-2 border-t px-3 py-3"
      >
        <div className="flex min-h-11 flex-1 items-center gap-2 rounded-full border bg-background px-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={listening ? labels.listening : labels.placeholder}
            disabled={busy}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {listening && <Waveform className="h-6 w-14 shrink-0 scale-y-50" />}
        </div>
        {canListen && (
          <button
            type="button"
            onClick={toggleMic}
            aria-label={labels.mic}
            className="relative flex size-11 shrink-0 items-center justify-center rounded-full border text-muted-foreground hover:text-foreground"
          >
            {listening && <span className="absolute inset-0 animate-ring rounded-full bg-(--demo-brand)/30 motion-reduce:hidden" />}
            <Mic className={cn("relative size-5", listening && "text-(--demo-brand)")} />
          </button>
        )}
        <button
          type="submit"
          aria-label={labels.send}
          disabled={busy || !input.trim()}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--demo-brand) text-(--demo-on) disabled:opacity-40"
        >
          <SendHorizontal className="size-5" />
        </button>
      </form>
    </div>
  );
}
