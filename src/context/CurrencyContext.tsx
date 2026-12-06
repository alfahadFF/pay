import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Currency = 
  | 'EUR' | 'USD' | 'GBP'
  | 'SAR' | 'AED' | 'QAR' | 'KWD' | 'BHD' | 'OMR'
  | 'JOD' | 'SYP' | 'LBP' | 'IQD'
  | 'EGP' | 'DZD' | 'TND' | 'MAD' | 'LYD'
  | 'YER' | 'TRY';

export interface CurrencyInfo {
  code: Currency;
  symbol: string;
  name: string;
  rate: number;
}

const CURRENCIES: Record<Currency, CurrencyInfo> = {
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.09 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.86 },
  SAR: { code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal', rate: 4.09 },
  AED: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rate: 4.00 },
  QAR: { code: 'QAR', symbol: 'ر.ق', name: 'Qatari Riyal', rate: 3.97 },
  KWD: { code: 'KWD', symbol: 'د.ك', name: 'Kuwaiti Dinar', rate: 0.34 },
  BHD: { code: 'BHD', symbol: 'د.ب', name: 'Bahraini Dinar', rate: 0.41 },
  OMR: { code: 'OMR', symbol: 'ر.ع', name: 'Omani Rial', rate: 0.42 },
  JOD: { code: 'JOD', symbol: 'د.ا', name: 'Jordanian Dinar', rate: 0.77 },
  SYP: { code: 'SYP', symbol: 'ل.س', name: 'Syrian Pound', rate: 13750 },
  LBP: { code: 'LBP', symbol: 'ل.ل', name: 'Lebanese Pound', rate: 50000 },
  IQD: { code: 'IQD', symbol: 'د.ع', name: 'Iraqi Dinar', rate: 1430 },
  EGP: { code: 'EGP', symbol: 'ج.م', name: 'Egyptian Pound', rate: 33.60 },
  DZD: { code: 'DZD', symbol: 'د.ج', name: 'Algerian Dinar', rate: 146 },
  TND: { code: 'TND', symbol: 'د.ت', name: 'Tunisian Dinar', rate: 3.37 },
  MAD: { code: 'MAD', symbol: 'د.م', name: 'Moroccan Dirham', rate: 10.90 },
  LYD: { code: 'LYD', symbol: 'د.ل', name: 'Libyan Dinar', rate: 5.22 },
  YER: { code: 'YER', symbol: 'ر.ي', name: 'Yemeni Rial', rate: 2750 },
  TRY: { code: 'TRY', symbol: '₺', name: 'Turkish Lira', rate: 33.15 }
};

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  currencies: Record<Currency, CurrencyInfo>;
  formatAmount: (amount: number) => string;
  currentCurrency: CurrencyInfo;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<Currency>('SYP');

  useEffect(() => {
    loadCurrency();
  }, []);

  const loadCurrency = async () => {
    try {
      const savedCurrency = await AsyncStorage.getItem('currency');
      if (savedCurrency) {
        setCurrencyState(savedCurrency as Currency);
      }
    } catch (error) {
      console.log('Error loading currency:', error);
    }
  };

  const setCurrency = async (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    try {
      await AsyncStorage.setItem('currency', newCurrency);
    } catch (error) {
      console.log('Error saving currency:', error);
    }
  };

  const formatAmount = (amount: number) => {
    const info = CURRENCIES[currency];
    return `${amount.toLocaleString()} ${info.symbol}`;
  };

  return (
    <CurrencyContext.Provider value={{
      currency,
      setCurrency,
      currencies: CURRENCIES,
      formatAmount,
      currentCurrency: CURRENCIES[currency]
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};