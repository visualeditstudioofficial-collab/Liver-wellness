import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ");
}

export function formatPrice(amount: number, symbol: string = "₹"): string {
  return `${symbol}${amount.toLocaleString("en-IN")}`;
}

export function buildWhatsAppLink(phone: string, message?: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const encodedMsg = message ? encodeURIComponent(message) : "";
  return `https://wa.me/${cleanPhone}${encodedMsg ? `?text=${encodedMsg}` : ""}`;
}

export function buildCallLink(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function getActionLink(
  action: string,
  contact: { phone: string; website: string },
  productName: string
): string {
  if (action === "whatsapp") {
    return buildWhatsAppLink(
      contact.phone,
      `Hi! I'm interested in ordering ${productName}. Please share details.`
    );
  }
  if (action === "call") {
    return buildCallLink(contact.phone);
  }
  if (action === "buy") {
    return buildWhatsAppLink(
      contact.phone,
      `Hi! I want to order ${productName} — ₹1199. Please confirm.`
    );
  }
  return contact.website;
}
