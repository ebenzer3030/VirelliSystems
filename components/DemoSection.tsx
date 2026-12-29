import Illustration from "@/components/Illustration";

export default function DemoSection() {
  return (
    <section id="ava" className="scroll-mt-16 bg-deep text-white">
      <div className="container-content grid items-center gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <div>
          <h2 className="text-balance text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            You&apos;re closed. Ava isn&apos;t.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            Our AI receptionist answers 24/7, takes the details and puts
            urgent calls through to you. You keep your number.
          </p>
        </div>
        <Illustration
          name="closed"
          alt="A closed shop at night, with Ava taking a 9:42 pm call out the front"
          width={1300}
          height={1000}
        />
      </div>
    </section>
  );
}
