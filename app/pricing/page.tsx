import PageHeader from "@/components/PageHeader";
import PricingTabs from "@/components/PricingTabs";
import CtaBand from "@/components/CtaBand";
export const metadata = { title: "Pricing | Ultimate Technologies" };
export default function Page() {
  return (<main><PageHeader title="Pricing that is clear from the start." text="All prices are in South African Rand. Choose a category to compare Bronze, Silver and Gold packages." visual="software" /><PricingTabs /><CtaBand /></main>);
}
