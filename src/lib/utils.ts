import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CONFIG, getWhatsAppUrl } from './config';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = CONFIG.contact.whatsapp;
export const EMAIL = CONFIG.contact.email;
export const SOCIAL_LINKS = CONFIG.social;

export function formatWhatsAppUrl(message: string): string {
  return getWhatsAppUrl(message);
}

export function formatPhone(phone: string): string {
  return phone.replace(/\D/g, '').replace(/(\d{2})(\d{3})(\d{4})/, '$1 $2 $3');
}