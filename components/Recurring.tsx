import { Check } from "lucide-react";
import Button from "./ui/Button";

const items = ["Website maintenance", "Website hosting management", "Website security monitoring", "Software maintenance", "Technical support", "Website updates", "Automation management"];

export default function Recurring() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-16">
      <div className="rounded-3xl border border-line bg-gradient-to-br from-navy2 via-navy to-brand/20 p-8 md:p-14">
        <h2 className="max-w-[22ch] text-[clamp(26px,3.6vw,40px)] font-bold">We build it. We maintain it. We help it grow.</h2>
        <p className="mt-4 max-w-[58ch] text-silver">Keep your digital product secure, updated and performing well with optional monthly services after your project is complete.</p>
        <ul className="my-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => <li key={i} className="flex gap-2.5 rounded-xl border border-line bg-bg/40 px-4 py-3 text-[15px]"><Check size={16} className="mt-1 shrink-0 text-brand2" />{i}</li>)}
        </ul>
        <Button href="#contact">Request Monthly Pricing</Button>
        <p className="mt-4 text-sm text-muted">Optional services, quoted according to your requirements.</p>
      </div>
    </section>
  );
}
