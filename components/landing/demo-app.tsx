"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Dict, Locale } from "@/lib/i18n";
import type { DemoData } from "@/lib/demo/types";
import { DemoStage } from "./demo-stage";

type ErrorKey = keyof Dict["demo"]["errors"];

export function DemoApp({ t, lang }: { t: Dict; lang: Locale }) {
  const d = t.demo;
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [data, setData] = useState<DemoData | null>(null);
  const [share, setShare] = useState<"idle" | "saving" | "copied" | "error">("idle");
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    if (!loading) return;
    const id = setInterval(() => setStep((s) => Math.min(s + 1, d.steps.length - 1)), 3500);
    return () => clearInterval(id);
  }, [loading, d.steps.length]);

  function create(e: React.FormEvent) {
    e.preventDefault();
    void start(url);
  }


  async function copyLink() {
    if (!data || share === "saving") return;
    setShare("saving");
    try {
      const res = await fetch("/api/demo/share", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ data, lang }),
      });
      const json = (await res.json()) as { url?: string };
      if (!res.ok || !json.url) throw new Error("share failed");
      setShareUrl(json.url);
      await navigator.clipboard.writeText(json.url).catch(() => {});
      setShare("copied");
    } catch {
      setShare("error");
    }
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
        body: JSON.stringify({ url: value, viewport: { w: window.innerWidth, h: window.innerHeight } }),
      });
      const json = (await res.json()) as DemoData & { error?: ErrorKey };
      if (!res.ok) {
        setError(json.error && json.error in d.errors ? json.error : "server");
      } else {
        setShare("idle");
        setShareUrl("");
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

  if (data) {
    return (
      <DemoStage
        data={data}
        lang={lang}
        d={d}
        controls={
          <>
            <button
              onClick={() => {
                setData(null);
                setShare("idle");
              }}
              className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-medium hover:bg-white/25"
            >
              <RotateCcw className="size-3.5" /> {d.newDemo}
            </button>
            <button
              onClick={copyLink}
              disabled={share === "saving"}
              className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-medium text-ink hover:bg-white/90 disabled:opacity-70"
            >
              {share === "saving" ? <Loader2 className="size-3.5 animate-spin" /> : share === "copied" ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
              {share === "copied" ? d.copied : share === "error" ? d.shareError : d.copyLink}
            </button>
            {shareUrl && <span className="hidden max-w-48 truncate pl-1 text-white/80 md:inline">{shareUrl.replace(/^https?:\/\//, "")}</span>}
          </>
        }
      />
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
