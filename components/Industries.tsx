import Illustration from "@/components/Illustration";

const groups = [
  {
    image: "clinic",
    alt: "A client walking up to a clinic",
    title: "Clinics, dental and salons",
    copy: "After-hours calls, bookings and reminders.",
  },
  {
    image: "transport",
    alt: "A truck pulling out of a freight depot",
    title: "Transport and logistics",
    copy: "Dispatch calls, tracking enquiries and paperwork.",
  },
];

export default function Industries() {
  return (
    <section className="bg-surfaceAlt">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          Industries we know
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-10">
          {groups.map((g) => (
            <div key={g.title}>
              <Illustration name={g.image} alt={g.alt} />
              <h3 className="mt-5 text-xl font-bold text-ink sm:text-2xl">{g.title}</h3>
              <p className="mt-1 text-base text-muted sm:text-lg">{g.copy}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-base text-muted">
          Also working with trades, property and professional services.
        </p>
      </div>
    </section>
  );
}
