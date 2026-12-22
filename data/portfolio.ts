// Add real client projects here. Set concept: false (and add a link) when a project is genuine client work.
export type Project = { title: string; category: string; description: string; concept: boolean; hue: number; href?: string };
export const projects: Project[] = [
  { title: "Harbour Café", category: "Business website", description: "A clean five-page site with menu, bookings and WhatsApp ordering.", concept: true, hue: 215 },
  { title: "Threadline Store", category: "E-commerce platform", description: "An online shop with product catalogue, cart and secure checkout.", concept: true, hue: 250 },
  { title: "FleetTrack", category: "Mobile application", description: "A driver and job tracking app for small logistics teams.", concept: true, hue: 195 },
  { title: "SupportPilot", category: "AI solution", description: "An AI chatbot that answers common customer questions around the clock.", concept: true, hue: 270 },
  { title: "StockWise", category: "Custom software", description: "An inventory and reporting dashboard for retail businesses.", concept: true, hue: 225 },
  { title: "Bloom Studio", category: "Social media management", description: "A monthly content package with designed posts, short videos and reporting.", concept: true, hue: 320 },
];
