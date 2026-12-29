import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Virelli Systems",
  description:
    "Talk to Virelli Systems about custom AI, automation, software and integrations for your business. Melbourne-based.",
};

const cardClass =
  "rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-accent/60";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="container-content py-16 sm:py-24">
          <h1 className="text-4xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">Talk to Virelli</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Want to know what could be automated in your business, or want to
            try Ava, our AI receptionist? Call us, email us, or fill in the
            form and we&apos;ll call you.
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href="tel:+61411272805" className={cardClass}>
              <p className="text-sm text-mutedDark">Call</p>
              <p className="mt-2 text-lg font-medium text-ink">0411 272 805</p>
            </a>
            <a href="mailto:berihun@virelli.com.au" className={cardClass}>
              <p className="text-sm text-mutedDark">Email</p>
              <p className="mt-2 break-all text-lg font-medium text-ink">berihun@virelli.com.au</p>
            </a>
            <a
              href="https://www.instagram.com/virellisystems"
              target="_blank"
              rel="noopener noreferrer"
              className={cardClass}
            >
              <p className="text-sm text-mutedDark">Instagram</p>
              <p className="mt-2 text-lg font-medium text-ink">@virellisystems</p>
            </a>
            <div className="rounded-2xl border border-hairline bg-surface p-6">
              <p className="text-sm text-mutedDark">Based in</p>
              <p className="mt-2 text-lg font-medium text-ink">Melbourne, VIC</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="/#lead-form"
              className="tap-target inline-flex items-center justify-center rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright sm:text-base"
            >
              Book a free systems audit
            </a>
            <a
              href="/#ava"
              className="tap-target inline-flex items-center justify-center rounded-md border border-hairline px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-muted sm:text-base"
            >
              Try the AI receptionist
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
