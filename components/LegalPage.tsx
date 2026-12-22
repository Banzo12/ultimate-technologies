import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-[780px] px-6 py-16">
        <h1 className="text-[clamp(32px,5vw,48px)] font-bold">{title}</h1>
        <p className="mt-3 text-sm text-muted">Draft template. Have it reviewed by a legal professional before launch.</p>
        {sections.map(([h, t]) => <section key={h} className="mt-8"><h2 className="mb-2 text-xl font-semibold">{h}</h2><p className="text-muted">{t}</p></section>)}
      </main>
      <Footer />
    </>
  );
}
