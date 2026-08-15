import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, SectionIntro } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — The People Behind the Systems",
  description:
    "BuzzCraft is a Johannesburg digital growth agency co-founded by Keegan Goocin. We build search-visible, AI-ready websites and lead systems for South African businesses, with straight promises and no vanity metrics.",
  alternates: { canonical: "/about" },
};

const promises = [
  {
    title: "We never guarantee rankings",
    body: "Nobody controls Google or ChatGPT. We guarantee the deliverables, built on Google's published best practice, with a measured baseline so you can see what changed.",
  },
  {
    title: "We never invent proof",
    body: "No fake testimonials, no stock-photo \u201cclients\u201d, no fabricated growth graphs. Every name on our work page is a real business you can look up.",
  },
  {
    title: "We never trap you",
    body: "No fake countdown timers, no forced newsletter gates, no auto-renewing retainers you didn't ask for. If a tactic needs to trick you to work, we don't use it.",
  },
  {
    title: "We tell you when you don't need us",
    body: "Some businesses just need their Google Business Profile fixed and a WhatsApp button. If that's you, the free scorecard will say so and cost you nothing.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow rise">{site.location.city}, {site.location.country}</p>
          <h1 className="rise-2 mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            We do not do marketing. <span className="signal">We build growth systems.</span>
          </h1>
          <p className="rise-3 mt-6 max-w-2xl text-lg text-suit">
            BuzzCraft exists because too many good South African businesses are invisible
            online while louder, worse competitors get the enquiries. We fix that with
            engineering, not adjectives.
          </p>
        </div>
      </section>

      {/* Story + founder */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionIntro eyebrow="Where we come from" title="Built from the performance side" />
              <div className="mt-6 space-y-4 text-suit">
                <p>
                  BuzzCraft was co-founded in Johannesburg by{" "}
                  <strong className="text-ink">{site.founder.name}</strong>, whose
                  background is in growth and performance marketing: the side of the
                  industry where every rand is tracked and pretty-but-pointless doesn't
                  survive the month-end report.
                </p>
                <p>
                  That upbringing shapes how we work. We treat a website as a system with a
                  job: get found by the right people, earn their trust, and turn attention
                  into enquiries. Design matters enormously to us, but it's always design
                  in service of that job.
                </p>
                <p>
                  Today we build search-visible, AI-ready websites and lead systems for
                  South African SMEs and growth-stage founders, with selected work for
                  clients in the UK and US. You can see the real projects, with live
                  links, on our{" "}
                  <Link href="/work" className="link-grow font-medium text-ink">
                    work page
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div>
              <SectionIntro eyebrow="How we work" title="Diagnose. Build. Operate." />
              <div className="mt-6 space-y-4 text-suit">
                <p>
                  Every engagement starts with evidence. The free{" "}
                  <Link href="/scorecard" className="link-grow font-medium text-ink">
                    Search Visibility Scorecard
                  </Link>{" "}
                  shows where you're invisible. The{" "}
                  <Link href="/sprint" className="link-grow font-medium text-ink">
                    Sprint
                  </Link>{" "}
                  fixes the highest-impact problems in ten working days. Bigger builds
                  come after that, scoped on facts rather than optimism.
                </p>
                <p>
                  We work WhatsApp-first because that's where South African business
                  actually happens, and we hand over everything we build. Your website,
                  your profiles, your automations. Ours to build, yours to keep.
                </p>
                <p>
                  We're a deliberately small, senior team. You talk to the people doing
                  the work, not an account layer trained to say &ldquo;great
                  question&rdquo;.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Straight promises */}
      <section className="bg-charcoal text-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro
            light
            eyebrow="Straight promises"
            title="What we will never do, in writing"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {promises.map((p) => (
              <div key={p.title} className="rounded-xl border border-suit/40 bg-ink/40 p-6">
                <h3 className="text-lg font-bold text-gold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come say howzit."
        body="Whether you're ready for a Sprint or just want a second opinion on why the phone isn't ringing, the conversation starts the same way: tell us about your business."
      />
    </>
  );
}
