import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { contactEmail, hasWhatsApp, waLink } from "@/lib/contact";

const company = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Pricing", "/pricing"], ["Portfolio", "/portfolio"], ["Contact", "/contact"]];

export default function Footer() {
  const h = "mb-3.5 font-display text-[15px] font-semibold text-[#eef2fa]";
  const ul = "grid gap-2";
  const a = "hover:text-white";
  return (
    <footer className="border-t border-line py-14 text-[15px] text-muted">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div><Logo /><p className="mt-3.5 max-w-[30ch]">{site.slogan}</p></div>
          <div><h4 className={h}>Company</h4><ul className={ul}>{company.map(([l, href]) => <li key={l}><Link className={a} href={href}>{l}</Link></li>)}</ul></div>
          <div><h4 className={h}>Services</h4><ul className={ul}>{services.map((s) => <li key={s.title}><Link className={a} href={`/services/${s.id}`}>{s.title}</Link></li>)}</ul></div>
          <div><h4 className={h}>Contact</h4><ul className={ul}>
            <li>{contactEmail ? <a className={a} href={`mailto:${contactEmail}`}>{contactEmail}</a> : `Email: ${site.email}`}</li>
            <li>{hasWhatsApp ? <a className={a} href={waLink("Hi Ultimate Technologies")}>WhatsApp us</a> : `WhatsApp: ${site.whatsapp}`}</li>
            <li>Social: {site.socials}</li></ul></div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[13px]">
          <span>© {new Date().getFullYear()} Ultimate Technologies. All rights reserved.</span>
          <span><Link href="/privacy" className={a}>Privacy Policy</Link> &nbsp;|&nbsp; <Link href="/terms" className={a}>Terms and Conditions</Link></span>
        </div>
      </div>
    </footer>
  );
}
