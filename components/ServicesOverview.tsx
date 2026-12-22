import GlassCard from "./ui/GlassCard";
import { services } from "@/data/services";

export default function ServicesOverview() {
  return (
    <section id="services" className="mx-auto max-w-[1160px] px-6 py-20">
      <h2 className="max-w-[20ch] text-[clamp(28px,4vw,42px)] font-bold">Solutions built around your business goals.</h2>
      <p className="mb-11 mt-4 max-w-[56ch] text-muted">Five core services, each designed to solve a real business problem, not just deliver code.</p>
      <div className="grid gap-5 md:grid-cols-6">
        {services.map((s, i) => (
          <GlassCard key={s.title} href={`#${s.id}`} className={i < 3 ? "md:col-span-2" : "md:col-span-3"}>
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="text-muted">{s.text}</p>
            <span className="mt-auto pt-3.5 font-medium text-brand2">{s.cta}</span>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
