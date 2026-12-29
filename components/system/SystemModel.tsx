"use client";

import { useEffect, useRef, useState } from "react";
import type { SystemScene } from "./scene";

const steps = [
  { title: "9:42 pm. The phone rings.", copy: "The office is shut. The call still gets answered." },
  { title: "Ava takes the job.", copy: "Pickup, drop-off, pallets and a number to call back." },
  { title: "It lands on the board.", copy: "Nobody typed it in twice." },
  { title: "The truck does the run.", copy: "The driver already has the job and the address." },
  { title: "The docket comes back.", copy: "Proof of delivery is filed and the job is closed." },
];

const STEP_SECONDS = 3.6;

export default function SystemModel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clock = useRef({ step: 0, progress: 0 });
  const playing = useRef(true);
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let scene: SystemScene | null = null;
    let frame = 0;
    let last = 0;
    let visible = false;
    let gone = false;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      playing.current = false;
      setIsPlaying(false);
      clock.current.progress = 0.3;
    }

    const tick = (now: number) => {
      frame = 0;
      if (!scene || !visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const c = clock.current;
      if (playing.current) {
        c.progress += dt / STEP_SECONDS;
        if (c.progress >= 1) {
          c.progress = 0;
          c.step = (c.step + 1) % steps.length;
          setActive(c.step);
        }
      }
      scene.render(c.step, c.progress, playing.current ? now / 1000 : 0);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame && scene && visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    // Only runs while it is on screen.
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    seen.observe(canvas);
    const sized = new ResizeObserver(() => scene?.resize());
    sized.observe(canvas);

    // three.js loads after the page, so it never delays the headline.
    import("./scene")
      .then(({ createSystemScene }) => {
        if (gone) return;
        scene = createSystemScene(canvas, still);
        start();
      })
      .catch(() => setFailed(true));

    let dragX: number | null = null;
    const down = (e: PointerEvent) => {
      dragX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (dragX === null) return;
      scene?.turn(e.clientX - dragX);
      dragX = e.clientX;
    };
    const up = () => (dragX = null);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      scene?.dispose();
    };
  }, []);

  const go = (i: number) => {
    // When paused, show each step partway through, where its action is visible.
    clock.current = { step: i, progress: playing.current ? 0 : [0.3, 0.7, 0.3, 0.45, 0.4][i] };
    setActive(i);
  };
  const toggle = () => {
    playing.current = !playing.current;
    setIsPlaying(playing.current);
  };

  return (
    <div>
      {!failed && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="3D model of a freight job moving from a phone call, to Ava, to the job board, to a truck, and back to the office screen"
          className="block aspect-[6/5] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:aspect-[2/1] lg:aspect-[2.3/1]"
        />
      )}

      <div className="container-content">
        <div className="flex items-center justify-between gap-4 pb-3">
          <p className="text-sm text-muted">Example system: one freight job, start to finish.</p>
          {!failed && (
            <button
              type="button"
              onClick={toggle}
              className="tap-target shrink-0 px-2 text-sm font-semibold text-accent-bright underline-offset-4 hover:underline"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
          )}
        </div>
        <ol className="grid lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={on ? "step" : undefined}
                  className={`tap-target w-full border-t-2 py-3 text-left transition-colors lg:py-4 ${
                    on ? "border-accent" : "border-grid hover:border-muted"
                  }`}
                >
                  <span className={`block text-base font-semibold ${on ? "text-ink" : "text-muted"}`}>
                    {s.title}
                  </span>
                  <span
                    className={`mt-1 text-sm leading-snug text-muted lg:block ${on || failed ? "block" : "hidden"}`}
                  >
                    {s.copy}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
