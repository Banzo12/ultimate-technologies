import { Target, Sparkles, PenTool, BadgeCheck, Layers, LifeBuoy } from "lucide-react";
import GlassCard from "./ui/GlassCard";

const items = [
  { icon: Target, title: "Business-Focused Solutions", text: "Technology developed around real business objectives." },
  { icon: Sparkles, title: "Modern Innovation", text: "Solutions built using modern technologies and development practices." },
  { icon: PenTool, title: "Custom Development", text: "Every project is designed around the client’s needs." },
  { icon: BadgeCheck, title: "Transparent Pricing", text: "Clear project scopes and pricing expectations." },
  { icon: Layers, title: "Scalable Solutions", text: "Technology designed to grow alongside the business." },
  { icon: LifeBuoy, title: "Ongoing Support", text: "Continued assistance after project delivery." },
];

export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-16">
      <h2 className="max-w-[20ch] text-[clamp(28px,4vw,42px)] font-bold">Your technology partner for what’s next.</h2>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <GlassCard key={title}>
            <div className="mb-[18px] grid h-[42px] w-[42px] place-items-center rounded-xl border border-brand2/35 bg-brand/15 text-brand2"><Icon size={20} /></div>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="text-muted">{text}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
