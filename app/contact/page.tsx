import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Virelli Systems",
  description: "Contact Virelli Systems about AI reception and business automation.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="container-content flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
          <h1 className="text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Get in touch
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Have a question about Virelli Systems, or want to see how an AI
            receptionist could work for your business? Send us an email or
            request a demo.
          </p>
          <a
            href="mailto:berihun@virelli.com.au"
            className="mt-8 text-lg font-medium text-ink underline underline-offset-4 hover:text-accent"
          >
            berihun@virelli.com.au
          </a>
          <a
            href="/#lead-form"
            className="tap-target mt-10 inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
          >
            Request a demo
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
