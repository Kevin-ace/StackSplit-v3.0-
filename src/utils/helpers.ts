import { CURRENCIES, CurrencyConfig } from '../types';

export function getWeekKey(d: Date): string {
  const date = new Date(d);
  const onejan = new Date(date.getFullYear(), 0, 1);
  const week = Math.ceil((((date.getTime() - onejan.getTime()) / 86400000) + onejan.getDay() + 1) / 7);
  return `${date.getFullYear()}-W${week}`;
}

export function getCurrency(code: string): CurrencyConfig {
  return CURRENCIES.find(c => c.code === code) || CURRENCIES[0];
}

export function formatCurrency(n: number, currencyCode: string = 'KES'): string {
  const currency = getCurrency(currencyCode);
  const sign = n < 0 ? '-' : '';
  const absVal = Math.round(Math.abs(n)).toLocaleString(currency.locale);
  return `${sign}${currency.symbol}${absVal}`;
}

export function formatDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export const appStorage = {
  get: async (key: string): Promise<string | null> => {
    try {
      if (typeof window !== 'undefined') {
        return localStorage.getItem(key);
      }
    } catch (e) {
      console.warn('localStorage.getItem failed:', e);
    }
    return null;
  },
  set: async (key: string, value: string): Promise<void> => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch (e) {
      console.warn('localStorage.setItem failed:', e);
    }
  }
};
