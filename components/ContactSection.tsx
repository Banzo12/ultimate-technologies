import EnquiryForm from "./EnquiryForm";
import Button from "./ui/Button";
import { contactEmail, hasWhatsApp, waLink } from "@/lib/contact";

export default function ContactSection() {
  const consult = waLink("Hi Ultimate Technologies, I would like to request a consultation.") || (contactEmail ? `mailto:${contactEmail}?subject=Consultation%20request` : "#enquiry-form");
  return (
    <section id="contact" className="mx-auto max-w-[1160px] scroll-mt-20 px-6 py-20">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="max-w-[16ch] text-[clamp(30px,4.4vw,48px)] font-bold">Let’s build something extraordinary.</h2>
          <p className="mt-5 max-w-[44ch] text-silver">Have an idea, business challenge or digital project? Tell us what you’re looking to achieve. Our team will help you identify the right solution.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {hasWhatsApp && <Button href={waLink("Hi Ultimate Technologies, I have a project enquiry.")}>Chat on WhatsApp</Button>}
            {contactEmail && <Button href={`mailto:${contactEmail}`} variant="ghost">Email Us</Button>}
            <Button href={consult} variant="ghost">Request a Consultation</Button>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
