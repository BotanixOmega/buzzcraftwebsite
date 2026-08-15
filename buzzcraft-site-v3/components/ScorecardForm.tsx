"use client";

import { useState } from "react";
import { wa, waMessages } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-2 w-full rounded-lg border border-silver bg-white px-4 py-3 text-ink placeholder:text-suit/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export default function ScorecardForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      business: data.get("business"),
      website: data.get("website"),
      challenge: data.get("challenge"),
      consentOperational: data.get("consentOperational") === "on",
      consentMarketing: data.get("consentMarketing") === "on",
      company: data.get("company"), // honeypot
    };

    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/scorecard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (json.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(json.error ?? "Something went wrong. Please try WhatsApp instead.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("We couldn't reach the server. Please try WhatsApp instead.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card border-growth/40 p-8 text-center">
        <p className="text-2xl font-bold text-ink">Got it. Your scorecard is in the queue.</p>
        <p className="mt-3 text-suit">
          A real person will review your business and send your 15-point scorecard within
          48 hours (working days). No robots pretending to be consultants.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate={false} className="card p-8">
      {/* Honeypot — hidden from humans, irresistible to bots */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="sc-name" className="font-medium text-ink">
            Your name <span aria-hidden="true" className="text-alert">*</span>
          </label>
          <input
            id="sc-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            className={inputClass}
            placeholder="Thandi Mokoena"
          />
        </div>
        <div>
          <label htmlFor="sc-email" className="font-medium text-ink">
            Email <span aria-hidden="true" className="text-alert">*</span>
          </label>
          <input
            id="sc-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            className={inputClass}
            placeholder="you@yourbusiness.co.za"
          />
        </div>
        <div>
          <label htmlFor="sc-business" className="font-medium text-ink">
            Business name <span aria-hidden="true" className="text-alert">*</span>
          </label>
          <input
            id="sc-business"
            name="business"
            type="text"
            required
            autoComplete="organization"
            maxLength={160}
            className={inputClass}
            placeholder="Your Business (Pty) Ltd"
          />
        </div>
        <div>
          <label htmlFor="sc-website" className="font-medium text-ink">
            Website URL <span className="text-sm font-normal text-suit">(if you have one)</span>
          </label>
          <input
            id="sc-website"
            name="website"
            type="url"
            autoComplete="url"
            maxLength={300}
            className={inputClass}
            placeholder="https://"
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="sc-challenge" className="font-medium text-ink">
          What's your biggest growth headache right now?{" "}
          <span className="text-sm font-normal text-suit">(optional)</span>
        </label>
        <textarea
          id="sc-challenge"
          name="challenge"
          rows={4}
          maxLength={2000}
          className={inputClass}
          placeholder="e.g. We get traffic but no enquiries, or competitors keep outranking us."
        />
      </div>

      <fieldset className="mt-8 space-y-4 border-t border-silver pt-6">
        <legend className="sr-only">Consent (POPIA)</legend>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consentOperational"
            required
            className="mt-1 h-5 w-5 shrink-0 accent-[#F5B800]"
          />
          <span className="text-sm text-suit">
            <strong className="text-ink">Required:</strong> I consent to BuzzCraft
            processing the details above to produce and send my Search Visibility
            Scorecard, in line with the{" "}
            <a href="/privacy" className="link-grow font-medium text-ink">
              privacy policy
            </a>{" "}
            and POPIA.
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consentMarketing"
            className="mt-1 h-5 w-5 shrink-0 accent-[#F5B800]"
          />
          <span className="text-sm text-suit">
            <strong className="text-ink">Optional:</strong> BuzzCraft may email me
            occasional practical growth advice. Unsubscribe any time, no sulking.
          </span>
        </label>
      </fieldset>

      {status === "error" && (
        <div role="alert" className="mt-6 rounded-lg border border-alert/40 bg-alert/5 p-4">
          <p className="text-sm font-medium text-ink">{errorMsg}</p>
          <a href={wa(waMessages.scorecard)} className="link-grow mt-2 inline-block text-sm font-bold text-ink">
            Request my scorecard on WhatsApp instead
          </a>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-gold disabled:opacity-60">
          {status === "sending" ? "Sending\u2026" : "Send me my free Scorecard"}
        </button>
        <a href={wa(waMessages.scorecard)} className="link-grow font-medium text-ink">
          Prefer WhatsApp? Request it there
        </a>
      </div>
      <p className="mt-4 text-xs text-suit">
        Free means free. No card details, no obligation, no automated upsell sequence.
      </p>
    </form>
  );
}
