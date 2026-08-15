import { NextResponse } from "next/server";

/**
 * Scorecard lead intake.
 * Forwards validated submissions to SCORECARD_WEBHOOK_URL (e.g. a Make.com
 * scenario, Supabase Edge Function or n8n webhook). If the env var is not set,
 * returns a friendly 503 so the client can fall back to WhatsApp. No silent
 * console-only "success" — that would be lying to the visitor.
 */

type ScorecardPayload = {
  name?: unknown;
  email?: unknown;
  business?: unknown;
  website?: unknown;
  challenge?: unknown;
  consentOperational?: unknown;
  consentMarketing?: unknown;
  company?: unknown; // honeypot
};

const MAX = { name: 120, email: 254, business: 160, website: 300, challenge: 2000 };

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: ScorecardPayload;
  try {
    body = (await request.json()) as ScorecardPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill everything. Pretend success, store nothing.
  if (str(body.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = str(body.name, MAX.name);
  const email = str(body.email, MAX.email);
  const business = str(body.business, MAX.business);
  const website = str(body.website, MAX.website);
  const challenge = str(body.challenge, MAX.challenge);
  const consentOperational = body.consentOperational === true;
  const consentMarketing = body.consentMarketing === true;

  if (!name || !business) {
    return NextResponse.json(
      { ok: false, error: "Please give us your name and business name." },
      { status: 400 },
    );
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "That email address doesn't look right." },
      { status: 400 },
    );
  }
  if (!consentOperational) {
    return NextResponse.json(
      { ok: false, error: "We need your consent to process the scorecard (POPIA)." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.SCORECARD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The scorecard inbox isn't wired up on this deployment yet. Please use the WhatsApp button below and we'll run it manually.",
      },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "buzzcraft.co.za/scorecard",
        receivedAt: new Date().toISOString(),
        name,
        email,
        business,
        website,
        challenge,
        consentOperational,
        consentMarketing,
      }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong on our side. Please try again, or message us on WhatsApp and we'll run your scorecard manually.",
      },
      { status: 502 },
    );
  }
}
