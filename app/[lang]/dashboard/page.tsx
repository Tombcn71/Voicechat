import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { Page } from "@/components/design/pages/dashboard-index";
import { getAccount, hasAccess } from "@/lib/billing/accounts";

export const metadata: Metadata = {
  title: "Overzicht — Klerk AI",
  description: "De Klerk AI werkruimte: overzicht.",
  robots: { index: false, follow: false },
};

async function Overview() {
  const { userId } = await auth();
  const account = userId ? await getAccount(userId) : null;
  return <Page subscribed={hasAccess(account)} />;
}

export default function DashboardIndexPage() {
  return (
    <Suspense>
      <Overview />
    </Suspense>
  );
}
