import { Check } from "lucide-react";
import Button from "./ui/Button";
import GlassCard from "./ui/GlassCard";
import { serviceDetails } from "@/data/serviceDetails";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-3 font-display text-[15px] font-semibold text-silver">{title}</h4>
      <ul className="grid gap-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 text-[15px] text-muted"><Check size={16} className="mt-1 shrink-0 text-brand2" />{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ServiceDetails() {
  return (
    <section className="mx-auto grid max-w-[1160px] gap-6 px-6 pb-20">
      {serviceDetails.map((d) => (
        <GlassCard key={d.id} className="scroll-mt-24 md:p-10" >
          <div id={d.id} className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-[clamp(24px,3vw,32px)] font-bold">{d.headline}</h3>
              <p className="text-muted">{d.description}</p>
              <Button href={d.href} className="mt-auto">{d.cta}</Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <List title="What we build" items={d.services} />
              <List title="What your business gains" items={d.benefits} />
            </div>
          </div>
        </GlassCard>
      ))}
    </section>
  );
}
