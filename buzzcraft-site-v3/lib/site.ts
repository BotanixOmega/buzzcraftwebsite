/**
 * BuzzCraft site configuration — the single source of truth for company
 * facts, URLs and contact details. Update values here, never inline in pages.
 *
 * Verified sources:
 * - WhatsApp number and email: BuzzCraft "1.3% Profit Squeeze" published PDF.
 * - Tool URLs: fetched and confirmed live on 27 July 2026.
 * NOTE: the experimental site used hello@buzzcraft.co.za. The published PDF
 * uses info@buzzcraft.co.za, which is used here. Confirm one canonical inbox.
 */

export const site = {
  name: "BuzzCraft",
  legalName: "BuzzCraft",
  tagline: "Crafting Buzz. Creating Impact.",
  description:
    "BuzzCraft builds search-visible, AI-ready websites and lead systems that help South African businesses get found, trusted and chosen.",
  url: "https://www.buzzcraft.co.za",
  locale: "en_ZA",
  location: {
    city: "Johannesburg",
    region: "Gauteng",
    country: "South Africa",
    countryCode: "ZA",
  },
  email: "info@buzzcraft.co.za",
  whatsapp: {
    display: "+27 67 952 1325",
    e164: "27679521325",
  },
  founder: {
    name: "Keegan Goocin",
    role: "Co-Founder",
    github: "https://github.com/KeeganG85",
  },
} as const;

