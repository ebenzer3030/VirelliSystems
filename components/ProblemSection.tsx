const rows = [
  ["Calls go to voicemail after hours", "Every call answered and logged"],
  ["Enquiries copied between email, CRM and spreadsheets", "Data flows between your tools automatically"],
  ["Follow-ups depend on someone remembering", "Follow-ups and reminders sent on time"],
  ["Reports pulled together by hand", "One dashboard showing what matters"],
];

export default function ProblemSection() {
  return (
    <section>
      <div className="container-content py-16 sm:py-24">
        <h2 className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          Your team is doing work a system should be doing.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Missed calls, details typed into three different tools, follow-ups
          that slip, paperwork chased by hand. We find those jobs and build
          systems that handle them.
        </p>

        <table className="mt-12 w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="text-sm text-mutedDark">
              <th className="w-1/2 pb-3 pr-4 font-medium">Today</th>
              <th className="w-1/2 pb-3 font-medium">With Virelli</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([today, after]) => (
              <tr key={today} className="border-t border-hairline align-top">
                <td className="py-4 pr-4 text-base leading-snug text-muted sm:py-5 sm:text-lg">{today}</td>
                <td className="py-4 text-base font-semibold leading-snug text-ink sm:py-5 sm:text-lg">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
