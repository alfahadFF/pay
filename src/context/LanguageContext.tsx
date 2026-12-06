import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface LanguageContextType {
  language: 'ar' | 'en';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    transfer: 'Transfer',
    bills: 'Bills',
    history: 'History',
    profile: 'Profile',
    
    // Common
    amount: 'Amount',
    send: 'Send',
    receive: 'Receive',
    balance: 'Balance',
    cancel: 'Cancel',
    confirm: 'Confirm',
    loading: 'Loading...',
    
    // Dashboard
    welcomeBack: 'Welcome Back',
    totalBalance: 'Total Balance',
    quickActions: 'Quick Actions',
    recentTransactions: 'Recent Transactions',
    sendMoney: 'Send Money',
    payBills: 'Pay Bills',
    buyLoad: 'Quick Recharge',
    
    // Transfer
    moneyTransfer: 'Money Transfer',
    recipientPhone: 'Recipient Phone',
    transferAmount: 'Transfer Amount',
    transferNote: 'Transfer Note',
    
    // Bills
    billPayments: 'Bill Payments',
    electricity: 'Electricity',
    water: 'Water',
    internet: 'Internet',
    mobile: 'Mobile',
    
    // Footer
    securePayments: 'Secure Payments',
    support247: '24/7 Support',
    fastTransfers: 'Fast Transfers',
    
    // Payment Methods
    paymentMethods: 'Payment Methods',
    addPaymentMethod: 'Add Payment Method',
    creditCard: 'Credit Card',
    bankAccount: 'Bank Account',
    digitalWallet: 'Digital Wallet'
  },
  ar: {
    // Navigation
    dashboard: 'الرئيسية',
    transfer: 'التحويل',
    bills: 'الفواتير',
    history: 'السجل',
    profile: 'الملف الشخصي',
    
    // Common
    amount: 'المبلغ',
    send: 'إرسال',
    receive: 'استقبال',
    balance: 'الرصيد',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    loading: 'جاري التحميل...',
    
    // Dashboard
    welcomeBack: 'مرحباً بعودتك',
    totalBalance: 'الرصيد الإجمالي',
    quickActions: 'العمليات السريعة',
    recentTransactions: 'المعاملات الحديثة',
    sendMoney: 'إرسال أموال',
    payBills: 'دفع الفواتير',
    buyLoad: 'الشحن السريع',
    
    // Transfer
    moneyTransfer: 'تحويل الأموال',
    recipientPhone: 'هاتف المستلم',
    transferAmount: 'مبلغ التحويل',
    transferNote: 'ملاحظة التحويل',
    
    // Bills
    billPayments: 'دفع الفواتير',
    electricity: 'الكهرباء',
    water: 'المياه',
    internet: 'الإنترنت',
    mobile: 'الجوال',
    
    // Footer
    securePayments: 'مدفوعات آمنة',
    support247: 'دعم على مدار الساعة',
    fastTransfers: 'تحويلات سريعة',
    
    // Payment Methods
    paymentMethods: 'طرق الدفع',
    addPaymentMethod: 'إضافة طريقة دفع',
    creditCard: 'بطاقة ائتمان',
    bankAccount: 'حساب بنكي',
    digitalWallet: 'محفظة رقمية'
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'ar' | 'en'>(() => {
    const saved = localStorage.getItem('language');
    return (saved as 'ar' | 'en') || 'ar';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const newLanguage = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLanguage);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};