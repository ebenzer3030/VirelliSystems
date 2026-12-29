import Illustration from "@/components/Illustration";

const steps = [
  { image: "discover", alt: "A magnifying glass finding the weak spot in a process", title: "Discover", copy: "A free audit finds where time leaks." },
  { image: "design", alt: "A blueprint being drawn", title: "Design", copy: "You see the plan and the cost first." },
  { image: "build", alt: "A crane lowering the last block into place", title: "Build", copy: "We connect it, test it and train your team." },
  { image: "support", alt: "Two gears and a spanner", title: "Support", copy: "We monitor it, fix it and improve it." },
];

export default function HowItWorks() {
  return (
    <section id="process" className="scroll-mt-16">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          How a build runs
        </h2>
        <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {steps.map((s) => (
            <li key={s.title}>
              <Illustration name={s.image} alt={s.alt} width={720} height={600} />
              <h3 className="mt-4 text-lg font-bold text-ink sm:text-xl">{s.title}</h3>
              <p className="mt-1 text-base leading-snug text-muted">{s.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
