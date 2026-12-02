export const DEFAULT_WA_MESSAGE = "שלום, אשמח לקבל מידע על שירותי המחשוב של אופיר פתרונות מחשוב";

export function whatsappUrl(phone: string, message: string = DEFAULT_WA_MESSAGE): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function telUrl(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}
