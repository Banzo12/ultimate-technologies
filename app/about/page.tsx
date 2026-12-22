import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
export const metadata = { title: "About | Ultimate Technologies" };
export default function Page() {
  return (<main><PageHeader title="Innovation with purpose. Technology with impact." text="An independent digital technology and marketing company helping businesses unlock their potential." visual="ai" /><About /><WhyChoose /><Process /><CtaBand /></main>);
}
