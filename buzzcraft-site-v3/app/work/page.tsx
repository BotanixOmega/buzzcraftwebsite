import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/Blocks";
import { caseStudies, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work — Real Clients, Real Systems",
  description:
    "Case studies from real BuzzCraft clients: Nativ Genetix Soweto, SKNN CARE LNDN, CZApay and QuickBill. What we found, what we built and what changed. No invented metrics, no stock-photo testimonials.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow rise">Proof, not promises</p>
          <h1 className="rise-2 mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Real clients. Real systems. <span className="signal">Real names.</span>
          </h1>
          <p className="rise-3 mt-6 max-w-2xl text-lg text-suit">
            Every case study below is a real business you can look up. We describe what we
            found, what we built and what changed, in plain language. Where a result can't
            be honestly measured yet, we say so instead of inventing a percentage.
          </p>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <div className="space-y-10">
            {caseStudies.map((cs, i) => (
              <article
                key={cs.slug}
                id={cs.slug}
                aria-labelledby={`${cs.slug}-heading`}
                className="card scroll-mt-28 p-8 sm:p-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <p className="font-mono text-sm text-goldshade">
                      Case {String(i + 1).padStart(2, "0")} &middot; {cs.sector}
                    </p>
                    <h2
                      id={`${cs.slug}-heading`}
                      className="mt-2 text-2xl font-bold text-ink sm:text-3xl"
                    >
                      {cs.client}
                    </h2>
                    <p className="mt-1 text-sm text-suit">{cs.place}</p>
                  </div>
                  {cs.link ? (
                    <a
                      href={cs.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      Visit the live site
                      <span className="sr-only"> for {cs.client} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="text-sm text-suit">Brand and landing work, pre-launch</p>
                  )}
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-3">
                  <div>
                    <h3 className="eyebrow">The situation</h3>
                    <p className="mt-3 text-suit">{cs.situation}</p>
                  </div>
                  <div>
                    <h3 className="eyebrow">The system we built</h3>
                    <ul className="mt-3 space-y-2">
                      {cs.built.map((b) => (
                        <li key={b} className="flex gap-3 text-suit">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="eyebrow">What changed</h3>
                    <p className="mt-3 text-suit">{cs.changed}</p>
                    <Link
                      href={cs.pillar.href}
                      className="link-grow mt-4 inline-block font-medium text-ink"
                    >
                      Pillar: {cs.pillar.label}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-suit">
            You'll notice there are no &ldquo;417% growth&rdquo; graphs here. When a client
            gives us permission to publish measured before-and-after numbers, we will, with
            the methodology attached. Until then, the work speaks and the sites are live for
            you to judge.
          </p>
        </div>
      </section>

      <CtaBand
        title="Want your business on this page?"
        body="Tell us what you're building and where growth feels stuck. If we're a fit, we'll start with a diagnosis, not a pitch."
        waMessage={waMessages.work}
      />
    </>
  );
}
