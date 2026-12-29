// Services section (kept in Features.tsx so existing imports keep working).
import Illustration from "@/components/Illustration";

const services = [
  {
    image: "agents",
    alt: "Ava answering a customer who asks for a spot on Thursday",
    title: "AI agents",
    copy: "Answer calls and chats, and pass on the ones that need you.",
  },
  {
    image: "automation",
    alt: "Loose paperwork going into a machine and coming out sorted and ticked off",
    title: "Automation",
    copy: "Follow-ups, reminders and paperwork that do themselves.",
  },
  {
    image: "dashboard",
    alt: "A dashboard on a large screen with the same jobs on a phone",
    title: "Software & dashboards",
    copy: "Tools built for how you actually work.",
  },
  {
    image: "integrations",
    alt: "Email, calendar, CRM and accounts blocks plugged into one hub",
    title: "Integrations",
    copy: "The systems you already pay for, finally talking.",
  },
];

export default function Features() {
  return (
    <section id="services" className="scroll-mt-16 bg-surfaceAlt">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          What we build
        </h2>
        <div className="mt-10 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
          {services.map((s) => (
            <div key={s.title}>
              <Illustration name={s.image} alt={s.alt} />
              <h3 className="mt-5 text-xl font-bold text-ink sm:text-2xl">{s.title}</h3>
              <p className="mt-1 text-base text-muted sm:text-lg">{s.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
