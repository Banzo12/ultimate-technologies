import GlassCard from "./ui/GlassCard";

const items = [["Websites", "From R7,000", "Business sites, e-commerce and web apps."], ["Mobile Apps", "From R15,000", "Android and iOS apps built around your goals."], ["Social Media", "From R2,000 per month", "Designed posts, videos and replies, managed for you."]];

export default function PricingTeaser() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-16">
      <h2 className="max-w-[22ch] text-[clamp(28px,4vw,42px)] font-bold">Clear pricing, in Rand.</h2>
      <p className="mb-10 mt-4 max-w-[56ch] text-muted">Bronze, Silver and Gold packages so you know where you stand before we talk.</p>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map(([t, p, d]) => (
          <GlassCard key={t} href="/pricing" className="hover:-translate-y-1"><h3 className="text-lg font-semibold text-silver">{t}</h3><p className="font-display text-2xl font-bold">{p}</p><p className="text-muted">{d}</p><span className="mt-auto pt-3 font-medium text-brand2">See all packages →</span></GlassCard>
        ))}
      </div>
    </section>
  );
}
