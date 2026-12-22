import { TrendingUp, Clock, Zap } from "lucide-react";
import GlassCard from "./ui/GlassCard";

const items = [
  { icon: TrendingUp, title: "Grow Your Business", text: "Reach more customers through powerful digital platforms." },
  { icon: Clock, title: "Work Smarter", text: "Automate repetitive tasks and improve business efficiency." },
  { icon: Zap, title: "Stay Ahead", text: "Leverage modern technology to remain competitive." },
];

export default function ValueProps() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 pb-10 pt-20 text-center">
      <h2 className="mx-auto max-w-[22ch] text-[clamp(28px,4vw,44px)] font-bold">Technology is no longer optional. It’s the foundation of business growth.</h2>
      <div className="mt-12 grid gap-5 text-left md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <GlassCard key={title}>
            <div className="mb-[18px] grid h-[42px] w-[42px] place-items-center rounded-xl border border-brand2/35 bg-brand/15 text-brand2"><Icon size={20} /></div>
            <h3 className="mb-2.5 text-xl font-semibold">{title}</h3>
            <p className="text-muted">{text}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
