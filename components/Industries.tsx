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
    <section className="bg-surfaceAlt">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          Industries we know
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="text-xl font-bold tracking-[-0.01em] text-ink sm:text-2xl">{g.title}</h3>
              <p className="mt-2 text-base text-muted">{g.copy}</p>
              <ul className="mt-5">
                {g.items.map((item) => (
                  <li key={item} className="border-t border-grid py-3 text-base text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-base text-muted">
          Also working with trades, property and professional services. If
          your business runs on calls, bookings or paperwork, we can help.
        </p>
      </div>
    </section>
  );
}
