const groups = [
  {
    title: "Appointment-based businesses",
    copy: "Clinics, dental practices, salons and med spas.",
    items: [
      "After-hours call answering and booking links",
      "Reminders and follow-ups",
      "Integrations with practice and booking software",
    ],
  },
  {
    title: "Transport & logistics",
    copy: "Carriers, freight and courier operators.",
    items: [
      "24/7 enquiry and dispatch call handling",
      "Consignment and tracking enquiries",
      "Document and data flow between partners and your TMS",
    ],
  },
];

export default function Industries() {
  return (
    <section className="hairline-top">
      <div className="container-content py-16 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
          Who we work with
        </p>
        <h2 className="mt-4 max-w-lg text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
          Industries we know.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
              <h3 className="text-lg font-medium text-ink sm:text-xl">{g.title}</h3>
              <p className="mt-2 text-sm text-muted sm:text-base">{g.copy}</p>
              <ul className="mt-5 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted sm:text-base">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted sm:text-base">
          Also working with trades, property and professional services. If
          your business runs on calls, bookings or paperwork, we can help.
        </p>
      </div>
    </section>
  );
}
