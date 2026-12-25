"use client";

import { useSearchParams } from "next/navigation";
import { Checkout } from "@/components/design/saas-screens";

export function Page() {
  const params = useSearchParams();
  const plan = params.get("plan") ?? "Groei";
  const annual = params.get("annual") === "true";
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">ALLEEN EEN ONTWERPVOORBEELD</div>
          <h1>Een stap naar minder regelwerk</h1>
          <p>Een heldere betaalervaring. Zonder echte betaling.</p>
        </div>
      </div>
      <Checkout plan={plan} annual={annual} />
    </>
  );
}
