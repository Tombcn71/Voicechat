"use client";

import { Link } from "./link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  CreditCard,
  Globe2,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Settings2,
  Sparkles,
  X,
  ArrowUpRight,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

const navigation = [
  { to: "/dashboard", name: "Overzicht", icon: LayoutDashboard },
  { to: "/dashboard/gesprekken", name: "Gesprekken", icon: MessageSquare },
  { to: "/dashboard/assistent", name: "Mijn Klerk", icon: Sparkles },
  { to: "/dashboard/kennis", name: "Kennisbronnen", icon: Globe2 },
  { to: "/dashboard/afspraken", name: "Afspraken", icon: CalendarDays },
  { to: "/dashboard/abonnement", name: "Abonnement", icon: CreditCard },
  { to: "/dashboard/instellingen", name: "Instellingen", icon: Settings2 },
] as const;

export function SaasLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/^\/(nl|en)/, "").replace(/\/$/, "") || "/dashboard";
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [palette, setPalette] = useState("forest");
  return (
    <div className="saas-app" data-palette={palette}>
      <aside className={`saas-sidebar ${open ? "sidebar-open" : ""}`}>
        <Link to="/" className="brand">
          <span className="brand-icon">
            <MessageSquare size={23} />
            <span />
          </span>
          <span>
            klerk<span className="brand-ai">AI</span>.
          </span>
        </Link>
        <button className="workspace-button" onClick={() => setNotifications(true)}>
          <span className="workspace-avatar">VK</span>
          <span>
            <strong>Van Dijk & Partners</strong>
            <small>Jouw werkruimte · Demo</small>
          </span>
          <ChevronDown size={15} />
        </button>
        <span className="nav-label">WERKRUIMTE</span>
        <nav aria-label="Dashboard navigatie">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={
                pathname === item.to || (item.to === "/dashboard" && pathname === "/dashboard/")
                  ? "active"
                  : ""
              }
              onClick={() => setOpen(false)}
            >
              <item.icon size={18} />
              {item.name}
              {item.name === "Gesprekken" && <span className="nav-counter">3</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-trial">
            <Sparkles size={18} />
            <strong>Een lichtere werkdag.</strong>
            <p>Ontdek alle mogelijkheden van jouw digitale collega.</p>
            <Link to="/dashboard/abonnement">
              Bekijk je abonnement <ArrowUpRight size={14} />
            </Link>
          </div>
          <Link to="/dashboard/instellingen" className="sidebar-profile">
            <span className="profile-avatar">RV</span>
            <span>
              <strong>Robin van Dijk</strong>
              <small>Beheerder</small>
            </span>
            <Settings2 size={16} />
          </Link>
        </div>
      </aside>
      {open && (
        <button
          className="sidebar-backdrop"
          aria-label="Navigatie sluiten"
          onClick={() => setOpen(false)}
        />
      )}
      <div className="saas-main">
        <header className="saas-topbar">
          <div>
            <button
              className="saas-menu"
              aria-label={open ? "Navigatie sluiten" : "Navigatie openen"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="topbar-breadcrumb">
              Werkruimte <span>/</span>{" "}
              {navigation.find((item) => item.to === pathname)?.name ?? "Overzicht"}
            </span>
          </div>
          <div className="topbar-actions">
            <span className="prototype-badge">KLIKBAAR PROTOTYPE</span>
            <button
              className="notification-button"
              aria-label="Meldingen bekijken"
              onClick={() => setNotifications(true)}
            >
              <Bell size={18} />
              <i />
            </button>
            <span className="profile-avatar">RV</span>
          </div>
        </header>
        <div className="saas-content">
          {children}
        </div>
        <footer className="saas-footer">
          <span>Voorbeeldgegevens · Geen echte AI, accounts of betalingen</span>
          <div className="palette-options" aria-label="Kleurvarianten">
            {[
              { id: "blue", name: "Inktblauw" },
              { id: "forest", name: "Bosgroen" },
              { id: "plum", name: "Aubergine" },
              { id: "sand", name: "Terracotta" },
            ].map((item) => (
              <button
                key={item.id}
                className={palette === item.id ? "selected" : ""}
                onClick={() => setPalette(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </footer>
      </div>
      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogTitle>Je werkruimte is bij.</DialogTitle>
          <DialogDescription>Voorbeeldmeldingen voor Van Dijk & Partners.</DialogDescription>
          <div className="notification-list">
            <p>
              <CalendarDays size={17} /> Nieuwe kennismaking met Jan de Vries{" "}
              <small>10 minuten geleden</small>
            </p>
            <p>
              <MessageSquare size={17} /> Een gesprek heeft jouw aandacht nodig{" "}
              <small>25 minuten geleden</small>
            </p>
            <p>
              <Globe2 size={17} /> Je website-informatie is bijgewerkt <small>Vandaag, 09:00</small>
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
