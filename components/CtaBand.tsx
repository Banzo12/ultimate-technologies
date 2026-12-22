import Button from "./ui/Button";

export default function CtaBand() {
  return (
    <section id="contact" className="mx-auto max-w-[1160px] px-6 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-3xl border border-line bg-gradient-to-br from-navy2 via-navy to-brand/25 p-8 md:p-14">
        <div>
          <h2 className="max-w-[20ch] text-[clamp(26px,3.4vw,38px)] font-bold">Let’s build something extraordinary.</h2>
          <p className="mt-3 max-w-[46ch] text-silver">Have an idea, business challenge or digital project? Tell us what you want to achieve and we’ll help you find the right solution.</p>
        </div>
        <Button href="#contact">Request a Quotation</Button>
      </div>
    </section>
  );
}
