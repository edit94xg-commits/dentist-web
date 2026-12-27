const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE?.replace(/[^\d+]/g, "") ?? "";
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
const address = process.env.NEXT_PUBLIC_CLINIC_ADDRESS?.trim() ?? "";

export const config = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: phone || "+91XXXXXXXXXX",
  phoneIsDemo: !phone,
  whatsapp,
  address: address || "Demo address: add your clinic address in the settings",
  mapQuery: process.env.NEXT_PUBLIC_CLINIC_MAP_QUERY?.trim() || address || "India",
};

export const WHATSAPP_MESSAGE = "Hello, I would like to enquire about a dental appointment.";

export function whatsappUrl(message = WHATSAPP_MESSAGE) {
  // Without a configured number WhatsApp opens its contact picker, so no stranger is messaged.
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
}
