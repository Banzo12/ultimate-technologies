"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./ui/Button";
import { site } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/70 backdrop-blur-xl">
      <nav aria-label="Main" className="relative mx-auto flex h-[68px] max-w-[1160px] items-center justify-between px-6">
        <Logo />
        <div className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-[68px] flex-col items-start border-b border-line bg-bg/95 px-6 pb-5 pt-3 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
          {site.nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`w-full py-3 text-[15px] hover:text-white md:w-auto md:py-0 ${path.startsWith(l.href) ? "font-medium text-white" : "text-silver"}`}>{l.label}</Link>
          ))}
          <Button href="/contact" className="mt-2 md:mt-0">Start Your Project</Button>
        </div>
        <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-[10px] border border-line md:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
    </header>
  );
}
