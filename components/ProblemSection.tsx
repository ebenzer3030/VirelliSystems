import Illustration from "@/components/Illustration";

const sides = [
  {
    image: "messy",
    alt: "A desk buried in paper and sticky notes, with a phone showing missed calls",
    title: "Today",
    copy: "Missed calls, double typing, follow-ups that slip.",
  },
  {
    image: "tidy",
    alt: "The same desk cleared, with a screen ticking off calls, jobs, follow-ups and paperwork",
    title: "With Virelli",
    copy: "Every call answered. Nothing typed twice.",
  },
];

export default function ProblemSection() {
  return (
    <section>
      <div className="container-content py-16 sm:py-24">
        <h2 className="max-w-3xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          Your team is doing work a system should be doing.
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-10">
          {sides.map((s) => (
            <figure key={s.title}>
              <Illustration name={s.image} alt={s.alt} />
              <figcaption className="mt-5">
                <p className="text-xl font-bold text-ink sm:text-2xl">{s.title}</p>
                <p className="mt-1 text-base text-muted sm:text-lg">{s.copy}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
