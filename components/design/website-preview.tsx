"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Globe2, Sparkles, X } from "lucide-react";
import { ProductDemo } from "./product-demo";

export function WebsitePreview({
  domain = "jouwwebsite.nl",
  expanded = false,
}: {
  domain?: string;
  expanded?: boolean;
}) {
  const [chatOpen, setChatOpen] = useState(true);
  return (
    <div className={`website-preview ${expanded ? "website-preview-expanded" : ""}`}>
      <div className="website-browser">
        <div className="browser-dots">
          <i />
          <i />
          <i />
        </div>
        <span>
          <Globe2 size={11} />
          {domain}
        </span>
        <span className="browser-demo">VOORBEELD</span>
      </div>
      <div className="website-stage">
        <div className="sample-site">
          <div className="sample-nav">
            <strong>
              {domain === "jouwwebsite.nl"
                ? "Jouw bedrijf"
                : domain.replace(/^www\./, "").split(".")[0]}
            </strong>
            <span>Over ons &nbsp; Diensten &nbsp; Contact</span>
          </div>
          <div className="sample-site-copy">
            <span>WELKOM OP ONZE WEBSITE</span>
            <h3>
              Goed advies.
              <br />
              <em>Persoonlijke aandacht.</em>
            </h3>
            <p>Ontdek wat we voor je kunnen betekenen.</p>
            <div className="sample-site-button">
              Onze dienstverlening <ArrowUpRight size={12} />
            </div>
          </div>
          <div className="sample-site-cards">
            <div>
              <Check size={14} />
              <strong>Betrokken</strong>
            </div>
            <div>
              <Check size={14} />
              <strong>Deskundig</strong>
            </div>
            <div>
              <Check size={14} />
              <strong>Dichtbij</strong>
            </div>
          </div>
        </div>
        <div className="website-widget">
          {chatOpen && (
            <div className="website-chat">
              <button
                className="website-chat-close"
                aria-label="Slimme website-assistent sluiten"
                onClick={() => setChatOpen(false)}
              >
                <X size={13} />
              </button>
              <ProductDemo expanded={expanded} />
            </div>
          )}
          <button
            className="website-launcher"
            aria-label={chatOpen ? "Slimme website-assistent verbergen" : "Slimme website-assistent openen"}
            onClick={() => setChatOpen(!chatOpen)}
          >
            <Sparkles size={15} />
            <span>Vraag het Klerk</span>
          </button>
        </div>
      </div>
      <div className="website-preview-note">
        {expanded
          ? "UI-voorbeeld bij jouw URL · Geen echte screenshot of live AI"
          : "Zo verschijnt Klerk op je website · Voorbeeldontwerp"}
      </div>
    </div>
  );
}
