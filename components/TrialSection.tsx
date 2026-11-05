const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    copy: "Fill in the 2-minute form. We'll call you to learn your services, hours and how you want calls handled.",
  },
  {
    number: "02",
    title: "We build Ava for you",
    copy: "Ava is set up around your business: your FAQs, your tone and who she passes urgent calls to. No tech work on your end.",
  },
  {
    number: "03",
    title: "Ava answers for 7 days",
    copy: "Forward all your calls, just after-hours calls, or only the ones you miss. You get the details of every call she takes.",
  },
  {
    number: "04",
    title: "Keep her or walk away",
    copy: "If Ava has earned her place, we'll set you up on a plan. If not, we switch her off and you owe nothing.",
  },
];

export default function TrialSection() {
  return (
    <section id="trial" className="hairline-top scroll-mt-16 bg-hero-glow">
      <div className="container-content py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wide text-accent-bright">
            New · 7-day free trial
          </p>
          <h2 className="mt-4 text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Try Ava on your real calls, free for 7 days.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Not a recording. Not a sales pitch. Ava answering your actual
            customers, so you can judge her for yourself.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-hairline bg-surface/80 p-6 backdrop-blur"
            >
              <span className="text-sm font-semibold text-accent-bright">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {step.copy}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a href="#lead-form" className="tap-target inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright sm:text-base">
            Start my 7-day free trial
          </a>
          <p className="text-sm text-mutedDark">
            Not worth it? At least you fed your curiosity.
          </p>
        </div>
      </div>
    </section>
  );
}
