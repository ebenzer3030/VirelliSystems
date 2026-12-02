import AudioPlayer from "@/components/AudioPlayer";

export default function DemoSection() {
  return (
    <section id="ava" className="hairline-top scroll-mt-16 bg-hero-glow">
      <div className="container-content py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent-bright">
            Start here · AI receptionist
          </p>
          <h2 className="mt-4 text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Meet Ava. The easiest first step into AI.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Ava answers your calls 24/7, handles enquiries, qualifies leads and
            passes urgent calls to you. She&apos;s quick to set up, you keep
            your number, and she&apos;s often the first system we build before
            automating more of the business.
          </p>
        </div>

        <div id="demo" className="mt-12 grid max-w-4xl scroll-mt-16 gap-5 md:grid-cols-2">
          <AudioPlayer
            src="/audio/demo-telleish-studio-v2.mp3"
            industry="Beauty studio"
            callType="Booking enquiry"
          />
          <AudioPlayer
            src="/audio/demo-plumbing.mp3"
            industry="Plumbing"
            callType="After-hours emergency call"
          />
        </div>
      </div>
    </section>
  );
}
