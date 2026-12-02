export default function ProblemSection() {
  return (
    <section className="hairline-top">
      <div className="container-content py-16 sm:py-24">
        <div className="max-w-xl">
          <h2 className="text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Your team is doing work a system should be doing.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Missed calls, details typed into three different tools, follow-ups
            that slip, paperwork chased by hand. None of it grows the business,
            but all of it takes time. We find those jobs and build systems
            that handle them.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 sm:gap-8">
          <FlowCard
            tone="muted"
            title="Today"
            steps={[
              "Calls go to voicemail after hours",
              "Enquiries copied between email, CRM and spreadsheets",
              "Follow-ups depend on someone remembering",
              "Reports pulled together by hand",
            ]}
          />
          <FlowCard
            tone="accent"
            title="With Virelli"
            steps={[
              "Every call answered and logged",
              "Data flows between your tools automatically",
              "Follow-ups and reminders sent on time",
              "One dashboard showing what matters",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function FlowCard({
  title,
  steps,
  tone,
}: {
  title: string;
  steps: string[];
  tone: "muted" | "accent";
}) {
  const isAccent = tone === "accent";
  return (
    <div
      className={`rounded-2xl border p-6 sm:p-8 ${
        isAccent ? "border-accent/40 bg-accent/[0.06]" : "border-hairline bg-surface"
      }`}
    >
      <p className={`text-sm font-medium ${isAccent ? "text-accent-bright" : "text-mutedDark"}`}>
        {title}
      </p>
      <ul className="mt-5 space-y-4">
        {steps.map((step) => (
          <li key={step} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                isAccent ? "bg-accent text-white" : "bg-hairline text-mutedDark"
              }`}
            >
              {isAccent ? "✓" : "–"}
            </span>
            <span className={`text-sm sm:text-base ${isAccent ? "text-ink" : "text-muted"}`}>
              {step}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
