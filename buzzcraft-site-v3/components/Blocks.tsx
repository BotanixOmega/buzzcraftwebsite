import Link from "next/link";
import Image from "next/image";
import { site, wa, waMessages, nav, tools, socialLinks } from "@/lib/site";

/* ---------- Social icons (inline, no icon library needed) ---------- */
function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
    focusable: false,
  };
  switch (name) {
    case "Instagram":
      return (
        <svg {...common}>
          <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52.01-4.76.07-1.08.05-1.66.23-2.05.38-.51.2-.88.44-1.26.82-.38.38-.62.75-.82 1.26-.15.39-.33.97-.38 2.05-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05 1.08.23 1.66.38 2.05.2.51.44.88.82 1.26.38.38.75.62 1.26.82.39.15.97.33 2.05.38 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.08-.05 1.66-.23 2.05-.38.51-.2.88-.44 1.26-.82.38-.38.62-.75.82-1.26.15-.39.33-.97.38-2.05.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.08-.23-1.66-.38-2.05a3.4 3.4 0 0 0-.82-1.26 3.4 3.4 0 0 0-1.26-.82c-.39-.15-.97-.33-2.05-.38C15.52 4.01 15.15 4 12 4Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.15-2.98a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...common}>
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
        </svg>
      );
    case "X":
      return (
        <svg {...common}>
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg {...common}>
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H5.9v-2.9h2.54V9.85c0-2.52 1.5-3.9 3.78-3.9 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------- Section intro ---------- */
export function SectionIntro({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={light ? "eyebrow eyebrow--light" : "eyebrow"}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? "text-paper" : "text-ink"}`}>
        {title}
      </h2>
      {children ? (
        <div className={`mt-4 text-[1.05rem] leading-relaxed ${light ? "text-silver" : "text-suit"}`}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ---------- FAQ (server-rendered, native disclosure) ---------- */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-8">
      {items.map((item) => (
        <details key={item.q} className="faq">
          <summary>{item.q}</summary>
          <div>{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/* ---------- Closing CTA band ---------- */
export function CtaBand({
  title = "Talk to a person, not a pipeline.",
  body = "The fastest way to reach BuzzCraft is WhatsApp. Tell us where your growth feels stuck and we'll give you a straight answer, even if the answer is that you don't need us yet.",
  waMessage = waMessages.general,
}: {
  title?: string;
  body?: string;
  waMessage?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="bg-charcoal text-paper">
      <div className="container-page py-16 sm:py-20">
        <p className="eyebrow eyebrow--light">
          {site.location.city} &middot; {site.location.region} &middot; {site.location.country}
        </p>
        <h2 id="cta-heading" className="mt-3 max-w-xl text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-silver">{body}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={wa(waMessage)} className="btn btn-gold">
            WhatsApp BuzzCraft
          </a>
          <Link href="/scorecard" className="btn btn-outline-light">
            Get my free Scorecard
          </Link>
        </div>
        <p className="mt-6 text-sm text-silver">
          Prefer email?{" "}
          <a className="link-grow font-medium text-gold" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-ink/40 bg-ink text-silver">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-xs">
          <Image
            src="/brand/wordmark-gold.webp"
            alt="BuzzCraft"
            width={180}
            height={55}
            className="h-auto w-44"
          />
          <p className="mt-4 text-sm leading-relaxed">
            {site.tagline} A growth systems agency for ambitious South African businesses, based in{" "}
            {site.location.city}, {site.location.region}.
          </p>
        </div>

        <nav aria-label="Footer: explore">
          <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="link-grow" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="link-grow" href="/scorecard">
                Search Visibility Scorecard
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer: free tools">
          <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Free tools</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {tools.map((tool) =>
              tool.external ? (
                <li key={tool.name}>
                  <a className="link-grow" href={tool.href} rel="noopener">
                    {tool.name} &#8599;
                  </a>
                </li>
              ) : (
                <li key={tool.name}>
                  <Link className="link-grow" href={tool.href}>
                    {tool.name}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a className="link-grow" href={wa(waMessages.general)}>
                WhatsApp {site.whatsapp.display}
              </a>
            </li>
            <li>
              <a className="link-grow" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              {site.location.city}, {site.location.region}, {site.location.country}
            </li>
            <li>
              <Link className="link-grow" href="/contact">
                Contact page
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-charcoal">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-4">
          <p className="text-xs">&copy; {new Date().getFullYear()} BuzzCraft. All rights reserved.</p>
          <ul className="flex items-center gap-1" aria-label="BuzzCraft on social media">
            {socialLinks.map((s) =>
              s.href ? (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`BuzzCraft on ${s.name} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-silver transition-colors hover:text-gold focus-visible:text-gold"
                  >
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ) : null
            )}
          </ul>
          <Link className="link-grow text-xs" href="/privacy">
            Privacy Policy (POPIA)
          </Link>
        </div>
      </div>
    </footer>
  );
}
