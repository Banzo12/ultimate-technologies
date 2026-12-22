export type Detail = { id: string; headline: string; description: string; services: string[]; benefits: string[]; cta: string; href: string };

export const serviceDetails: Detail[] = [
  { id: "website", headline: "Your Business Deserves More Than Just a Website.", description: "We create professional, high-performing websites that establish credibility, attract potential customers and turn visitors into business opportunities.",
    services: ["Business websites", "Corporate websites", "E-commerce platforms", "Portfolio websites", "Landing pages", "Custom web applications", "Website redesign", "Website maintenance"],
    benefits: ["Stronger online presence", "Increased customer trust", "Better customer acquisition", "Improved online visibility", "More sales opportunities"], cta: "Explore Website Packages", href: "#pricing" },
  { id: "mobile", headline: "Turn Your Ideas Into Powerful Mobile Experiences.", description: "We develop modern mobile applications that connect businesses with customers, improve accessibility and create new opportunities for growth.",
    services: ["Android applications", "iOS applications", "Business applications", "E-commerce applications", "Customer management applications", "Custom mobile solutions"],
    benefits: ["Better customer engagement", "Improved accessibility", "Business process efficiency", "New revenue opportunities"], cta: "Discuss Your App Idea", href: "#app-pricing" },
  { id: "ai", headline: "Make Your Business Smarter With AI.", description: "We help businesses embrace artificial intelligence to automate operations, improve productivity and deliver smarter customer experiences.",
    services: ["AI chatbots", "AI customer support", "Business process automation", "AI-powered assistants", "AI integrations", "Intelligent business workflows"],
    benefits: ["Reduce repetitive work", "Improve response times", "Save operational time", "Improve customer experiences"], cta: "Discover AI Solutions", href: "#contact" },
  { id: "software", headline: "Software Designed Around Your Business.", description: "We develop tailored software solutions that solve specific business challenges and help organisations operate more efficiently.",
    services: ["Business management systems", "Inventory management systems", "Customer management systems", "Booking systems", "Custom dashboards", "Database solutions", "Internal business applications"],
    benefits: ["Tools that fit how you work", "Fewer manual processes", "Clearer view of your data"], cta: "Build Your Solution", href: "#contact" },
  { id: "automation", headline: "Less Manual Work. More Business Growth.", description: "We connect your business processes using intelligent automation solutions that save time, reduce repetitive tasks and improve productivity.",
    services: ["Workflow automation", "Automated customer communication", "Lead management", "Business process integration", "Automated reporting", "CRM integrations"],
    benefits: ["Save time on repetitive tasks", "Faster follow-up with leads", "Higher productivity"], cta: "Automate Your Business", href: "#contact" },
];
