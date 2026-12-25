"use client";

import { Link } from "./link";
import { ArrowLeft, ArrowUpRight, Check, MessageSquare } from "lucide-react";
import { ProductDemo } from "./product-demo";

export function AccountPreview({ mode }: { mode: "login" | "signup" }) {
  return (
    <div className="site-shell">
      <main className="account-page container">
        <Link to="/" className="text-link">
          <ArrowLeft size={15} />
          Terug naar Klerk AI
        </Link>
        <div className="account-grid">
          <div>
            <div className="eyebrow">
              <MessageSquare size={16} /> JOUW DIGITALE COLLEGA
            </div>
            <h1>
              {mode === "login" ? (
                <>
                  Welkom
                  <br />
                  <em>terug.</em>
                </>
              ) : (
                <>
                  Aangenaam.
                  <br />
                  Ik ben <em>Klerk.</em>
                </>
              )}
            </h1>
            <p className="hero-description">
              {mode === "login"
                ? "Je digitale collega heeft alvast wat voor je geregeld. Ontdek je werkruimte."
                : "Een slimme collega. Een lichtere werkdag. Ontdek hoe jouw nieuwe werkruimte eruitziet."}
            </p>
            <form className="account-form" onSubmit={(e) => e.preventDefault()}>
              <label className="field-label">
                E-mailadres
                <input type="email" placeholder="jij@kantoor.nl" />
              </label>
              <label className="field-label">
                Wachtwoord
                <input type="password" placeholder="Je wachtwoord" />
              </label>
              <Link to="/dashboard" className="button button-dark">
                {mode === "login"
                  ? "Open het dashboard"
                  : "Maak kennis met je werkruimte"}
                <ArrowUpRight size={16} />
              </Link>
              <p className="muted-note">
                Klikbaar ontwerp · Geen echte accountgegevens nodig
              </p>
            </form>
            <div className="dashboard-points account-points">
              <span>
                <Check size={15} /> Klantvragen beantwoorden
              </span>
              <span>
                <Check size={15} /> Afspraken en aanvragen begeleiden
              </span>
              <span>
                <Check size={15} /> Jij houdt de regie
              </span>
            </div>
            <Link
              className="text-link"
              to={mode === "login" ? "/aanmelden" : "/inloggen"}
            >
              {mode === "login"
                ? "Bekijk de aanmeldpagina"
                : "Bekijk de inlogpagina"}
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <ProductDemo expanded />
        </div>
      </main>
    </div>
  );
}
