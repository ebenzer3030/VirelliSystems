"use client";

import Link from "next/link";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#ava", label: "AI Receptionist" },
  { href: "/#process", label: "How We Work" },
  { href: "/#work", label: "Our Work" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline/70 bg-base/85 backdrop-blur">
      <div className="container-content flex h-16 items-center justify-between sm:h-[72px]">
        <Link href="/" className="flex items-center gap-2" aria-label="Virelli Systems home">
          <span className="text-lg font-semibold tracking-[0.14em] text-ink sm:text-xl">
            VIRELLI
          </span>
          <span className="hidden text-lg font-light tracking-[0.14em] text-accent-bright sm:inline">
            SYSTEMS
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/#lead-form"
          className="tap-target inline-flex items-center rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-bright sm:px-5"
        >
          <span className="sm:hidden">Free audit</span>
          <span className="hidden sm:inline">Book a free systems audit</span>
        </a>
      </div>
    </header>
  );
}
