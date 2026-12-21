"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Dict, Locale } from "@/lib/i18n";
import type { DemoResponse } from "@/lib/demo/types";
import { DemoStage } from "./demo-stage";

type ErrorKey = keyof Dict["demo"]["errors"];

export function DemoApp({ t, lang }: { t: Dict; lang: Locale }) {
  const d = t.demo;
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [data, setData] = useState<DemoResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const linkRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!loading) return;
    const id = setInterval(() => setStep((s) => Math.min(s + 1, d.steps.length - 1)), 3500);
    return () => clearInterval(id);
  }, [loading, d.steps.length]);

  function create(e: React.FormEvent) {
    e.preventDefault();
    void start(url);
  }


  async function copy(link: string) {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Clipboard API blocked (http, iframe, permissions): select the text and use the old way.
      linkRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function start(value: string) {
    if (!value.trim() || loading) return;
    setUrl(value);
    setError(null);
    setStep(0);
    setLoading(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: value, lang }),
      });
      const json = (await res.json()) as DemoResponse & { error?: ErrorKey };
      if (!res.ok) {
        setError(json.error && json.error in d.errors ? json.error : "server");
      } else {
        setCopied(false);
        setData(json);
      }
    } catch {
      setError("server");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const fromHero = new URLSearchParams(window.location.search).get("url");
    if (!fromHero) return;
    const id = setTimeout(() => void start(fromHero), 0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // No short link (storage unavailable): just show the demo itself.
  if (data && !data.shareUrl) return <DemoStage data={data} lang={lang} d={d} />;

  if (data?.shareUrl) {
    const link = data.shareUrl;
    return (
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_50%_20%,var(--color-blush),transparent)]"
        />
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:py-24">
          <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Check className="size-6" />
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{d.ready.title}</h1>
          <p className="mt-2 text-lg font-medium text-muted-foreground">{data.site.name}</p>

          <div className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-full border-2 border-brand/30 bg-background p-2 pl-5 shadow-lg shadow-brand/10">
            <input
              ref={linkRef}
              readOnly
              value={link}
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
              aria-label={link}
              className="h-11 min-w-0 flex-1 bg-transparent text-base font-medium outline-none"
            />
            <button
              onClick={() => copy(link)}
              className="relative flex h-11 shrink-0 items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-brand to-brand-glow px-6 font-semibold text-white shadow-md transition hover:brightness-105"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? d.ready.copied : d.ready.copy}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center gap-2 rounded-full border-2 border-brand-glow bg-background px-6 font-semibold text-brand transition hover:bg-brand-soft"
            >
              <ExternalLink className="size-4" /> {d.ready.open}
            </a>
            <button
              onClick={() => setData(null)}
              className="flex h-11 items-center gap-2 rounded-full px-5 font-medium text-muted-foreground transition hover:text-foreground"
            >
              <RotateCcw className="size-4" /> {d.ready.again}
            </button>
          </div>

          {data.screenshot && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-10 block w-full max-w-2xl overflow-hidden rounded-2xl border bg-card shadow-xl shadow-brand/10 transition hover:shadow-2xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.screenshot} alt={data.site.name} className="aspect-[16/10] w-full object-cover object-top" />
            </a>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_50%_20%,var(--color-blush),transparent)]"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-32">
        <Badge variant="secondary" className="mb-8 gap-1.5 rounded-full bg-brand-soft px-3 py-3 text-sm text-ink">
          <span className="size-1.5 rounded-full bg-brand" />
          {d.badge}
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">{d.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{d.subtitle}</p>

        <form onSubmit={create} className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={d.placeholder}
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            disabled={loading}
            aria-label={d.placeholder}
            className="h-14 min-w-0 flex-1 rounded-full border-2 bg-background px-6 text-base outline-none focus:border-brand disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="relative flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-brand to-brand-glow px-8 text-base font-semibold text-white shadow-md transition hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden"
            />
            {loading ? <Loader2 className="relative size-5 animate-spin" /> : <Sparkles className="relative size-5" />}
            <span className="relative">{loading ? d.steps[step] : d.button}</span>
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-5 text-sm text-destructive">
            {d.errors[error]}
          </p>
        )}
        <p className="mt-6 text-sm text-muted-foreground">{d.hint}</p>
      </div>
    </section>
  );
}
