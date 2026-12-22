import Button from "./ui/Button";
import Visual from "./Visuals";

type Props = { title: string; text: string; visual?: string; cta?: { label: string; href: string } };

export default function PageHeader({ title, text, visual, cta }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(700px_380px_at_85%_0%,rgba(139,92,246,0.22),transparent_60%),radial-gradient(800px_400px_at_10%_100%,rgba(47,107,255,0.22),transparent_60%)]">
      <div className={`mx-auto grid max-w-[1160px] items-center gap-8 px-6 py-14 md:py-20 ${visual ? "md:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div className="animate-fadeup">
          <h1 className="max-w-[20ch] text-[clamp(32px,5vw,54px)] font-bold">{title}</h1>
          <p className="mt-5 max-w-[56ch] text-lg text-muted">{text}</p>
          {cta && <div className="mt-8"><Button href={cta.href}>{cta.label}</Button></div>}
        </div>
        {visual && <div className="mx-auto aspect-[420/340] w-full max-w-[420px]"><Visual name={visual} /></div>}
      </div>
    </section>
  );
}
