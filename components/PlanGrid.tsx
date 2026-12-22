import { Check } from "lucide-react";
import Button from "./ui/Button";
import type { Plan } from "@/data/pricing";

export default function PlanGrid({ plans }: { plans: Plan[] }) {
  return (
    <div className="grid items-stretch gap-5 md:grid-cols-3">
      {plans.map((p) => (
        <div key={p.name} className={`relative flex flex-col rounded-[22px] border p-8 backdrop-blur-lg ${p.popular ? "border-brand bg-gradient-to-b from-brand/25 via-violet/10 to-navy2/60 shadow-[0_20px_60px_rgba(47,107,255,0.28)]" : "border-line bg-navy2/55"}`}>
          {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-brand to-violet px-3 py-1 text-xs font-semibold tracking-wide">MOST POPULAR</span>}
          <h3 className="font-display text-lg font-semibold text-silver">{p.name}</h3>
          <p className="mt-3 font-display text-[28px] font-bold leading-tight">{p.price}</p>
          <p className="mt-1 text-sm text-muted">{p.note ?? "Starting estimate"}</p>
          <p className="mt-5 font-medium">{p.tagline}</p>
          {p.ideal && <p className="mt-1.5 text-[15px] text-muted">{p.ideal}</p>}
          {p.includes && <ul className="my-6 grid gap-2">{p.includes.map((i) => <li key={i} className="flex gap-2.5 text-[15px] text-muted"><Check size={16} className="mt-1 shrink-0 text-brand2" />{i}</li>)}</ul>}
          <Button href="/contact" variant={p.popular ? "primary" : "ghost"} className="mt-auto">{p.cta}</Button>
        </div>
      ))}
    </div>
  );
}
