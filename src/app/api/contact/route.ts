import { NextResponse } from "next/server";
import { serviceName, validateContact } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
// Best-effort limit per server instance. Add Vercel Firewall rules if spam appears.
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  if (hits.size > 1000) hits.clear();
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail("invalid_request", 415);

  const raw = await request.text();
  if (raw.length > 20_000) return fail("too_large", 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fail("invalid_request", 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("invalid_request", 400);
  }

  // Honeypot: people never see this field, simple bots fill it in.
  if (body.website) return NextResponse.json({ ok: true });

  const { data, errors, valid } = validateContact(body);
  if (!valid) return NextResponse.json({ error: "validation", errors }, { status: 422 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return fail("not_configured", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) return fail("rate_limited", 429);

  const message = [
    "New enquiry from the NOVEX website",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service: ${serviceName(data.service)}`,
    "",
    data.message,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Plain text on purpose: no parse_mode, so user input cannot inject markup.
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Telegram delivery failed with status", response.status);
      return fail("delivery_failed", 502);
    }
  } catch {
    console.error("Telegram delivery failed: network error or timeout");
    return fail("delivery_failed", 502);
  }

  return NextResponse.json({ ok: true });
}
