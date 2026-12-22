import { NextResponse } from "next/server";
import { answer, type ChatTurn } from "@/lib/demo/claude";
import { clientIp, rateLimit } from "@/lib/demo/rate-limit";

export const maxDuration = 60;

export async function POST(request: Request) {
  if (!rateLimit(`chat:${clientIp(request)}`, 120)) return NextResponse.json({ error: "rate" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
    knowledge?: unknown;
    messages?: unknown;
    kind?: unknown;
  } | null;
  const name = typeof body?.name === "string" ? body.name.slice(0, 80) : "";
  const knowledge = typeof body?.knowledge === "string" ? body.knowledge.slice(0, 30000) : "";
  const raw = Array.isArray(body?.messages) ? body.messages.slice(-30) : [];
  const turns: ChatTurn[] = raw
    .filter((m): m is ChatTurn => (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));

  // A long conversation is cut from the front; it must still start with the customer.
  while (turns.length > 0 && turns[0].role !== "user") turns.shift();

  if (!name || !knowledge || turns.length === 0 || turns[turns.length - 1].role !== "user") {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    return NextResponse.json({ text: await answer(name, knowledge, turns, body?.kind === "self" ? "self" : "demo") });
  } catch (e) {
    console.error("demo chat failed", e);
    return NextResponse.json({ error: "server" }, { status: 502 });
  }
}
