import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="container-page flex flex-col items-center py-24 text-center sm:py-32">
        <Image
          src="/brand/buzz-wave.webp"
          alt="Buzz, the BuzzCraft bee mascot, waving"
          width={180}
          height={180}
          priority
        />
        <p className="eyebrow mt-8">404 &middot; Page not found</p>
        <h1 className="mt-4 max-w-xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          This page has buzzed off
        </h1>
        <p className="mt-4 max-w-md text-suit">
          The link is broken or the page has moved. Ironically, fixing dead ends is
          literally our job, so let's get you somewhere useful.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-gold">
            Back to the homepage
          </Link>
          <Link href="/scorecard" className="btn btn-outline">
            Get my free Scorecard
          </Link>
        </div>
      </div>
    </section>
  );
}
