import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import ServicesOverview from "@/components/ServicesOverview";
import ServiceDetails from "@/components/ServiceDetails";
import Pricing from "@/components/Pricing";
import WhyChoose from "@/components/WhyChoose";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Recurring from "@/components/Recurring";
import About from "@/components/About";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { websitePlans, appPlans } from "@/data/pricing";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <ValueProps />
        <ServicesOverview />
        <ServiceDetails />
        <Pricing
          id="pricing"
          title="Website packages for every stage of growth."
          intro="Clear starting prices in South African Rand so you know where you stand before we talk."
          plans={websitePlans}
          disclaimer="All packages are starting estimates. Final project pricing will be determined after understanding your business requirements, desired functionality and project scope."
          extra={<p className="mt-4"><a href="#contact" className="font-medium text-brand2 hover:text-white">Need something different? Request a custom quotation.</a></p>}
        />
        <Pricing
          id="app-pricing"
          title="Mobile app development pricing."
          intro="From essential apps to scalable, fully integrated platforms."
          plans={appPlans}
          disclaimer="Pricing depends on application complexity, operating systems, integrations and functionality. Final quotations are confirmed after a requirements discussion."
        />
        <WhyChoose />
        <Process />
        <Portfolio />
        <Recurring />
        <About />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
