import Link from "next/link";

const styles = {
  primary: "bg-brand text-white shadow-[0_8px_30px_rgba(47,107,255,0.35)]",
  ghost: "border-line text-[#eef2fa] bg-white/[0.03] hover:border-silver",
};

export default function Button({ href, variant = "primary", children, className = "" }: { href: string; variant?: keyof typeof styles; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-xl border border-transparent px-6 py-3 text-[15px] font-medium transition hover:-translate-y-0.5 ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
