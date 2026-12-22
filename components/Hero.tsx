import Button from "./ui/Button";
import HeroVisual from "./HeroVisual";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="bg-[radial-gradient(900px_500px_at_80%_20%,rgba(47,107,255,0.22),transparent_60%),radial-gradient(700px_400px_at_0%_100%,rgba(16,27,56,0.9),transparent_70%)] py-16 md:py-24">
      <div className="mx-auto grid max-w-[1160px] items-center gap-12 px-6 md:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 md:order-1">
          <h1 className="text-[clamp(40px,6vw,68px)] font-bold">We build the digital future.</h1>
          <p className="my-6 max-w-[52ch] text-lg text-muted md:mb-9">From high-performing websites and innovative mobile applications to intelligent AI solutions, we transform business ideas into powerful digital experiences that drive growth.</p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="#services">Explore Our Solutions</Button>
            <Button href="#contact" variant="ghost">Start Your Project</Button>
          </div>
          <p className="mt-8 text-sm tracking-wide text-silver">{site.slogan}</p>
        </div>
        <div className="order-1 md:order-2"><HeroVisual /></div>
      </div>
    </section>
  );
}
