import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>
        <section className="container-content max-w-3xl py-16 sm:py-24">
          <h1 className="text-3xl tracking-tight text-ink sm:text-4xl">{title}</h1>
          {updated && <p className="mt-3 text-sm text-mutedDark">Last updated {updated}</p>}
          <div className="legal mt-10 space-y-6 text-base leading-relaxed text-muted [&_a]:text-accent-bright [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            {children}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
