const steps = [
  {
    title: "Discover",
    copy: "A free systems audit. We look at how work moves through your business and find where time and money leak.",
  },
  {
    title: "Design",
    copy: "We map the system, agree what it will do and what it costs before anything is built. No surprises.",
  },
  {
    title: "Build",
    copy: "We build, connect it to your existing tools, test it on real work and train your team to use it.",
  },
  {
    title: "Support",
    copy: "We monitor it, fix what needs fixing and keep improving it as your business changes.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="scroll-mt-16">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          How a build runs
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {steps.map((step) => (
            <li key={step.title} className="border-t-2 border-ink pt-4">
              <h3 className="text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
