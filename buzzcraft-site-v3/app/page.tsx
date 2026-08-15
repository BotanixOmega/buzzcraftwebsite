import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Faq, faqJsonLd, SectionIntro } from "@/components/Blocks";
import FoundMap from "@/components/FoundMap";
import { caseStudies, site, tools, wa, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "BuzzCraft — Growth Systems Agency, Johannesburg",
  description: site.description,
  alternates: { canonical: "/" },
};

const homeFaq = [
  {
    q: "What exactly does BuzzCraft do?",
    a: "BuzzCraft is a Johannesburg-based growth systems agency. We build search-visible, AI-ready websites and lead systems for South African businesses: SEO and local search, AI answer visibility, conversion-focused websites, WhatsApp lead journeys and the automation that connects them.",
  },
  {
    q: "What is the Search Visibility Scorecard?",
    a: "A free 15-point review of how visible your business is where buyers actually look: Google search, local search, AI assistants and your own website's conversion readiness. You get clear findings and next steps within 48 hours, with POPIA-compliant consent and no spam.",
  },
  {
    q: "What does working with BuzzCraft cost?",
    a: "The cleanest entry is the Visibility & Lead Recovery Sprint: a fixed-scope, 10-working-day engagement at R18,500 with a 50% deposit to book. Larger builds are scoped individually after the Sprint, so you never pay for open-ended discovery.",
  },
  {
    q: "Do you guarantee rankings or AI citations?",
    a: "No, and you should be suspicious of anyone who does. We guarantee the defined deliverables, built on Google's published best practice, with a measured baseline so progress is visible month by month.",
  },
  {
    q: "Do you only work with Johannesburg businesses?",
    a: "We're based in Johannesburg and know the Gauteng market well, but we work with ambitious businesses across South Africa and selected international clients, including a live client site in London. Most collaboration happens over WhatsApp, video calls and shared workspaces anyway.",
  },
];

