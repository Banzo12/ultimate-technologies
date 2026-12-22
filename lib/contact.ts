// Set these in .env.local (and in Vercel). Buttons for unset values are hidden or shown as placeholders.
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""); // e.g. 27821234567
export const hasWhatsApp = wa.length > 0;
export const waLink = (text: string) => (hasWhatsApp ? `https://wa.me/${wa}?text=${encodeURIComponent(text)}` : "");
