const words = ["Websites", "Mobile Apps", "AI Solutions", "Custom Software", "Business Automation", "Social Media Management", "Digital Marketing"];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line bg-navy/60 py-4">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-lg text-silver">
        {row.concat(row).map((w, i) => <span key={i} className="flex items-center gap-10">{w}<i className="h-1.5 w-1.5 rounded-full bg-brand2" /></span>)}
      </div>
    </div>
  );
}
