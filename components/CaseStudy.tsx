// Transport partner build (client not named at their request). Keep this factual: no invented results or numbers.
// Add real outcomes (calls handled, hours saved) only once they're measured.
const built = [
  "Ava answers the company's calls 24/7",
  "Collects the caller's enquiry details",
  "Notifies the owners and transfers calls to the right person",
];

const next = [
  "Consignment number collection and tracking enquiries",
  "Quote requests",
  "Further automation of day-to-day operations",
];

export default function CaseStudy() {
  return (
    <section id="work" className="hairline-top scroll-mt-16 bg-surface/40">
      <div className="container-content py-16 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
          Our work
        </p>
        <h2 className="mt-4 max-w-xl text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
          A Melbourne transport &amp; logistics company
        </h2>
        <p className="mt-3 inline-flex rounded-full border border-hairline px-3 py-1 text-xs text-muted">
          Partner build · Phase 1
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
            <h3 className="text-sm font-medium uppercase tracking-wide text-mutedDark">The problem</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              The owners are often on the road.
              Customer and partner calls come in at all hours, and every missed
              one is a missed job or a delayed answer.
            </p>
          </div>

          <div className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 sm:p-8">
            <h3 className="text-sm font-medium uppercase tracking-wide text-accent-bright">What we built</h3>
            <ul className="mt-4 space-y-3">
              {built.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-ink sm:text-base">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
            <h3 className="text-sm font-medium uppercase tracking-wide text-mutedDark">What&apos;s next</h3>
            <ul className="mt-4 space-y-3">
              {next.map((n) => (
                <li key={n} className="flex items-start gap-2.5 text-sm text-muted sm:text-base">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hairline" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          This is how we like to work: start with one system that solves a
          real problem, prove it, then automate the next step.
        </p>
      </div>
    </section>
  );
}
