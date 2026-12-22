import LegalPage from "@/components/LegalPage";
export const metadata = { title: "Terms and Conditions | Ultimate Technologies" };
export default function Page() {
  return <LegalPage title="Terms and Conditions" sections={[
    ["Quotations and pricing", "Prices shown on this website are starting estimates in South African Rand. Final pricing is confirmed in a written quotation after we understand your requirements and scope."],
    ["Projects", "Project scope, timelines, deliverables and payment terms are agreed in writing before work begins. Changes to scope may affect pricing and timelines."],
    ["Content and ownership", "Clients are responsible for the accuracy and legality of content they supply. Ownership of final deliverables is transferred as set out in the project agreement."],
    ["Support and maintenance", "Post-launch support is provided as agreed per project. Ongoing maintenance and hosting services are optional and quoted separately."],
    ["Liability", "We take reasonable care in delivering our services but are not liable for indirect or consequential losses, to the extent permitted by law."],
  ]} />;
}
