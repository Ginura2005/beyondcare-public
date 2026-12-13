import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'LKR') {
  return `${currency} ${amount.toLocaleString('en-LK')}`;
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-LK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getAvatarColors(seed: number): { bg: string; body: string; head: string } {
  const palettes = [
    { bg: '#EBF8FF', body: '#63B3ED', head: '#90CDF4' },
    { bg: '#E9E7FF', body: '#A5B4FC', head: '#C4B5FD' },
    { bg: '#D1FAE5', body: '#6EE7B7', head: '#A7F3D0' },
    { bg: '#FFF0E8', body: '#FDBA74', head: '#FED7AA' },
    { bg: '#FEF3C7', body: '#FCD34D', head: '#FDE68A' },
    { bg: '#FCE7F3', body: '#F9A8D4', head: '#FBCFE8' },
  ];
  return palettes[seed % palettes.length];
}
