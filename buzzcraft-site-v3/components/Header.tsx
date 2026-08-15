"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-silver bg-paper/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-1" aria-label="BuzzCraft home">
          <span className="font-display text-xl font-extrabold tracking-tight">
            Buzz<span className="text-goldshade">Craft</span>
            <span className="text-gold">.</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`link-grow py-1 text-[0.95rem] font-medium ${
                pathname === item.href ? "text-ink" : "text-suit hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/scorecard" className="btn btn-gold !min-h-[42px] !px-4 !py-2 text-sm">
            Get my Scorecard
          </Link>
        </nav>

        <button
          type="button"
          className="btn btn-outline !min-h-[44px] !px-3 !py-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="font-mono text-sm">
            {open ? "Close" : "Menu"}
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-silver bg-paper md:hidden"
        >
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="border-b border-mist py-3.5 text-lg font-medium"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="border-b border-mist py-3.5 text-lg font-medium">
              Contact
            </Link>
            <Link href="/scorecard" className="btn btn-gold mt-4">
              Get my Scorecard
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
