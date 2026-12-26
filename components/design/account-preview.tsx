"use client";

import { Link } from "./link";
import { ArrowLeft } from "lucide-react";
import { SignIn, SignUp } from "@clerk/nextjs";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/path";

// Clerk's forms in the colours of the site.
const appearance = {
  variables: { colorPrimary: "#14402f", borderRadius: "0.75rem", fontFamily: "inherit" },
  elements: { rootBox: "w-full", cardBox: "w-full shadow-none", card: "shadow-none border border-black/10 w-full", header: "hidden!" },
};

export function AccountPreview({ mode, lang }: { mode: "login" | "signup"; lang: Locale }) {
  return (
    <div className="site-shell">
      <main className="account-page container">
        <Link to="/" className="text-link">
          <ArrowLeft size={15} />
          Terug naar Klerk AI
        </Link>
        <div className="account-grid account-single">
          <div>
            <h1>
              {mode === "login" ? (
                <>
                  Welkom <em>terug.</em>
                </>
              ) : (
                <>
                  Aangenaam, ik ben <em>Klerk.</em>
                </>
              )}
            </h1>
            {mode === "signup" && <p className="account-lead">14 dagen gratis proberen. Opzeggen kan altijd.</p>}
            <div className="account-clerk">
              {!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
                <p className="hero-description">Inloggen is hier nog niet ingesteld.</p>
              ) : mode === "login" ? (
                <SignIn
                  routing="path"
                  path={localePath(lang, "/inloggen")}
                  signUpUrl={localePath(lang, "/aanmelden")}
                  fallbackRedirectUrl={localePath(lang, "/dashboard")}
                  appearance={appearance}
                />
              ) : (
                <SignUp
                  routing="path"
                  path={localePath(lang, "/aanmelden")}
                  signInUrl={localePath(lang, "/inloggen")}
                  fallbackRedirectUrl={localePath(lang, "/dashboard/abonnement")}
                  appearance={appearance}
                />
              )}
            </div>
            {mode === "signup" && (
              <p className="account-legal">
                Door je aan te melden ga je akkoord met onze <Link to="/voorwaarden">voorwaarden</Link> en{" "}
                <Link to="/privacy">privacyverklaring</Link>.
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
