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
    <section id="trial" className="scroll-mt-16 bg-hero-glow">
      <div className="container-content pb-16 sm:pb-24">
        <div className="max-w-2xl border-t border-hairline pt-12">
          <h3 className="text-xl leading-tight tracking-tight text-ink sm:text-2xl">
            Try Ava on your real calls, free for 7 days.
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Not a recording. Ava answering your actual customers, so you can
            judge her for yourself.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-hairline bg-surface/80 p-6 backdrop-blur"
            >
              <span className="text-sm font-semibold text-accent-bright">{step.number}</span>
              <h4 className="mt-3 text-lg font-medium text-ink">{step.title}</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="#lead-form"
            className="tap-target inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright sm:text-base"
          >
            Start my 7-day free trial
          </a>
        </div>
      </div>
    </section>
  );
}
