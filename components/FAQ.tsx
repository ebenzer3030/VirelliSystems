"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What does Virelli actually do?",
    a: "We design and build systems that take repetitive work off your team: AI agents that answer calls and enquiries, automations that move information between your tools, custom software and dashboards, and integrations between the systems you already use.",
  },
  {
    q: "What is the free systems audit?",
    a: "A conversation (and sometimes a visit) where we look at how work moves through your business: calls, bookings, paperwork, data entry, follow-ups. You get a short list of what's worth automating first and what it would take. No obligation.",
  },
  {
    q: "Do I have to replace my current software?",
    a: "Usually not. We build around the tools you already use and connect them. We only suggest new software when it's clearly the simpler option.",
  },
  {
    q: "How much does a custom system cost?",
    a: "It depends on the scope. We agree the scope and price with you before anything is built, so you know exactly what you're paying for.",
  },
  {
    q: "Where does the AI receptionist fit in?",
    a: "Ava, our AI receptionist, is the quickest way to start. She answers your calls 24/7, handles enquiries and passes urgent calls to you. You can try her free for 7 days, and many businesses add more automation once she's running.",
  },
  {
    q: "Do I need to change my phone number for Ava?",
    a: "No. In most cases you forward your existing number to Ava: all calls, after hours only, or just the calls you don't pick up. We'll confirm the setup with your phone provider when we onboard you.",
  },
  {
    q: "What happens after the 7-day trial?",
    a: "You decide. If you want to keep Ava, we'll walk you through the plans. If not, we switch her off and you owe nothing.",
  },
  {
    q: "Where are you based?",
    a: "Melbourne, Victoria. We work with Australian businesses and can meet in person around Melbourne.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="scroll-mt-16 bg-surfaceAlt">
      <div className="container-content py-16 sm:py-24">
        <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          Common questions
        </h2>

        <div className="mt-10 divide-y divide-grid border-t border-grid">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="tap-target flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-base font-semibold text-ink sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-xl text-muted transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 pr-10 max-w-3xl text-base leading-relaxed text-muted">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
