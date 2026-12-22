import Button from "./ui/Button";
import Visual from "./Visuals";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(900px_500px_at_85%_10%,rgba(139,92,246,0.25),transparent_60%),radial-gradient(900px_500px_at_0%_90%,rgba(47,107,255,0.28),transparent_65%)] py-14 md:py-24">
      <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-6 md:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 animate-fadeup md:order-1">
          <h1 className="text-[clamp(40px,6vw,68px)] font-bold">We build the <span className="text-gradient">digital future.</span></h1>
          <p className="my-6 max-w-[54ch] text-lg text-muted">Websites, mobile apps, AI solutions, custom software and social media management. We turn business ideas into digital experiences that drive growth.</p>
          <div className="flex flex-wrap gap-3.5"><Button href="/services">Explore Our Solutions</Button><Button href="/contact" variant="ghost">Start Your Project</Button></div>
          <p className="mt-8 text-sm tracking-wide text-silver">{site.slogan}</p>
        </div>
        <div className="order-1 mx-auto aspect-[420/340] w-full max-w-[460px] md:order-2">
          {site.heroPhoto ? <img src={site.heroPhoto} alt="" className="h-full w-full rounded-3xl object-cover" /> : <Visual name="home" />}
        </div>
      </div>
    </section>
  );
}
