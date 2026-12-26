import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { Page } from "@/components/design/pages/dashboard-train";
import { getAssistantForUser } from "@/lib/assistants";

export const metadata: Metadata = {
  title: "Train Klerk AI — Klerk AI",
  description: "Je website, prijzen en documenten.",
  robots: { index: false, follow: false },
};

async function Setup() {
  const { userId } = await auth();
  const a = userId ? await getAssistantForUser(userId) : null;
  return (
    <Page
      assistant={
        a && { key: a.key, siteUrl: a.siteUrl, name: a.data.site.name, assistantName: a.assistantName, position: a.position, prices: a.prices, notifyEmail: a.notifyEmail }
      }
    />
  );
}

export default function DashboardTrainPage() {
  return (
    <Suspense>
      <Setup />
    </Suspense>
  );
}
