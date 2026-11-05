import AudioPlayer from "@/components/AudioPlayer";

export default function DemoSection() {
  return (
    <section id="demo" className="hairline-top scroll-mt-16 bg-surface/40">
      <div className="container-content py-16 sm:py-24">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Don&apos;t just read about it. Hear it.
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            AI voice agents have never sounded this good. Listen to Ava handle
            real customer calls.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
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

        <div className="mx-auto mt-10 max-w-lg text-center">
          <p className="text-base text-ink">
            Want to hear Ava answering your own customers?
          </p>
          <a href="#lead-form" className="tap-target inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright sm:text-base mt-5">
            Start my 7-day free trial
          </a>
        </div>
      </div>
    </section>
  );
}
