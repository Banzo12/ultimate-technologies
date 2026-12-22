import GlassCard from "./ui/GlassCard";
import { services } from "@/data/services";
import { serviceIcons } from "./icons";

export default function ServicesGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.slice(0, limit).map((s) => {
        const Icon = serviceIcons[s.id as keyof typeof serviceIcons];
        return (
          <GlassCard key={s.id} href={`/services/${s.id}`} className="hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(47,107,255,0.2)]">
            <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-violet text-white"><Icon size={22} /></div>
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="text-muted">{s.text}</p>
            <span className="mt-auto pt-3 font-medium text-brand2">Learn more →</span>
          </GlassCard>
        );
      })}
    </div>
  );
}
