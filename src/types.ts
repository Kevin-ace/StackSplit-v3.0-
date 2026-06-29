export interface FixedCost {
  id: string;
  name: string;
  amount: number;
  protected?: boolean;
}

export interface CompetingPriority {
  id: string;
  name: string;
  weight: number;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  locale: string;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling', locale: 'en-KE' },
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira', locale: 'en-NG' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', locale: 'en-ZA' },
  { code: 'UGX', symbol: 'USh', name: 'Ugandan Shilling', locale: 'en-UG' },
  { code: 'TZS', symbol: 'TSh', name: 'Tanzanian Shilling', locale: 'en-TZ' },
  { code: 'GHS', symbol: 'GH₵', name: 'Ghanaian Cedi', locale: 'en-GH' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
];

export interface AllocatorState {
  income: number;
  fixed: FixedCost[];
  priorities: CompetingPriority[];
  streak: number;
  lastCheckin: string | null;
  lastCheckinWeek: string | null;
  currencyCode: string;
}

export const defaultState: AllocatorState = {
  income: 39000,
  fixed: [
    { id: 'f-1', name: 'Savings (protected — pay yourself first)', amount: 3000, protected: true },
    { id: 'f-2', name: 'Rent / mortgage', amount: 9000 },
    { id: 'f-3', name: 'Student loans', amount: 4500 },
    { id: 'f-4', name: 'Black Tax', amount: 4000 },
    { id: 'f-5', name: 'Electricity', amount: 200 },
    { id: 'f-6', name: 'Gas', amount: 1000 },
    { id: 'f-7', name: 'Cell phone', amount: 1500 },
    { id: 'f-8', name: 'Commute / fare', amount: 6500 },
  ],
  priorities: [
    { id: 'p-1', name: 'Groceries', weight: 4000 },
    { id: 'p-2', name: 'Lunch', weight: 3300 },
    { id: 'p-3', name: 'Other home expenses', weight: 500 },
    { id: 'p-4', name: 'Personal care', weight: 500 },
    { id: 'p-5', name: 'Entertainment', weight: 0 },
    { id: 'p-6', name: 'Misc / buffer', weight: 1000 },
  ],
  streak: 0,
  lastCheckin: null,
  lastCheckinWeek: null,
  currencyCode: 'KES',
};
