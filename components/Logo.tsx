import { site } from "@/data/site";

export default function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 font-display text-[17px] font-bold tracking-wide">
      <span className="relative inline-block h-[26px] w-[26px] rounded-lg bg-gradient-to-br from-brand to-[#8fb5ff]">
        <span className="absolute inset-[7px] rounded-full border-2 border-bg" />
      </span>
      {site.name}
    </a>
  );
}
