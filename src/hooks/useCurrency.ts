import { useState, useEffect } from 'react';
import type { Currency, CurrencyInfo } from '../types';

const CURRENCIES: Record<Currency, CurrencyInfo> = {
  // الدولار واليورو والجنيه الإسترليني
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.09 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.86 },
  
  // دول الخليج
  SAR: { code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal', rate: 4.09 },
  AED: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rate: 4.00 },
  QAR: { code: 'QAR', symbol: 'ر.ق', name: 'Qatari Riyal', rate: 3.97 },
  KWD: { code: 'KWD', symbol: 'د.ك', name: 'Kuwaiti Dinar', rate: 0.34 },
  BHD: { code: 'BHD', symbol: 'د.ب', name: 'Bahraini Dinar', rate: 0.41 },
  OMR: { code: 'OMR', symbol: 'ر.ع', name: 'Omani Rial', rate: 0.42 },
  
  // بلاد الشام
  JOD: { code: 'JOD', symbol: 'د.ا', name: 'Jordanian Dinar', rate: 0.77 },
  SYP: { code: 'SYP', symbol: 'ل.س', name: 'Syrian Pound', rate: 13750 },
  LBP: { code: 'LBP', symbol: 'ل.ل', name: 'Lebanese Pound', rate: 50000 },
  IQD: { code: 'IQD', symbol: 'د.ع', name: 'Iraqi Dinar', rate: 1430 },
  
  // شمال أفريقيا
  EGP: { code: 'EGP', symbol: 'ج.م', name: 'Egyptian Pound', rate: 33.60 },
  DZD: { code: 'DZD', symbol: 'د.ج', name: 'Algerian Dinar', rate: 146 },
  TND: { code: 'TND', symbol: 'د.ت', name: 'Tunisian Dinar', rate: 3.37 },
  MAD: { code: 'MAD', symbol: 'د.م', name: 'Moroccan Dirham', rate: 10.90 },
  LYD: { code: 'LYD', symbol: 'د.ل', name: 'Libyan Dinar', rate: 5.22 },
  
  // اليمن وتركيا
  YER: { code: 'YER', symbol: 'ر.ي', name: 'Yemeni Rial', rate: 2750 },
  TRY: { code: 'TRY', symbol: '₺', name: 'Turkish Lira', rate: 33.15 }
};

// تحديد العملة الافتراضية حسب الدولة
const getDefaultCurrency = (): Currency => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const locale = navigator.language || 'en';
  
  // تحديد العملة حسب المنطقة الزمنية أو اللغة
  if (timezone.includes('Riyadh') || locale.includes('sa')) return 'SAR';
  if (timezone.includes('Dubai') || locale.includes('ae')) return 'AED';
  if (timezone.includes('Doha') || locale.includes('qa')) return 'QAR';
  if (timezone.includes('Kuwait') || locale.includes('kw')) return 'KWD';
  if (timezone.includes('Bahrain') || locale.includes('bh')) return 'BHD';
  if (timezone.includes('Muscat') || locale.includes('om')) return 'OMR';
  if (timezone.includes('Amman') || locale.includes('jo')) return 'JOD';
  if (timezone.includes('Damascus') || locale.includes('sy')) return 'SYP';
  if (timezone.includes('Beirut') || locale.includes('lb')) return 'LBP';
  if (timezone.includes('Baghdad') || locale.includes('iq')) return 'IQD';
  if (timezone.includes('Cairo') || locale.includes('eg')) return 'EGP';
  if (timezone.includes('Algiers') || locale.includes('dz')) return 'DZD';
  if (timezone.includes('Tunis') || locale.includes('tn')) return 'TND';
  if (timezone.includes('Casablanca') || locale.includes('ma')) return 'MAD';
  if (timezone.includes('Tripoli') || locale.includes('ly')) return 'LYD';
  if (timezone.includes('Sanaa') || locale.includes('ye')) return 'YER';
  if (timezone.includes('Istanbul') || locale.includes('tr')) return 'TRY';
  
  return 'SYP'; // افتراضي
};

export function useCurrency() {
  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('preferred-currency');
    return (saved as Currency) || getDefaultCurrency();
  });

  useEffect(() => {
    localStorage.setItem('preferred-currency', currency);
  }, [currency]);

  const formatPrice = (priceInEUR: number) => {
    const info = CURRENCIES[currency];
    const converted = priceInEUR * info.rate;
    
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: currency === 'SYP' || currency === 'LBP' || currency === 'IQD' || currency === 'YER' ? 0 : 2
    }).format(converted);
  };

  const convertAmount = (amountInEUR: number) => {
    const info = CURRENCIES[currency];
    return amountInEUR * info.rate;
  };

  const formatAmount = (amount: number) => {
    const info = CURRENCIES[currency];
    return `${amount.toLocaleString()} ${info.symbol}`;
  };

  return {
    currency,
    setCurrency,
    currencies: CURRENCIES,
    formatPrice,
    convertAmount,
    formatAmount,
    currentCurrency: CURRENCIES[currency],
    getDefaultCurrency
  };
}