// Services section (kept in Features.tsx so existing imports keep working).
const services = [
  {
    title: "Custom AI agents",
    copy: "Voice and chat agents that answer calls, handle enquiries, qualify leads and pass the right conversations to your team.",
    examples: ["AI receptionist", "Website chat", "Lead qualification"],
  },
  {
    title: "Workflow automation",
    copy: "We map the repetitive steps in your business and automate them: follow-ups, reminders, data entry, document handling.",
    examples: ["Follow-up sequences", "Job and booking updates", "Document processing"],
  },
  {
    title: "Custom software & dashboards",
    copy: "Internal tools built for how you actually work, not how off-the-shelf software assumes you work.",
    examples: ["Operations dashboards", "Client portals", "Internal tools"],
  },
  {
    title: "Integrations",
    copy: "Connect the systems you already pay for so information moves on its own instead of being re-typed.",
    examples: ["CRMs", "Booking systems", "Transport management systems (TMS)", "APIs"],
  },
];

export default function Features() {
  return (
    <section id="services" className="scroll-mt-16 bg-surfaceAlt">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          What we build
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Every build starts with your business, not a template. We pick the
          simplest system that solves the problem.
        </p>

        <div className="mt-12">
          {services.map((s) => (
            <div
              key={s.title}
              className="grid gap-3 border-t border-grid py-7 lg:grid-cols-[1fr_1.3fr_1fr] lg:gap-10 lg:py-9"
            >
              <h3 className="text-xl font-bold tracking-[-0.01em] text-ink sm:text-2xl">{s.title}</h3>
              <p className="text-base leading-relaxed text-muted">{s.copy}</p>
              <ul className="text-base leading-relaxed text-ink">
                {s.examples.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
