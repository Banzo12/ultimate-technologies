import PageHeader from "@/components/PageHeader";
import ServicesGrid from "@/components/ServicesGrid";
import CtaBand from "@/components/CtaBand";
export const metadata = { title: "Services | Ultimate Technologies" };
export default function Page() {
  return (<main><PageHeader title="Everything your business needs to grow online." text="From your website and mobile app to AI, automation and social media, all in one place." visual="home" />
    <section className="mx-auto max-w-[1160px] px-6 py-14"><ServicesGrid /></section><CtaBand /></main>);
}
