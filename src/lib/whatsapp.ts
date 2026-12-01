import { BRAND } from '../content/catalog';

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BRAND.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function generalEnquiryMessage(): string {
  return `Hello ${BRAND.name}, I would like to enquire about your chocolates.`;
}
