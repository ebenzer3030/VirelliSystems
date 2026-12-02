export default function FinalCTA() {
  return (
    <section className="hairline-top bg-hero-glow">
      <div className="container-content py-20 text-center sm:py-28">
        <h2 className="mx-auto max-w-2xl text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
          Spend your time on the work that grows the business.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-muted sm:text-lg">
          Let systems handle the rest.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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

        <div className="mt-16 border-t border-hairline pt-10">
          <p className="text-lg font-medium tracking-[0.14em] text-ink">
            VIRELLI <span className="font-light text-accent-bright">SYSTEMS</span>
          </p>
          <p className="mt-1.5 text-sm text-mutedDark">We engineer smarter ways to work.</p>
        </div>
      </div>
    </section>
  );
}
