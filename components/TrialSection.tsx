const bars = [40, 75, 55, 100, 65, 85, 45];

export default function TrialSection() {
  return (
    <section id="trial" className="scroll-mt-16 bg-deep text-white">
      <div className="container-content pb-16 sm:pb-24">
        <h3 className="text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
          Try Ava on your real calls, free for 7 days.
        </h3>

        {/* One tile per trial day */}
        <div aria-hidden="true" className="mt-8 grid grid-cols-7 gap-1.5 sm:gap-3">
          {bars.map((_, day) => (
            <div key={day} className="rounded-md bg-surface px-1 py-3 text-center sm:rounded-xl sm:py-5">
              <span className="block text-lg font-bold sm:text-2xl">{day + 1}</span>
              <span className="mt-2 flex h-6 items-center justify-center gap-[2px] sm:h-10 sm:gap-1">
                {bars.slice(0, 5).map((_, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-accent sm:w-1.5"
                    style={{ height: `${bars[(i + day * 2) % bars.length]}%` }}
                  />
                ))}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            We set her up around your business and you forward your calls. Keep
            her on a plan, or we switch her off and you owe nothing.
          </p>
          <a
            href="#lead-form"
            className="tap-target inline-flex shrink-0 items-center justify-center self-start rounded-md bg-white px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-accent-dim lg:self-auto"
          >
            Start my 7-day free trial
          </a>
        </div>
      </div>
    </section>
  );
}
