export type Plan = { note?: string; name: string; price: string; tagline: string; ideal: string; includes?: string[]; popular?: boolean; cta: string };

export const websitePlans: Plan[] = [
  { name: "Bronze", price: "R7,000 – R10,000", tagline: "Establish Your Digital Presence.", ideal: "Ideal for startups, entrepreneurs and small businesses.", cta: "Get Started With Bronze",
    includes: ["Professional 1–5 page website", "Modern website design", "Mobile-responsive layout", "Contact form", "Social media integration", "Basic SEO setup", "WhatsApp integration", "Basic security configuration", "Website deployment", "Launch support"] },
  { name: "Silver", price: "R10,000 – R15,000", tagline: "Grow Your Online Presence.", ideal: "Ideal for growing businesses that want to attract more customers and improve their digital presence.", popular: true, cta: "Choose Silver",
    includes: ["Professional 5–10 page website", "Custom UI/UX design", "Advanced responsive design", "Advanced contact forms", "WhatsApp integration", "SEO optimisation", "Google Maps integration", "Analytics integration", "Improved website performance", "Security configuration", "Deployment and launch", "Post-launch support"] },
  { name: "Gold", price: "R20,000 – R25,000", tagline: "Premium Digital Experience.", ideal: "Ideal for established businesses that require advanced functionality and a premium online presence.", cta: "Go Gold",
    includes: ["Premium custom website", "10+ pages depending on project requirements", "Advanced UI/UX design", "Custom functionality", "E-commerce functionality where required", "Payment gateway integration where required", "Advanced SEO setup", "Performance optimisation", "Advanced security configuration", "Analytics integration", "Custom integrations", "Priority post-launch support", "Deployment and launch"] },
];

export const appPlans: Plan[] = [
  { name: "Bronze", price: "R15,000 – R25,000", tagline: "Essential Functionality.", ideal: "For basic mobile applications with essential functionality.", cta: "Request an App Development Quote" },
  { name: "Silver", price: "R30,000 – R50,000", tagline: "Expanded Functionality.", ideal: "For more advanced applications with integrations and expanded functionality.", popular: true, cta: "Request an App Development Quote" },
  { name: "Gold", price: "R60,000+", tagline: "Advanced and Scalable.", ideal: "For sophisticated applications with advanced functionality, custom integrations and scalable architecture.", cta: "Request an App Development Quote" },
];

export const socialPlans: Plan[] = [
  { name: "Bronze", price: "R2,000", note: "per month, paid upfront", tagline: "Get started.", ideal: "", cta: "Get Started With Bronze",
    includes: ["8 designed posts with captions on 2 platforms", "Monthly content calendar", "1 round of changes per post"] },
  { name: "Silver", price: "R3,500", note: "per month, paid upfront", tagline: "Grow your presence.", ideal: "", popular: true, cta: "Choose Silver",
    includes: ["12 posts on 3 platforms", "2 short videos and 1 on-site shoot (up to 2 hours)", "Weekday replies to comments and messages", "Monthly report"] },
  { name: "Gold", price: "R6,000", note: "per month, paid upfront", tagline: "The full experience.", ideal: "", cta: "Go Gold",
    includes: ["20 posts on all platforms", "4 short videos and 2 on-site shoots", "Weekday replies and monthly report", "Monthly strategy meeting", "Basic ad management (ad spend not included)"] },
];
