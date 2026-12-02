const steps = [
  {
    number: "01",
    title: "Discover",
    copy: "A free systems audit. We look at how work moves through your business and find where time and money leak.",
  },
  {
    number: "02",
    title: "Design",
    copy: "We map the system, agree what it will do and what it costs before anything is built. No surprises.",
  },
  {
    number: "03",
    title: "Build",
    copy: "We build, connect it to your existing tools, test it on real work and train your team to use it.",
  },
  {
    number: "04",
    title: "Support",
    copy: "We monitor it, fix what needs fixing and keep improving it as your business changes.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="hairline-top scroll-mt-16">
      <div className="container-content py-16 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
          How we work
        </p>
        <h2 className="mt-4 max-w-lg text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
          Discover → Design → Build → Support
        </h2>

        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.number} className="relative">
              <span className="text-sm font-medium text-mutedDark">{step.number}</span>
              <h3 className="mt-3 text-lg font-medium text-ink sm:text-xl">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">{step.copy}</p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute right-[-1.1rem] top-1.5 hidden h-px w-6 bg-hairline lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
