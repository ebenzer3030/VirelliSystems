import SystemModel from "@/components/system/SystemModel";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-stage pb-14 sm:pb-20">
      <div className="container-content grid gap-6 pt-12 sm:pt-16 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <h1 className="max-w-3xl text-balance text-[2.7rem] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
          We engineer smarter ways to work.
        </h1>
        <div>
          <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Virelli builds AI agents, automations and software for Australian
            businesses. The repetitive work runs itself and your team gets
            time back.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#lead-form"
              className="tap-target inline-flex items-center justify-center whitespace-nowrap rounded-md bg-accent px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-bright"
            >
              Book a free systems audit
            </a>
            <a
              href="#ava"
              className="tap-target inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-3.5 text-base font-semibold text-ink underline decoration-mutedDark/50 decoration-2 underline-offset-8 transition-colors hover:decoration-accent"
            >
              Try the AI receptionist
            </a>
          </div>
        </div>
      </div>
      <div className="mt-6 lg:-mt-2">
        <SystemModel />
      </div>
    </section>
  );
}
