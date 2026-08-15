import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, SectionIntro } from "@/components/Blocks";
import { tools } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Tools — Scorecard, Blueprint Builder & Prompt OS",
  description:
    "Free BuzzCraft tools: the Search Visibility Scorecard, the Local Website Blueprint Builder and the BuzzCraft Prompt OS. Practical, no-signup-wall tools for South African businesses.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-silver bg-paper">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow rise">Useful before you pay us a cent</p>
          <h1 className="rise-2 mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Tools we built. <span className="signal">Free to use.</span>
          </h1>
          <p className="rise-3 mt-6 max-w-2xl text-lg text-suit">
            We'd rather prove we're useful than tell you we are. These are working tools
            from our own delivery kit, opened up for anyone to use. No forced newsletter
            gates, no countdown timers pretending to expire.
          </p>
        </div>
      </section>

      {/* Tools grid */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <SectionIntro eyebrow="The toolkit" title="Three ways to get value today" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {tools.map((tool, i) => (
              <article key={tool.name} className="card flex flex-col p-8">
                <p className="font-mono text-sm text-goldshade">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-xl font-bold text-ink">{tool.name}</h2>
                <p className="mt-3 flex-1 text-suit">{tool.blurb}</p>
                <div className="mt-6">
                  {tool.external ? (
                    <a
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ink"
                    >
                      {tool.cta}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={tool.href} className="btn btn-gold">
                      {tool.cta}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-sm text-suit">
            The Scorecard is the best starting point: it's the same 15-point framework we
            use to open every Sprint, and it tells you in plain language where you're
            invisible and where leads leak.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
