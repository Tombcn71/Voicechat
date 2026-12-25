"use client";

import { ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/lib/i18n/home";
import { Link, useLang } from "./link";

/** "Voor wie" in the menu, with the sectors as a dropdown. */
export function NavSectors({ onNavigate }: { onNavigate?: () => void }) {
  const lang = useLang() as Locale;
  const copy = homeCopy[lang] ?? homeCopy.nl;
  const label = copy.nav.find((item) => item.id === "voor-wie")?.label ?? "Voor wie";
  return (
    <div className="nav-dropdown">
      <button type="button" className="nav-dropdown-trigger" aria-haspopup="true">
        {label}
        <ChevronDown size={12} />
      </button>
      <div className="nav-dropdown-menu">
        {copy.sectors.items.map((sector) => (
          <Link key={sector.slug} to={`/${sector.slug}`} onClick={onNavigate}>
            {sector.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
