import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { RequestCard } from "@/components/design/dashboard-views";
import { requestsFor } from "@/lib/requests";

export const metadata: Metadata = {
  title: "Aanvragen — Klerk AI",
  description: "Alle afspraken en aanvragen die Klerk voor je heeft opgevangen.",
  robots: { index: false, follow: false },
};

async function Requests() {
  const { userId } = await auth();
  const list = userId ? await requestsFor(userId) : [];
  return (
    <div className="dash">
      <header className="dash-head">
        <h1>Aanvragen</h1>
        <p>Alle afspraken en aanvragen die Klerk voor je heeft opgevangen.</p>
      </header>
      {list.length === 0 ? (
        <section className="dash-card">
          <p className="dash-empty">Nog geen aanvragen. Zodra een bezoeker een afspraak of offerte vraagt, staat die hier.</p>
        </section>
      ) : (
        <div className="dash-list">
          {list.map((r) => (
            <RequestCard key={r.id} r={r} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardAanvragenPage() {
  return (
    <Suspense>
      <Requests />
    </Suspense>
  );
}
