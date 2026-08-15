import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — POPIA",
  description:
    "How BuzzCraft collects, uses and protects your personal information under the Protection of Personal Information Act (POPIA). Plain language, no legal fog.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-paper">
      <div className="container-page py-16 sm:py-24">
        <p className="eyebrow">Last updated: 27 July 2026</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Privacy policy
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-suit">
          This policy explains how {site.name}, based in {site.location.city},{" "}
          {site.location.country}, handles your personal information under the Protection
          of Personal Information Act (POPIA). We've written it in plain language on
          purpose.
        </p>

        <div className="prose-buzz mt-12 max-w-2xl space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-ink">What we collect</h2>
            <p className="mt-3 text-suit">
              When you request a Search Visibility Scorecard or contact us, we collect
              what you give us: your name, email address, business name, website URL and
              anything you tell us about your growth challenge. When you message us on
              WhatsApp, we see your number and message, handled under WhatsApp's own
              terms. This website does not run invasive third-party advertising trackers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">Why we collect it</h2>
            <p className="mt-3 text-suit">
              We use your information to do the thing you asked for: produce and deliver
              your scorecard, respond to your enquiry, or run your project. If you tick
              the separate, optional marketing box, we'll also send you occasional
              practical growth advice by email. That consent is never bundled into the
              operational one, and you can withdraw it at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">What we never do</h2>
            <ul className="mt-3 space-y-2 text-suit">
              <li>We never sell or rent your personal information. To anyone.</li>
              <li>We never add you to a marketing list you didn't explicitly opt into.</li>
              <li>We never send bulk WhatsApp broadcasts to people who haven't asked.</li>
              <li>
                We never collect more than we need. If a field isn't necessary, it isn't
                on the form.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">Who processes your data</h2>
            <p className="mt-3 text-suit">
              Your form submissions are transmitted securely and stored with reputable
              infrastructure providers we use to run our systems (such as our hosting and
              automation platforms), acting as operators on our behalf. We keep the list
              of tools lean and hold them to their published security commitments.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">How long we keep it</h2>
            <p className="mt-3 text-suit">
              We keep scorecard and enquiry information for as long as it's needed to
              serve you, plus a reasonable period for record-keeping. If you never become
              a client, we periodically clear old enquiry data rather than hoarding it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">Your rights under POPIA</h2>
            <p className="mt-3 text-suit">
              You may ask us what personal information we hold about you, ask us to
              correct it, or ask us to delete it. Email{" "}
              <a href={`mailto:${site.email}`} className="link-grow font-medium text-ink">
                {site.email}
              </a>{" "}
              with the subject line &ldquo;POPIA request&rdquo; and we'll action it
              promptly, and confirm when it's done. You also have the right to complain to
              the Information Regulator of South Africa.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">Questions</h2>
            <p className="mt-3 text-suit">
              Anything unclear? Ask us directly at{" "}
              <a href={`mailto:${site.email}`} className="link-grow font-medium text-ink">
                {site.email}
              </a>{" "}
              or on WhatsApp at {site.whatsapp.display}. A person will answer.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
