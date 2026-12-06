export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  avatar?: string;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'bill' | 'withdraw';
  amount: number;
  currency: string;
  recipient?: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface Bill {
  id: string;
  type: string;
  name: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export type Currency = 
  | 'EUR' | 'USD' | 'GBP'
  | 'SAR' | 'AED' | 'QAR' | 'KWD' | 'BHD' | 'OMR'
  | 'JOD' | 'SYP' | 'LBP' | 'IQD'
  | 'EGP' | 'DZD' | 'TND' | 'MAD' | 'LYD' | 'SDG'
  | 'YER' | 'TRY';

export interface CurrencyInfo {
  code: Currency;
  symbol: string;
  name: string;
  rate: number;
}