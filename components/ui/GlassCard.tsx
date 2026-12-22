import Link from "next/link";

const base = "rounded-[18px] border border-line bg-navy2/55 p-8 backdrop-blur-lg";

export default function GlassCard({ children, href, className = "" }: { children: React.ReactNode; href?: string; className?: string }) {
  if (href) return <Link href={href} className={`${base} flex flex-col gap-2.5 transition-colors hover:border-brand2/60 ${className}`}>{children}</Link>;
  return <div className={`${base} ${className}`}>{children}</div>;
}
