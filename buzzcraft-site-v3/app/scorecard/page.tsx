import type { Metadata } from "next";
import Image from "next/image";
import ScorecardForm from "@/components/ScorecardForm";
import { Faq, faqJsonLd, SectionIntro } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Free Search Visibility Scorecard — 15-Point Check in 48 Hours",
  description:
    "Get a free 15-point Search Visibility Scorecard: how findable your business is on Google, local search and AI assistants, where leads leak, and what to fix first. Delivered within 48 hours, POPIA-compliant, no obligation.",
  alternates: { canonical: "/scorecard" },
};

const checks = [
  { area: "Findable", items: ["Google index health", "Ranking for your money keywords", "Technical SEO basics"] },
  { area: "On the map", items: ["Google Business Profile completeness", "Review signals", "Local landing coverage"] },
  { area: "Understood by AI", items: ["Structured data in place", "Answer-first content", "What AI assistants currently say about you"] },
  { area: "Nudged to act", items: ["One clear next step per page", "Mobile experience and speed", "Dead ends and friction points"] },
  { area: "Done by systems", items: ["Lead capture and routing", "Follow-up automation", "Where enquiries currently leak"] },
];

const faqs = [
  {
    q: "What is the Search Visibility Scorecard?",
    a: "A free 15-point review of how findable your business is across Google search, local \u201cnear me\u201d results and AI assistants, plus where your website loses enquiries. You get a plain-language report with the top fixes ranked by impact, delivered within 48 working hours.",
  },
  {
    q: "Is it really free? What's the catch?",
    a: "It's genuinely free and there's no obligation. The honest commercial logic: some businesses who receive a scorecard go on to book our Sprint, and that's how the free work pays for itself. If yours doesn't need us, the scorecard will say so.",
  },
  {
    q: "What do you do with my information?",
    a: "We use your details to produce and send your scorecard, as covered in our privacy policy and required by POPIA. We only email you marketing if you tick the separate optional box, and we never sell your data.",
  },
  {
    q: "Who actually reviews my business?",
    a: "A person at BuzzCraft, using the same 15-point framework that opens every paid Sprint. We use good tools to gather evidence, but the judgement and the recommendations are human.",
  },
];

export default function ScorecardPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-silver bg-paper">
        <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow rise">Free &middot; 15 points &middot; 48 hours</p>
            <h1 className="rise-2 mt-4 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Find out where you're <span className="signal">invisible</span>
            </h1>
            <p className="rise-3 mt-6 max-w-xl text-lg text-suit">
              The Search Visibility Scorecard is a free 15-point review of how findable
              your business is on Google, local search and AI assistants, and where your
              website quietly loses enquiries. You get the findings in plain language,
              ranked by impact, within 48 working hours.
            </p>
          </div>
          <Image
            src="/brand/buzz-full.webp"
            alt="Buzz, the BuzzCraft bee mascot in a charcoal three-piece suit, holding a clipboard-ready pose"
            width={220}
            height={220}
            priority
            className="hidden justify-self-center lg:block"
          />
        </div>
      </section>

      {/* What we check */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro
            eyebrow="The 15 points"
            title="Three checks in each of the five FOUND stages"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {checks.map((c) => (
              <div key={c.area} className="card p-6">
                <h3 className="font-bold text-ink">{c.area}</h3>
                <ul className="mt-3 space-y-2">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-suit">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section aria-labelledby="form-heading" className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-2xl">
            <SectionIntro eyebrow="Get yours" title="Request your free scorecard" />
            <span id="form-heading" className="sr-only">
              Scorecard request form
            </span>
            <div className="mt-8">
              <ScorecardForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="Straight answers" title="Scorecard questions, answered" />
          <div className="mt-8 max-w-3xl">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
    </>
  );
}
