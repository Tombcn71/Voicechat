"use client";

import { Link, useLang } from "./link";
import { localePath } from "@/lib/i18n/path";
import { Toaster } from "./toast";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { CalendarCheck, CreditCard, ChevronUp, Globe2, LayoutDashboard, Menu, MessageSquare, Sparkles, X } from "lucide-react";

const navigation = [
  { to: "/dashboard", name: "Overzicht", icon: LayoutDashboard },
  { to: "/dashboard/aanvragen", name: "Aanvragen", icon: CalendarCheck },
  { to: "/dashboard/train", name: "Train Klerk AI", icon: Sparkles },
  { to: "/dashboard/assistent", name: "Koppelingen", icon: Globe2 },
] as const;

export function SaasLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/^\/(nl|en)/, "").replace(/\/$/, "") || "/dashboard";
  const [open, setOpen] = useState(false);
  const lang = useLang();
  return (
    <div className="saas-app">
      <aside className={`saas-sidebar ${open ? "sidebar-open" : ""}`}>
        <Link to="/" className="brand">
          <span className="brand-icon">
            <MessageSquare size={23} strokeWidth={2.1} />
            <span />
          </span>
          <span>
            klerk<span className="brand-ai">AI</span>
            <span className="brand-period">.</span>
          </span>
        </Link>
        <nav aria-label="Dashboard navigatie">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className={pathname === item.to ? "active" : ""} onClick={() => setOpen(false)}>
              <item.icon size={19} />
              {item.name}
            </Link>
          ))}
        </nav>
        {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && (
          <Suspense>
            <div className="sidebar-profile">
              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link label="Abonnement" labelIcon={<CreditCard size={16} />} href={localePath(lang as "nl" | "en", "/dashboard/abonnement")} />
                </UserButton.MenuItems>
              </UserButton>
              <span className="sidebar-profile-label" aria-hidden="true">
                <strong>Account</strong>
                <small>Abonnement en uitloggen</small>
              </span>
              <ChevronUp size={18} aria-hidden="true" />
            </div>
          </Suspense>
        )}
      </aside>
      {open && <button className="sidebar-backdrop" aria-label="Navigatie sluiten" onClick={() => setOpen(false)} />}
      <div className="saas-main">
        <header className="saas-topbar">
          <button className="saas-menu" aria-label={open ? "Navigatie sluiten" : "Navigatie openen"} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>
        <div className="saas-content">{children}</div>
      </div>
      <Toaster />
    </div>
  );
}
