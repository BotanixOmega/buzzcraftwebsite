import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/Blocks";
import { site, wa, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — WhatsApp, Email, Johannesburg",
  description:
    "Reach BuzzCraft on WhatsApp at +27 67 952 1325 or by email at info@buzzcraft.co.za. Based in Johannesburg, working with businesses across South Africa and beyond.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow rise">No forms with twelve required fields</p>
          <h1 className="rise-2 mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Talk to a person, <span className="signal">not a pipeline</span>
          </h1>
          <p className="rise-3 mt-6 max-w-2xl text-lg text-suit">
            We're a WhatsApp-first business, because so are our clients. Message us with
            where growth feels stuck and you'll get a straight answer from a human, usually
            within one working day.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="card p-8">
              <p className="eyebrow">Fastest</p>
              <h2 className="mt-2 text-xl font-bold text-ink">WhatsApp</h2>
              <p className="mt-3 text-suit">
                One tap, pre-filled message, real reply. This is how most of our client
                relationships start.
              </p>
              <a href={wa(waMessages.general)} className="btn btn-gold mt-6">
                WhatsApp {site.whatsapp.display}
              </a>
            </article>
            <article className="card p-8">
              <p className="eyebrow">For the paper trail</p>
              <h2 className="mt-2 text-xl font-bold text-ink">Email</h2>
              <p className="mt-3 text-suit">
                Prefer everything in writing, or sending a brief with attachments? Email
                works too.
              </p>
              <a href={`mailto:${site.email}`} className="btn btn-ink mt-6">
                {site.email}
              </a>
            </article>
            <article className="card p-8">
              <p className="eyebrow">Home base</p>
              <h2 className="mt-2 text-xl font-bold text-ink">Johannesburg</h2>
              <p className="mt-3 text-suit">
                {site.location.city}, {site.location.region}, {site.location.country}. We
                work remotely with businesses across SA, and selectively with UK and US
                clients.
              </p>
              <p className="mt-6 text-sm text-suit">
                Meetings by arrangement. Coffee optional, opinions included.
              </p>
            </article>
          </div>

          <div className="mt-12 rounded-xl border border-silver bg-paper p-8">
            <SectionIntro
              eyebrow="Not sure what to ask?"
              title="Start with the free Scorecard"
            />
            <p className="mt-4 max-w-2xl text-suit">
              If you'd rather show than tell, request the free Search Visibility Scorecard
              and we'll come back to you with the evidence: where you're invisible, where
              leads leak, and what to fix first.
            </p>
            <Link href="/scorecard" className="btn btn-outline mt-6">
              Get my free Scorecard
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
