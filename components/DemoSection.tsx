const abilities = [
  {
    title: "Answers 24/7",
    copy: "Evenings, weekends and public holidays. All calls, after hours only, or just the ones you miss.",
  },
  {
    title: "Handles the enquiry",
    copy: "Answers questions about your business, qualifies the caller and takes their details.",
  },
  {
    title: "Passes it to you",
    copy: "Sends you a summary of every call and transfers urgent ones to the right person.",
  },
];

export default function DemoSection() {
  return (
    <section id="ava" className="hairline-top scroll-mt-16 bg-hero-glow">
      <div className="container-content py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
            Start here · AI receptionist
          </p>
          <h2 className="mt-4 text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Meet Ava. The easiest first step into AI.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Ava is quick to set up, you keep your number, and she&apos;s often
            the first system we build before automating more of the business.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {abilities.map((a) => (
            <div key={a.title} className="rounded-2xl border border-hairline bg-surface/80 p-6 backdrop-blur">
              <h3 className="text-lg font-medium text-ink">{a.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{a.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
