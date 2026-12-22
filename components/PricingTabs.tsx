"use client";
import { useState } from "react";
import PlanGrid from "./PlanGrid";
import { websitePlans, appPlans, socialPlans } from "@/data/pricing";

const tabs = [
  { id: "web", label: "Websites", plans: websitePlans, note: "All packages are starting estimates. Final project pricing will be determined after understanding your business requirements, desired functionality and project scope." },
  { id: "app", label: "Mobile Apps", plans: appPlans, note: "Pricing depends on application complexity, operating systems, integrations and functionality. Final quotations are confirmed after a requirements discussion." },
  { id: "social", label: "Social Media", plans: socialPlans, note: "Event coverage, staff training, printing, websites and extra shoots are quoted separately. Payment is upfront, with 30 days’ notice to cancel." },
];

export default function PricingTabs() {
  const [active, setActive] = useState("web");
  const tab = tabs.find((t) => t.id === active)!;
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-14">
      <div role="tablist" aria-label="Pricing categories" className="mb-12 inline-flex gap-1 rounded-2xl border border-line bg-navy/60 p-1.5">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)} className={`rounded-xl px-5 py-2.5 text-[15px] font-medium transition ${active === t.id ? "bg-gradient-to-r from-brand to-violet text-white" : "text-silver hover:text-white"}`}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel"><PlanGrid plans={tab.plans} /><p className="mt-8 max-w-[70ch] text-sm text-muted">{tab.note}</p></div>
      <p className="mt-4"><a href="/contact" className="font-medium text-brand2 hover:text-white">Need something different? Request a custom quotation.</a></p>
    </section>
  );
}
