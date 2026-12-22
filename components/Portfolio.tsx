"use client";
import { useState } from "react";
import GlassCard from "./ui/GlassCard";
import { projects } from "@/data/portfolio";

export default function Portfolio() {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-14">
      <p className="mb-8 max-w-[62ch] text-muted">The projects below are concept demonstrations showing the kind of work we build. They are not completed client projects. Real client work will appear here as it is delivered.</p>
      <div className="mb-10 flex flex-wrap gap-2">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-brand bg-brand/20 text-white" : "border-line text-silver hover:border-silver"}`}>{c}</button>)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.filter((p) => cat === "All" || p.category === cat).map((p) => (
          <GlassCard key={p.title} className="flex flex-col !p-4">
            <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line" style={{ background: `linear-gradient(135deg, hsl(${p.hue} 80% 14%), hsl(${p.hue} 90% 40%))` }}>
              <div className="absolute inset-x-4 top-4 flex gap-1.5"><i className="h-2 w-2 rounded-full bg-white/40" /><i className="h-2 w-2 rounded-full bg-white/30" /><i className="h-2 w-2 rounded-full bg-white/20" /></div>
              <div className="absolute inset-x-5 top-10 space-y-2"><div className="h-3 w-2/3 rounded bg-white/50" /><div className="h-2 w-1/2 rounded bg-white/25" /><div className="mt-4 grid grid-cols-3 gap-2"><div className="h-12 rounded bg-white/15" /><div className="h-12 rounded bg-white/15" /><div className="h-12 rounded bg-white/15" /></div></div>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-3 pt-5">
              <div className="flex items-center justify-between gap-2 text-xs"><span className="text-brand2">{p.category}</span>{p.concept && <span className="rounded-full border border-line px-2.5 py-0.5 text-silver">Concept project</span>}</div>
              <h3 className="text-lg font-semibold">{p.title}</h3><p className="text-[15px] text-muted">{p.description}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
