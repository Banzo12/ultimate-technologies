import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PlanGrid from "@/components/PlanGrid";
import GlassCard from "@/components/ui/GlassCard";
import CtaBand from "@/components/CtaBand";
import { services } from "@/data/services";
import { websitePlans, appPlans, socialPlans } from "@/data/pricing";

const plans = { website: websitePlans, mobile: appPlans, "social-media": socialPlans } as Record<string, typeof websitePlans>;

export function generateStaticParams() { return services.map((s) => ({ slug: s.id })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = services.find((x) => x.id === params.slug);
  return { title: s ? `${s.title} | Ultimate Technologies` : "Services" };
}

function List({ title, items }: { title: string; items: string[] }) {
  return (<GlassCard><h2 className="mb-4 text-xl font-semibold">{title}</h2><ul className="grid gap-2.5">{items.map((i) => <li key={i} className="flex gap-2.5 text-muted"><Check size={16} className="mt-1 shrink-0 text-brand2" />{i}</li>)}</ul></GlassCard>);
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = services.find((x) => x.id === params.slug);
  if (!s) notFound();
  const p = plans[s.id];
  return (
    <main>
      <PageHeader title={s.headline} text={s.description} visual={s.visual} cta={{ label: s.cta, href: p ? "#packages" : "/contact" }} />
      <section className="mx-auto grid max-w-[1160px] gap-5 px-6 py-14 md:grid-cols-2"><List title="What we build" items={s.items} /><List title="What your business gains" items={s.benefits} /></section>
      {p && (<section id="packages" className="mx-auto max-w-[1160px] scroll-mt-20 px-6 pb-14"><h2 className="mb-8 text-[clamp(26px,3.4vw,36px)] font-bold">Packages</h2><PlanGrid plans={p} /><p className="mt-6"><Link href="/pricing" className="font-medium text-brand2 hover:text-white">Compare all pricing →</Link></p></section>)}
      <section className="mx-auto max-w-[1160px] px-6 pb-14"><h2 className="mb-5 text-xl font-semibold">More services</h2><div className="flex flex-wrap gap-2">{services.filter((x) => x.id !== s.id).map((x) => <Link key={x.id} href={`/services/${x.id}`} className="rounded-full border border-line px-4 py-2 text-sm text-silver transition hover:border-brand2 hover:text-white">{x.title}</Link>)}</div></section>
      <CtaBand />
    </main>
  );
}
