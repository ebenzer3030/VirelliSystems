export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-glow">
      <div className="container-content grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
        <div className="animate-rise">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
            AI Engineering &amp; Business Systems
          </p>

          <h1 className="mt-5 max-w-xl text-[2.2rem] leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            We engineer smarter ways to work.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Virelli designs and builds custom AI agents, automations, software
            and integrations for Australian businesses, so the repetitive work
            runs itself and your team gets time back.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#lead-form"
              className="tap-target inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright sm:text-base"
            >
              Book a free systems audit
            </a>
            <a
              href="#ava"
              className="tap-target inline-flex items-center justify-center rounded-full border border-hairline px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-muted sm:text-base"
            >
              Try the AI receptionist
            </a>
          </div>

          <p className="mt-5 text-xs text-mutedDark sm:text-sm">
            Melbourne-based · Built around the tools you already use · No lock-in
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[380px] lg:max-w-none">
          <SystemVisual />
        </div>
      </div>
    </section>
  );
}

const flows = [
  { from: "Customer calls after hours", to: "Ava answers and takes the details" },
  { from: "New enquiry comes in", to: "Lead added to your CRM" },
  { from: "Job is booked", to: "Calendar and team updated" },
  { from: "Paperwork arrives", to: "Sorted and sent to the right person" },
];

function SystemVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[420px] rounded-[1.8rem] border border-hairline bg-surface p-5 shadow-[0_40px_80px_-30px_rgba(61,92,255,0.35)] sm:p-6"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-mutedDark">
          Your business, automated
        </p>
        <span className="flex items-center gap-1.5 text-xs text-accent-bright">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
          Running
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {flows.map((f) => (
          <div key={f.from} className="rounded-xl border border-hairline bg-surfaceAlt p-3.5">
            <p className="text-xs text-mutedDark">{f.from}</p>
            <div className="mt-2 flex items-center gap-2.5">
              <span className="h-px w-4 shrink-0 bg-accent/70" />
              <p className="text-sm font-medium text-ink">{f.to}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
