import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Faq, faqJsonLd, SectionIntro } from "@/components/Blocks";
import { site, wa, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Visibility & Lead Recovery Sprint — R18,500, 10 Working Days",
  description:
    "A fixed-scope, fixed-price sprint that diagnoses why your business is hard to find and fixes the highest-impact problems: Google Business Profile, on-site SEO, a conversion landing page and a WhatsApp lead flow. R18,500, 10 working days.",
  alternates: { canonical: "/sprint" },
};

const deliverables = [
  {
    name: "Deep Search Visibility Scorecard",
    detail:
      "The full diagnostic version of our free scorecard: where you rank, where you're invisible, what AI assistants say about you, and where leads currently leak.",
  },
  {
    name: "Google Business Profile optimisation",
    detail:
      "Categories, services, photos, posts and review strategy set up properly, so \u201cnear me\u201d searches actually surface you.",
  },
  {
    name: "On-site fixes, up to 5 pages",
    detail:
      "Titles, headings, internal links, page speed and structured data corrected on your five most important pages.",
  },
  {
    name: "One conversion landing page",
    detail:
      "A single page with one job: turn your best traffic into enquiries, with one obvious next step and no dead ends.",
  },
  {
    name: "One answer-first content asset",
    detail:
      "A structured piece that answers the question your buyers actually ask, written so search engines and AI assistants can quote it.",
  },
  {
    name: "WhatsApp lead flow setup",
    detail:
      "Click-to-chat with pre-filled context, routed so enquiries land where you'll see them and follow-up stops depending on memory.",
  },
];

const timeline = [
  {
    days: "Days 1\u20132",
    title: "Diagnose",
    detail:
      "Intake call, access setup and the deep scorecard. We find out exactly where you're invisible and where leads leak before touching anything.",
  },
  {
    days: "Days 3\u20135",
    title: "Foundations",
    detail:
      "Google Business Profile optimisation and on-site fixes across your five most important pages. The boring, compounding work most agencies skip.",
  },
  {
    days: "Days 6\u20138",
    title: "Build",
    detail:
      "Your conversion landing page and answer-first content asset go live, structured for search engines and AI assistants alike.",
  },
  {
    days: "Days 9\u201310",
    title: "Connect & hand over",
    detail:
      "WhatsApp lead flow wired in, measurement baseline recorded, and a handover call where we walk you through everything you now own.",
  },
];

const forYou = [
  "You run an established South African business with real customers and real revenue",
  "You know people are searching for what you do, but the enquiries aren't reaching you",
  "You want fixes shipped, not a 40-page report that becomes a coaster",
  "You can give us access and a decision-maker's attention for two weeks",
];

const notForYou = [
  "You want guaranteed rankings or overnight results. Nobody honest sells those",
  "You're pre-launch with no offer, no customers and no site. Start with the free Scorecard instead",
  "You want someone to run all your marketing forever. The Sprint is fixed-scope by design",
  "You need a bespoke build with custom scope. Those conversations start after a Sprint, not before",
];

const faqs = [
  {
    q: "How much does the Sprint cost and what are the payment terms?",
    a: "The Visibility & Lead Recovery Sprint is R18,500, fixed. A 50% deposit books your slot and the balance is due at handover. No hidden extras, no surprise scope creep.",
  },
  {
    q: "How long does the Sprint take?",
    a: "Ten working days from kick-off to handover, provided we get access and answers when we need them. The timeline is part of the product: it forces focus on the fixes that matter most.",
  },
  {
    q: "Do you guarantee rankings or traffic?",
    a: "No, and you should be suspicious of anyone who does. We guarantee the deliverables, built on Google's published best practice, with a measured baseline recorded before and after, so you can see exactly what changed.",
  },
  {
    q: "What happens after the Sprint?",
    a: "You own everything we built and you can run with it yourself. At the handover call we'll discuss whether ongoing support makes sense for you. There's no obligation and no auto-renewal.",
  },
  {
    q: "My website is a mess. Can you still work with it?",
    a: "Usually, yes. The on-site fixes cover your five most important pages on most common platforms. If the diagnosis shows the site itself is the bottleneck, we'll tell you straight and scope a rebuild honestly instead of polishing something broken.",
  },
];

function sprintJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Visibility & Lead Recovery Sprint",
    serviceType: "Search visibility and lead generation sprint",
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      email: site.email,
    },
    areaServed: "South Africa",
    description:
      "A 10 working day, fixed-scope sprint: deep search visibility scorecard, Google Business Profile optimisation, on-site fixes across up to five pages, one conversion landing page, one answer-first content asset and a WhatsApp lead flow.",
    offers: {
      "@type": "Offer",
      price: "18500",
      priceCurrency: "ZAR",
      url: `${site.url}/sprint`,
      availability: "https://schema.org/InStock",
    },
  };
}

