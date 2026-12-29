const steps = [
  {
    title: "Tell us about your business",
    copy: "Fill in the 2-minute form. We'll call you to learn your services, hours and how you want calls handled.",
  },
  {
    title: "We build Ava for you",
    copy: "Ava is set up around your business: your FAQs, your tone and who she passes urgent calls to. No tech work on your end.",
  },
  {
    title: "Ava answers for 7 days",
    copy: "Forward all your calls, just after-hours calls, or only the ones you miss. You get the details of every call she takes.",
  },
  {
    title: "Keep her or walk away",
    copy: "If Ava has earned her place, we'll set you up on a plan. If not, we switch her off and you owe nothing.",
  },
];

export default function TrialSection() {
  return (
    <section id="trial" className="scroll-mt-16 bg-deep text-white">
      <div className="container-content pb-16 sm:pb-24">
        <div className="grid gap-10 border-t border-white/20 pt-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Try Ava on your real calls, free for 7 days.
            </h3>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Not a recording. Ava answering your actual customers, so you can
              judge her for yourself.
            </p>
            <a
              href="#lead-form"
              className="tap-target mt-8 inline-flex items-center justify-center rounded-md bg-white px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-accent-dim"
            >
              Start my 7-day free trial
            </a>
          </div>
          <ol>
            {steps.map((step) => (
              <li key={step.title} className="border-t border-white/20 py-5 first:border-t-0 first:pt-0">
                <h4 className="text-lg font-bold">{step.title}</h4>
                <p className="mt-1.5 text-base leading-relaxed text-white/75">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
