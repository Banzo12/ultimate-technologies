import PageHeader from "@/components/PageHeader";
import Portfolio from "@/components/Portfolio";
import CtaBand from "@/components/CtaBand";
export const metadata = { title: "Portfolio | Ultimate Technologies" };
export default function Page() {
  return (<main><PageHeader title="Ideas transformed into digital experiences." text="A look at the kinds of projects we build, across websites, apps, AI, software and social media." visual="mobile" /><Portfolio /><CtaBand /></main>);
}
