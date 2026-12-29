export default function FinalCTA() {
  return (
    <section className="bg-accent text-white">
      <div className="container-content flex flex-col gap-8 py-14 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
          Spend your time on the work that grows the business.
        </h2>
        <a
          href="#lead-form"
          className="tap-target inline-flex shrink-0 items-center justify-center self-start rounded-md bg-white px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-accent-dim lg:self-auto"
        >
          Book a free systems audit
        </a>
      </div>
    </section>
  );
}
