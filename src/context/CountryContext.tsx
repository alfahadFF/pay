import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Country = 
  | 'SA' | 'AE' | 'QA' | 'KW' | 'BH' | 'OM'
  | 'JO' | 'SY' | 'LB' | 'IQ' | 'PS'
  | 'EG' | 'DZ' | 'TN' | 'MA' | 'LY'
  | 'YE' | 'TR';

export interface CountryInfo {
  code: Country;
  name: string;
  nameAr: string;
  currency: string;
  flag: string;
  phoneCode: string;
  appName: string;
  appNameAr: string;
}

const COUNTRIES: Record<Country, CountryInfo> = {
  SA: {
    code: 'SA',
    name: 'Saudi Arabia',
    nameAr: 'المملكة العربية السعودية',
    currency: 'SAR',
    flag: '🇸🇦',
    phoneCode: '+966',
    appName: 'Arabia Pay',
    appNameAr: 'العربية باي'
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    nameAr: 'دولة الإمارات العربية المتحدة',
    currency: 'AED',
    flag: '🇦🇪',
    phoneCode: '+971',
    appName: 'Emirates Pay',
    appNameAr: 'الإمارات باي'
  },
  SY: {
    code: 'SY',
    name: 'Syria',
    nameAr: 'الجمهورية العربية السورية',
    currency: 'SYP',
    flag: '🇸🇾',
    phoneCode: '+963',
    appName: 'Syria Pay',
    appNameAr: 'سوريا باي'
  },
  JO: {
    code: 'JO',
    name: 'Jordan',
    nameAr: 'المملكة الأردنية الهاشمية',
    currency: 'JOD',
    flag: '🇯🇴',
    phoneCode: '+962',
    appName: 'Jordan Pay',
    appNameAr: 'الأردن باي'
  },
  EG: {
    code: 'EG',
    name: 'Egypt',
    nameAr: 'جمهورية مصر العربية',
    currency: 'EGP',
    flag: '🇪🇬',
    phoneCode: '+20',
    appName: 'Egypt Pay',
    appNameAr: 'مصر باي'
  },
  QA: {
    code: 'QA',
    name: 'Qatar',
    nameAr: 'دولة قطر',
    currency: 'QAR',
    flag: '🇶🇦',
    phoneCode: '+974',
    appName: 'Qatar Pay',
    appNameAr: 'قطر باي'
  },
  KW: {
    code: 'KW',
    name: 'Kuwait',
    nameAr: 'دولة الكويت',
    currency: 'KWD',
    flag: '🇰🇼',
    phoneCode: '+965',
    appName: 'Kuwait Pay',
    appNameAr: 'الكويت باي'
  },
  BH: {
    code: 'BH',
    name: 'Bahrain',
    nameAr: 'مملكة البحرين',
    currency: 'BHD',
    flag: '🇧🇭',
    phoneCode: '+973',
    appName: 'Bahrain Pay',
    appNameAr: 'البحرين باي'
  },
  OM: {
    code: 'OM',
    name: 'Oman',
    nameAr: 'سلطنة عُمان',
    currency: 'OMR',
    flag: '🇴🇲',
    phoneCode: '+968',
    appName: 'Oman Pay',
    appNameAr: 'عُمان باي'
  },
  LB: {
    code: 'LB',
    name: 'Lebanon',
    nameAr: 'الجمهورية اللبنانية',
    currency: 'LBP',
    flag: '🇱🇧',
    phoneCode: '+961',
    appName: 'Lebanon Pay',
    appNameAr: 'لبنان باي'
  },
  IQ: {
    code: 'IQ',
    name: 'Iraq',
    nameAr: 'جمهورية العراق',
    currency: 'IQD',
    flag: '🇮🇶',
    phoneCode: '+964',
    appName: 'Iraq Pay',
    appNameAr: 'العراق باي'
  },
  PS: {
    code: 'PS',
    name: 'Palestine',
    nameAr: 'دولة فلسطين',
    currency: 'JOD',
    flag: '🇵🇸',
    phoneCode: '+970',
    appName: 'Palestine Pay',
    appNameAr: 'فلسطين باي'
  },
  DZ: {
    code: 'DZ',
    name: 'Algeria',
    nameAr: 'الجمهورية الجزائرية الديمقراطية الشعبية',
    currency: 'DZD',
    flag: '🇩🇿',
    phoneCode: '+213',
    appName: 'Algeria Pay',
    appNameAr: 'الجزائر باي'
  },
  TN: {
    code: 'TN',
    name: 'Tunisia',
    nameAr: 'الجمهورية التونسية',
    currency: 'TND',
    flag: '🇹🇳',
    phoneCode: '+216',
    appName: 'Tunisia Pay',
    appNameAr: 'تونس باي'
  },
  MA: {
    code: 'MA',
    name: 'Morocco',
    nameAr: 'المملكة المغربية',
    currency: 'MAD',
    flag: '🇲🇦',
    phoneCode: '+212',
    appName: 'Morocco Pay',
    appNameAr: 'المغرب باي'
  },
  LY: {
    code: 'LY',
    name: 'Libya',
    nameAr: 'دولة ليبيا',
    currency: 'LYD',
    flag: '🇱🇾',
    phoneCode: '+218',
    appName: 'Libya Pay',
    appNameAr: 'ليبيا باي'
  },
  YE: {
    code: 'YE',
    name: 'Yemen',
    nameAr: 'الجمهورية اليمنية',
    currency: 'YER',
    flag: '🇾🇪',
    phoneCode: '+967',
    appName: 'Yemen Pay',
    appNameAr: 'اليمن باي'
  },
  TR: {
    code: 'TR',
    name: 'Turkey',
    nameAr: 'جمهورية تركيا',
    currency: 'TRY',
    flag: '🇹🇷',
    phoneCode: '+90',
    appName: 'Turkey Pay',
    appNameAr: 'تركيا باي'
  }
};

interface CountryContextType {
  country: Country;
  setCountry: (country: Country) => void;
  countries: Record<Country, CountryInfo>;
  getCurrentCountryInfo: () => CountryInfo;
}

const CountryContext = createContext<CountryContextType | undefined>(undefined);

export const CountryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [country, setCountryState] = useState<Country>('SY');

  useEffect(() => {
    loadCountry();
  }, []);

  const loadCountry = async () => {
    try {
      const savedCountry = await AsyncStorage.getItem('country');
      if (savedCountry) {
        setCountryState(savedCountry as Country);
      }
    } catch (error) {
      console.log('Error loading country:', error);
    }
  };

  const setCountry = async (newCountry: Country) => {
    setCountryState(newCountry);
    try {
      await AsyncStorage.setItem('country', newCountry);
    } catch (error) {
      console.log('Error saving country:', error);
    }
  };

  const getCurrentCountryInfo = () => COUNTRIES[country];

  return (
    <CountryContext.Provider value={{
      country,
      setCountry,
      countries: COUNTRIES,
      getCurrentCountryInfo
    }}>
      {children}
    </CountryContext.Provider>
  );
};

export const useCountry = (): CountryContextType => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
};