export default function HomePage() {
  const featured = caseStudies.filter((c) =>
    ["nativ-genetix-soweto", "sknn-care-lndn"].includes(c.slug)
  );

  return (
    <>
      {/* HERO */}
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow rise">
            Johannesburg &middot; Growth systems, not marketing noise
          </p>
          <h1 className="rise rise-2 mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Built to be found, trusted and <span className="signal">chosen</span>.
          </h1>
          <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-suit">
            BuzzCraft builds search-visible, AI-ready websites and lead systems for South African
            businesses. We connect strategy, visibility and conversion into one system, so when a
            customer searches on Google, asks an AI assistant or opens WhatsApp, your business is
            the one that shows up and follows through.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-4">
            <Link href="/scorecard" className="btn btn-gold">
              Get my free Scorecard
            </Link>
            <a href={wa(waMessages.general)} className="btn btn-outline">
              WhatsApp a person
            </a>
          </div>
          <p className="rise rise-3 mt-4 font-mono text-xs uppercase tracking-widest text-suit">
            15-point visibility check &middot; free &middot; delivered in 48 hours
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-mist">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <SectionIntro eyebrow="The problem" title="Activity is not a system.">
            <p>
              Most businesses aren't short of marketing. There's a website, some posts, the odd
              boosted ad, a WhatsApp number that rings. Each piece exists. None of them talk to each
              other, and the budget quietly leaks out of the gaps in between.
            </p>
          </SectionIntro>
          <div className="max-w-xl self-end text-[1.05rem] leading-relaxed text-suit lg:pb-1">
            <p>
              Disconnected tactics feel busy and stay expensive. A connected system compounds: the
              strategy sharpens the content, the content earns the visibility, and the visibility
              feeds a conversion path that works the same way every time.
            </p>
            <p className="mt-4 font-medium text-ink">
              That's what we build. Here's the system, in plain language.
            </p>
          </div>
        </div>
      </section>

      {/* FOUND MAP — signature */}
      <section aria-labelledby="found-heading" className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="The FOUND system" title="Five connected stages. One outcome: chosen.">
            <p>
              FOUND is how BuzzCraft turns a business from invisible to chosen: findable in search,
              on the map locally, understood by AI assistants, nudging every visitor to one clear
              action, and done by systems so no lead leaks. Each stage feeds the next.
            </p>
          </SectionIntro>
          <h2 id="found-heading" className="sr-only">
            The FOUND framework
          </h2>
          <FoundMap />
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-y border-silver bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="What we build" title="Three pillars. One connected system.">
            <p>
              Every engagement strengthens one or more of these, and the connections between them
              are where the growth lives.
            </p>
          </SectionIntro>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                href: "/services#strategy",
                title: "Strategy & Growth Direction",
                blurb:
                  "Clear direction before expensive activity. We define who you serve, why you win and what to do first.",
                items: ["Positioning and offer clarity", "Audience insight", "Go-to-market planning", "Practical growth roadmaps"],
              },
              {
                href: "/services#visibility",
                title: "Visibility & Content Systems",
                blurb:
                  "Durable visibility where your buyers actually look: search, local search, AI assistants and social.",
                items: ["SEO and local search", "AEO and GEO", "Authority content", "Google Business Profile"],
              },
              {
                href: "/services#conversion",
                title: "Conversion Systems & Automation",
                blurb:
                  "Everything between the click and the payment, built to work the same way every time.",
                items: ["Websites and landing pages", "WhatsApp lead journeys", "Follow-up automation", "Analytics and measurement"],
              },
            ].map((pillar) => (
              <article key={pillar.href} className="card flex flex-col p-7">
                <h3 className="font-display text-xl font-bold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-suit">{pillar.blurb}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-suit">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 flex-none bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href={pillar.href} className="link-grow mt-auto pt-5 font-medium">
                  Explore this pillar &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPRINT */}
      <section className="bg-charcoal text-paper">
        <div className="container-page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionIntro
              light
              eyebrow="The cleanest place to start"
              title="The Visibility & Lead Recovery Sprint"
            >
              <p>
                A fixed-scope, 10-working-day engagement that diagnoses where you're losing
                visibility and leads, then fixes the highest-impact gaps: your Google Business
                Profile, your key pages, one conversion landing page and a WhatsApp lead flow that
                stops enquiries leaking.
              </p>
            </SectionIntro>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/sprint" className="btn btn-gold">
                Explore the Sprint
              </Link>
              <Link href="/scorecard" className="btn btn-outline-light">
                Not ready? Start free
              </Link>
            </div>
          </div>
          <div className="border border-suit/60 bg-ink/40 p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              R18,500 &middot; 10 working days &middot; 50% deposit to book
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-silver">
              {[
                "Deep 15-point visibility scorecard",
                "Google Business Profile optimisation",
                "On-site fixes across up to 5 key pages",
                "One conversion-focused landing page",
                "One answer-first content asset",
                "WhatsApp lead flow, set up and tested",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 flex-none bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="Proof" title="Systems we've built, told straight.">
            <p>
              Real work for real South African and UK brands. No invented numbers, no borrowed
              logos: where results are commercially sensitive, we show you the problem and the
              system instead of a made-up percentage.
            </p>
          </SectionIntro>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((cs) => (
              <article key={cs.slug} className="card p-7">
                <p className="font-mono text-[0.68rem] uppercase tracking-widest text-goldshade">
                  {cs.sector} &middot; {cs.place}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">{cs.client}</h3>
                <p className="mt-3 text-sm leading-relaxed text-suit">{cs.situation}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                  <Link className="link-grow" href={`/work#${cs.slug}`}>
                    Read the case study &rarr;
                  </Link>
                  {cs.link ? (
                    <a className="link-grow text-suit" href={cs.link} rel="noopener">
                      Visit the live site &#8599;
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <Link href="/work" className="btn btn-ink mt-9">
            See all the work
          </Link>
        </div>
      </section>

      {/* TOOLS */}
      <section className="border-t border-silver bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="Free tools" title="Tools we actually use. Free.">
            <p>
              We build practical tools for our own delivery and our clients' growth. Use them free.
              If they help, imagine what the paid work does.
            </p>
          </SectionIntro>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tools.map((tool) => (
              <article key={tool.name} className="card flex flex-col p-7">
                <h3 className="font-display text-lg font-bold">{tool.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-suit">{tool.blurb}</p>
                {tool.external ? (
                  <a href={tool.href} rel="noopener" className="link-grow mt-auto pt-5 font-medium">
                    {tool.cta} &#8599;
                  </a>
                ) : (
                  <Link href={tool.href} className="link-grow mt-auto pt-5 font-medium">
                    {tool.cta} &rarr;
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="Questions" title="Straight answers." />
          <div className="max-w-3xl">
            <Faq items={homeFaq} />
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(homeFaq)) }}
      />
    </>
  );
}
