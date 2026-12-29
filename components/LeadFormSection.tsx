import LeadForm from "@/components/LeadForm";

const points = [
  "Free systems audit: we find what's worth automating",
  "Or start a 7-day free trial of Ava, our AI receptionist",
  "No obligation, no lock-in",
];

export default function LeadFormSection() {
  return (
    <section id="lead-form" className="scroll-mt-16">
      <div className="container-content grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
            Let&apos;s look at your business.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Tell us a little about your business and what you need. We&apos;ll
            call you to talk it through.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-ink sm:text-base">
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white"
                >
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
