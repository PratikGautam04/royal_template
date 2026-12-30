import { ROYALE_COMPANY_INFO } from '../data/royaleData';

export function whatsappUrl(message: string): string {
  return `https://wa.me/91${ROYALE_COMPANY_INFO.primaryPhone}?text=${encodeURIComponent(message)}`;
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^0-9]/g, '');
  return (
    /^\+?[0-9\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
  );
}

export function isValidContact(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || isValidPhone(value);
}
