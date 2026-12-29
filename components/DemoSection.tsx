const abilities = [
  {
    title: "Answers 24/7",
    copy: "Evenings, weekends and public holidays. All calls, after hours only, or just the ones you miss.",
  },
  {
    title: "Handles the enquiry",
    copy: "Answers questions about your business, qualifies the caller and takes their details.",
  },
  {
    title: "Passes it to you",
    copy: "Sends you a summary of every call and transfers urgent ones to the right person.",
  },
];

export default function DemoSection() {
  return (
    <section id="ava" className="scroll-mt-16 bg-deep text-white">
      <div className="container-content py-16 sm:py-24">
        <h2 className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
          Meet Ava, our AI receptionist. The easiest place to start.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          Ava is quick to set up, you keep your number, and she&apos;s often
          the first system we build before automating more of the business.
        </p>

        <dl className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {abilities.map((a) => (
            <div key={a.title}>
              <dt className="text-xl font-bold">{a.title}</dt>
              <dd className="mt-2 text-base leading-relaxed text-white/75">{a.copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
