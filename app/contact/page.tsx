import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Virelli Systems",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="container-content py-16 sm:py-24">
          <h1 className="text-3xl tracking-tight text-ink sm:text-4xl">Talk to Virelli</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Questions about Ava or the 7-day free trial? Call us, message us on
            Instagram, or fill in the form and we&apos;ll call you.
          </p>

          <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
            <a href="tel:+61411272805" className="rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-accent/60">
              <p className="text-sm text-mutedDark">Call</p>
              <p className="mt-2 text-lg font-medium text-ink">0411 272 805</p>
            </a>
            <a href="https://www.instagram.com/virellisystems" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-accent/60">
              <p className="text-sm text-mutedDark">Instagram</p>
              <p className="mt-2 text-lg font-medium text-ink">@virellisystems</p>
            </a>
            <div className="rounded-2xl border border-hairline bg-surface p-6">
              <p className="text-sm text-mutedDark">Based in</p>
              <p className="mt-2 text-lg font-medium text-ink">Melbourne, VIC</p>
            </div>
          </div>

          <a href="/#lead-form" className="tap-target inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright sm:text-base mt-10">
            Start my 7-day free trial
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
