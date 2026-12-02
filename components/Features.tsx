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
    <section id="services" className="hairline-top scroll-mt-16 bg-surface/40">
      <div className="container-content py-16 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
          What we build
        </p>
        <h2 className="mt-4 max-w-xl text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
          Custom AI · Automation · Software · Integrations
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Every build starts with your business, not a template. We pick the
          simplest system that solves the problem.
        </p>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="bg-surface p-6 sm:p-8">
              <h3 className="text-lg font-medium text-ink sm:text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{s.copy}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.examples.map((e) => (
                  <li
                    key={e}
                    className="rounded-full border border-hairline bg-surfaceAlt px-3 py-1 text-xs text-muted"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