/** Build a wa.me deep link with a pre-filled message. */
export function wa(message: string): string {
  return `https://wa.me/${site.whatsapp.e164}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: "Hi BuzzCraft, I would like to talk about growing my business.",
  sprint: "Hi BuzzCraft, I would like to book the Visibility & Lead Recovery Sprint.",
  work: "Hi BuzzCraft, I have a project similar to your work and would like to chat.",
  scorecard: "Hi BuzzCraft, I would like my free Search Visibility Scorecard. My business is: ",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/sprint", label: "The Sprint" },
  { href: "/work", label: "Work" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
] as const;

/** External tools — every URL verified live before publishing. */
export const tools = [
  {
    name: "Search Visibility Scorecard",
    href: "/scorecard",
    external: false,
    blurb:
      "A 15-point review of how findable your business is on Google, local search and AI assistants, delivered free within 48 hours.",
    cta: "Get my Scorecard",
  },
  {
    name: "Local Website Blueprint Builder",
    href: "https://local-website-blueprint.vercel.app",
    external: true,
    blurb:
      "Answer a few questions about your business and get a practical website blueprint built for local search and conversion.",
    cta: "Build my blueprint",
  },
  {
    name: "BuzzCraft Prompt OS",
    href: "https://buzzcraft.co.za/promptlibrary/",
    external: true,
    blurb:
      "The working library of AI prompts we use for marketing, content and client delivery. Steal them.",
    cta: "Open the library",
  },
] as const;

/** Case studies — real clients only, defensible claims only. */
export const caseStudies = [
  {
    slug: "nativ-genetix-soweto",
    client: "Nativ Genetix Soweto",
    sector: "Cannabis wellness retail",
    place: "Soweto, Johannesburg",
    link: "https://nativgenetixsoweto.co.za",
    situation:
      "A neighbourhood wellness dispensary with a strong local reputation, a growing product range and no coherent digital storefront. Placeholder products in the catalogue, DNS issues keeping the domain unstable, and no content engine for local search.",
    built: [
      "Full e-commerce product architecture across 30+ SKUs and multiple categories",
      "CMS and featured-image workflows for The Chronicle, the brand's blog engine",
      "A distinctive, brand-true product photography system rooted in Soweto visual references",
      "DNS and database-layer fixes to stabilise the store's foundations",
      "A social media strategy dashboard for planning and publishing",
    ],
    changed:
      "The brand moved from an unstable placeholder store to a coherent, locally rooted digital storefront with a working content and publishing rhythm, owned in-house.",
    pillar: { label: "Visibility & Content Systems", href: "/services#visibility" },
  },
  {
    slug: "sknn-care-lndn",
    client: "SKNN CARE LNDN",
    sector: "Nurse-led aesthetics and skincare",
    place: "London, UK",
    link: "https://www.sknncarelndn.co.uk",
    situation:
      "A CQC-registered, nurse-led London aesthetics brand needing a credible website, consistent premium visual assets and a compliant way to present treatments to prospective clients in a regulated category.",
    built: [
      "The live brand website, with WhatsApp-first booking journeys",
      "A complete interactive brand style guide with embedded, dependency-free assets",
      "Custom image-composition tooling for consistent campaign visuals",
      "A UK-compliance-conscious approach to treatment claims and imagery",
    ],
    changed:
      "The brand's visual output became consistent and repeatable, and the website now carries bookings through the same WhatsApp journey every time. The live site credits \u201cWebsite by BuzzCraft\u201d in its footer.",
    pillar: { label: "Conversion Systems & Automation", href: "/services#conversion" },
  },
  {
    slug: "czapay",
    client: "CZApay",
    sector: "Earned wage access fintech",
    place: "South Africa",
    link: null,
    situation:
      "An earned-pay-access platform in a category most South African employers had not heard of, needing a brand system and a landing experience that could explain the model quickly and capture qualified interest.",
    built: [
      "A complete brand system: palette, typography and usage rules in a working style guide",
      "A conversion-led landing experience that explains earned wage access in plain language",
      "Message architecture built for both employers and employees",
      "Terminology governance to keep the brand clear of credit and loan language",
    ],
    changed:
      "The platform gained a consistent, credible brand presence and a landing experience that makes a new financial category understandable in one scroll.",
    pillar: { label: "Strategy & Growth Direction", href: "/services#strategy" },
  },
  {
    slug: "quickbill",
    client: "QuickBill",
    sector: "Invoicing SaaS",
    place: "South Africa",
    link: "https://quickbill.co.za",
    situation:
      "A South African invoicing platform preparing to talk to two very different audiences at once: customers who need clarity and investors who need conviction.",
    built: [
      "A comprehensive marketing strategy package",
      "A client-facing strategy document built for operational use",
      "An investor-facing presentation deck aligned to the same strategic core",
    ],
    changed:
      "One coherent strategic story now serves both the growth team and the investor conversation, instead of two decks quietly contradicting each other.",
    pillar: { label: "Strategy & Growth Direction", href: "/services#strategy" },
  },
] as const;

/** The FOUND framework — how BuzzCraft frames value. */
export const found = [
  {
    letter: "F",
    name: "Findable",
    what: "When people search for what you do, you appear. Not on page four.",
    how: "SEO",
  },
  {
    letter: "O",
    name: "On the map",
    what: "When someone nearby searches \u201cnear me\u201d, you show up with reviews and directions.",
    how: "Local SEO & Google Business Profile",
  },
  {
    letter: "U",
    name: "Understood by AI",
    what: "When ChatGPT or Google's AI answers a question, your business is structured clearly enough to be part of that answer.",
    how: "AEO & GEO",
  },
  {
    letter: "N",
    name: "Nudged to act",
    what: "Visitors are guided to one obvious next step: WhatsApp, call or book. No dead ends.",
    how: "Conversion design",
  },
  {
    letter: "D",
    name: "Done by systems",
    what: "Follow-up and quoting run on automations, so leads stop leaking while you do the actual work.",
    how: "Automation",
  },
] as const;

/**
 * Social profiles — rendered from this single object only, never hardcoded.
 * FLAG: the Facebook URL supplied is a shared-post link, not a permanent page
 * URL. Replace with the page URL (e.g. facebook.com/<pagename>) when confirmed.
 * YouTube has no channel yet — kept as null on purpose. Never invent a URL.
 */
export const socialLinks: { name: string; href: string | null }[] = [
  { name: "Instagram", href: "https://www.instagram.com/buzzcraftza/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/buzzcraftza/" },
  { name: "X", href: "https://x.com/BuzzCraftZa" },
  { name: "Facebook", href: "https://www.facebook.com/share/p/18XyEQDF56/" },
  { name: "YouTube", href: null },
];