export default function SprintPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow rise">The flagship &middot; Fixed scope, fixed price</p>
          <h1 className="rise-2 mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            The Visibility &amp; Lead Recovery <span className="signal">Sprint</span>
          </h1>
          <p className="rise-3 mt-6 max-w-2xl text-lg text-suit">
            Ten working days. One team. The highest-impact fixes to how your business gets
            found, trusted and chosen, shipped and handed over. Not a proposal. Not a
            retainer. A result you can point at.
          </p>
          <div className="rise-3 mt-8 flex flex-wrap items-center gap-4">
            <a href={wa(waMessages.sprint)} className="btn btn-gold">
              Book my Sprint on WhatsApp
            </a>
            <Link href="/scorecard" className="btn btn-outline">
              Not sure yet? Start with the free Scorecard
            </Link>
          </div>
          <dl className="rise-3 mt-10 grid max-w-2xl grid-cols-1 gap-6 border-t border-silver pt-8 sm:grid-cols-3">
            <div>
              <dt className="eyebrow">Price</dt>
              <dd className="mt-1 text-2xl font-bold text-ink">R18,500</dd>
              <dd className="text-sm text-suit">50% deposit to book</dd>
            </div>
            <div>
              <dt className="eyebrow">Timeline</dt>
              <dd className="mt-1 text-2xl font-bold text-ink">10 days</dd>
              <dd className="text-sm text-suit">working days, kick-off to handover</dd>
            </div>
            <div>
              <dt className="eyebrow">Scope</dt>
              <dd className="mt-1 text-2xl font-bold text-ink">6 deliverables</dd>
              <dd className="text-sm text-suit">fixed, listed below in full</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Why a sprint */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro
            eyebrow="Why a sprint"
            title="Because audits without fixes are just expensive bad news"
          />
          <div className="mt-8 grid max-w-4xl gap-8 sm:grid-cols-2">
            <p className="text-suit">
              Most small businesses don't need a year of retainers to fix their visibility.
              They need a short, focused block of expert work on the handful of problems
              causing most of the damage: an unloved Google Business Profile, pages that
              search engines can't read properly, and enquiries that leak because nobody
              follows up.
            </p>
            <p className="text-suit">
              The Sprint packages diagnosis and repair together. You don't pay us to tell
              you what's wrong and then pay again to fix it. By day ten the fixes are live,
              the baseline is measured, and you own every asset we built. What happens next
              is your call.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section aria-labelledby="deliverables-heading" className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro
            eyebrow="What you get"
            title="Six deliverables. No padding."
          />
          <span id="deliverables-heading" className="sr-only">
            Sprint deliverables
          </span>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((d, i) => (
              <article key={d.name} className="card p-6">
                <p className="font-mono text-sm text-goldshade">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-bold text-ink">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-suit">{d.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-charcoal text-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro
            light
            eyebrow="How the ten days run"
            title="Diagnose first. Then fix, build and connect."
          />
          <ol className="mt-10 grid gap-6 lg:grid-cols-4">
            {timeline.map((t) => (
              <li key={t.days} className="rounded-xl border border-suit/40 bg-ink/40 p-6">
                <p className="font-mono text-sm text-gold">{t.days}</p>
                <h3 className="mt-2 text-lg font-bold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{t.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-sm text-silver">
            Honest assurance, in writing: we guarantee the deliverables, built on Google's
            published best practice, with a measured baseline before and after. We never
            guarantee rankings, traffic volumes or AI citations, because nobody honestly can.
          </p>
        </div>
      </section>

      {/* Fit */}
      <section className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="Fit check" title="The Sprint is not for everyone" />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="card p-8">
              <h3 className="text-lg font-bold text-ink">It's built for you if&hellip;</h3>
              <ul className="mt-4 space-y-3">
                {forYou.map((item) => (
                  <li key={item} className="flex gap-3 text-suit">
                    <span aria-hidden="true" className="mt-1 font-bold text-growth">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-8">
              <h3 className="text-lg font-bold text-ink">It's the wrong buy if&hellip;</h3>
              <ul className="mt-4 space-y-3">
                {notForYou.map((item) => (
                  <li key={item} className="flex gap-3 text-suit">
                    <span aria-hidden="true" className="mt-1 font-bold text-alert">
                      &ndash;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-suit">
            Bespoke projects have their place, and we take them on selectively from
            R25,000 upwards. But almost every engagement should start with the Sprint,
            because scoping a big build without a diagnosis is guesswork in a nice suit.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="Straight answers" title="Sprint questions, answered" />
          <div className="mt-8 max-w-3xl">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to stop leaking leads?"
        body="Message us on WhatsApp with the word Sprint and a link to your website. We'll confirm fit within one working day, and if the Sprint isn't the right buy for you, we'll say so."
        waMessage={waMessages.sprint}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sprintJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
    </>
  );
}
