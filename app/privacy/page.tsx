import LegalPage from "@/components/LegalPage";
export const metadata = { title: "Privacy Policy | Ultimate Technologies" };
export default function Page() {
  return <LegalPage title="Privacy Policy" sections={[
    ["What we collect", "When you submit an enquiry we collect the details you provide: your name, business name, email address, phone number, service interest, budget and project description."],
    ["How we use it", "We use this information only to respond to your enquiry, prepare quotations and deliver agreed services. We do not sell your personal information."],
    ["Sharing and storage", "Enquiries are delivered to us by an email service provider. We keep your information only as long as needed for these purposes or as required by law."],
    ["Your rights", "In line with the Protection of Personal Information Act (POPIA), you may ask to access, correct or delete your personal information by contacting us."],
    ["Contact", "Questions about this policy can be sent to the business email shown on this website."],
  ]} />;
}
