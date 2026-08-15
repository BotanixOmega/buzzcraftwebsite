import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, SectionIntro } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Services — SEO, AI Visibility, Websites & Automation",
  description:
    "BuzzCraft's three pillars: strategy and growth direction, visibility and content systems (SEO, local SEO, AEO, GEO), and conversion systems with WhatsApp journeys and automation. Built for South African businesses.",
  alternates: { canonical: "/services" },
};

const pillars = [
  {
    id: "strategy",
    number: "01",
    title: "Strategy & Growth Direction",
    answer:
      "Strategy at BuzzCraft means deciding, on evidence, who you serve, why you win and what to do first. It turns scattered marketing spend into a prioritised plan ranked by revenue impact, so every rand of effort points at people who can actually buy.",
    body: "Most growth problems aren't effort problems. They're direction problems: the offer has evolved but the positioning hasn't, or three channels are running with no agreement on what a good lead looks like. We fix the direction before anyone spends on activity.",
    includes: [
      "Positioning and offer architecture",
      "Ideal client definition and audience insight",
      "Go-to-market planning",
      "Growth diagnostics and prioritised roadmaps",
      "Measurement plans that track revenue, not vanity metrics",
    ],
    start: "Most strategy work starts inside the Sprint, where diagnosis comes with a roadmap you keep.",
  },
  {
    id: "visibility",
    number: "02",
    title: "Visibility & Content Systems",
    answer:
      "Visibility means showing up wherever your buyers look: Google search results, local \u201cnear me\u201d searches, and the answers AI assistants like ChatGPT and Google's AI Overviews give. We build the structured content, profiles and technical foundations that earn all three.",
    body: "Search behaviour has split. Some buyers still type into Google, some search the map, and a growing number ask an AI assistant directly. A business that's only optimised for one of the three is invisible to the other two. We build for the full picture: SEO, local SEO, and the AEO and GEO work that makes your business legible to answer engines.",
    includes: [
      "Technical and on-page SEO",
      "Local SEO and Google Business Profile optimisation",
      "Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO)",
      "Answer-first authority content",
      "Content systems your team can actually maintain",
    ],
    start: "Not sure where you stand? The free Scorecard measures exactly this, across 15 points.",
  },
  {
    id: "conversion",
    number: "03",
    title: "Conversion Systems & Automation",
    answer:
      "Conversion systems cover everything between the click and the payment: a fast, mobile-first website with one obvious next step, a WhatsApp journey that answers within minutes, and automated follow-up so no enquiry dies in a quiet inbox.",
    body: "Traffic you already earn is the cheapest growth you'll ever buy. If enquiries arrive but leak, through slow follow-ups, dead-end pages or quoting that lives in someone's head, fixing the conversion path usually beats buying more visitors. We build the path, then automate the follow-through.",
    includes: [
      "Conversion-focused websites and landing pages",
      "WhatsApp-led enquiry and booking journeys",
      "Lead qualification and follow-up automation",
      "Quoting and lead-response workflows",
      "Analytics, tracking and honest monthly reporting",
    ],
    start: "The Sprint ships a working landing page and WhatsApp lead flow inside 10 working days.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-14 sm:py-20">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            We don't sell channels. We build the{" "}
            <span className="signal">connections</span> between them.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-suit">
            Instead of "more posts" or "more ads", BuzzCraft starts from strategy, makes you
            visible where your buyers actually look, and fixes the conversion path so the traffic
            you already earn turns into revenue. Three pillars, one connected system.
          </p>
        </div>
      </section>

      {pillars.map((pillar, i) => (
        <section
          key={pillar.id}
          id={pillar.id}
          aria-labelledby={`${pillar.id}-heading`}
          className={i % 2 ? "bg-mist" : "bg-paper"}
        >
          <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="eyebrow">Pillar {pillar.number}</p>
              <h2
                id={`${pillar.id}-heading`}
                className="mt-3 font-display text-3xl font-bold sm:text-4xl"
              >
                {pillar.title}
              </h2>
              <p className="mt-5 max-w-2xl border-l-4 border-gold pl-4 text-[1.05rem] font-medium leading-relaxed">
                {pillar.answer}
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-suit">{pillar.body}</p>
              <p className="mt-5 max-w-2xl text-sm font-medium">
                {pillar.start}{" "}
                <Link href={pillar.id === "visibility" ? "/scorecard" : "/sprint"} className="link-grow text-goldshade">
                  {pillar.id === "visibility" ? "Get the Scorecard" : "See the Sprint"} &rarr;
                </Link>
              </p>
            </div>
            <div className="card h-fit p-7">
              <h3 className="font-mono text-xs uppercase tracking-widest text-goldshade">
                What this includes
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-suit">
                {pillar.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 flex-none bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-silver bg-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="How engagements run" title="Diagnose. Build. Operate.">
            <p>
              Every serious engagement follows the same honest sequence: diagnose where visibility
              and leads are leaking, build the highest-impact fixes on a fixed scope, then decide
              together whether ongoing partnership makes sense. No open-ended discovery that
              quietly becomes a retainer.
            </p>
          </SectionIntro>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/sprint" className="btn btn-gold">
              Start with the Sprint
            </Link>
            <Link href="/work" className="btn btn-outline">
              See the work first
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
