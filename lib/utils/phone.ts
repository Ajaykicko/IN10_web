export function toWhatsAppDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function whatsAppUrl(phone: string, text?: string): string {
  const digits = toWhatsAppDigits(phone);
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
