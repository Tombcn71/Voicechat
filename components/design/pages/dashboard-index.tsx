"use client";

import { SaasScreen } from "@/components/design/saas-screens";

export function Page({ subscribed }: { subscribed: boolean }) {
  return <SaasScreen screen="overview" subscribed={subscribed} />;
}
