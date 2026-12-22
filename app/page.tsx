import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ValueProps from "@/components/ValueProps";
import ServicesGrid from "@/components/ServicesGrid";
import PricingTeaser from "@/components/PricingTeaser";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <ValueProps />
      <section className="mx-auto max-w-[1160px] px-6 py-16">
        <h2 className="max-w-[20ch] text-[clamp(28px,4vw,42px)] font-bold">Solutions built around your business goals.</h2>
        <div className="mb-10 mt-4 flex flex-wrap items-center justify-between gap-4"><p className="max-w-[56ch] text-muted">Pick a service to see what we build, what you gain and what it costs.</p><Button href="/services" variant="ghost">All services</Button></div>
        <ServicesGrid limit={6} />
      </section>
      <PricingTeaser />
      <CtaBand />
    </main>
  );
}
