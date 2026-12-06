import React, { useState } from 'react';
import { Globe, DollarSign, X, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion, AnimatePresence } from 'framer-motion';
import type { Currency } from '../types';

interface LanguageCurrencySelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const LanguageCurrencySelector: React.FC<LanguageCurrencySelectorProps> = ({ isOpen, onClose }) => {
  const { language, toggleLanguage } = useLanguage();
  const { currency, setCurrency, currencies } = useCurrency();
  const [activeTab, setActiveTab] = useState<'language' | 'currency'>('language');

  const currencyGroups = {
    major: ['EUR', 'USD', 'GBP'] as Currency[],
    gulf: ['SAR', 'AED', 'QAR', 'KWD', 'BHD', 'OMR'] as Currency[],
    levant: ['JOD', 'SYP', 'LBP', 'IQD'] as Currency[],
    africa: ['EGP', 'DZD', 'TND', 'MAD', 'LYD'] as Currency[],
    other: ['YER', 'TRY'] as Currency[]
  };

  const groupNames = {
    major: language === 'ar' ? 'العملات الرئيسية' : 'Major Currencies',
    gulf: language === 'ar' ? 'دول الخليج' : 'Gulf Countries',
    levant: language === 'ar' ? 'بلاد الشام' : 'Levant',
    africa: language === 'ar' ? 'شمال أفريقيا' : 'North Africa',
    other: language === 'ar' ? 'أخرى' : 'Other'
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 500 }}
          className="w-full bg-white rounded-t-3xl max-h-[85vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
            <h2 className="text-xl font-bold text-gray-900">
              {language === 'ar' ? 'اللغة والعملة' : 'Language & Currency'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 flex-shrink-0">
            <button
              onClick={() => setActiveTab('language')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                activeTab === 'language'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              <Globe className="w-5 h-5 mx-auto mb-1" />
              {language === 'ar' ? 'اللغة' : 'Language'}
            </button>
            <button
              onClick={() => setActiveTab('currency')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                activeTab === 'currency'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              <DollarSign className="w-5 h-5 mx-auto mb-1" />
              {language === 'ar' ? 'العملة' : 'Currency'}
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
            {activeTab === 'language' && (
              <div className="space-y-3 min-h-0">
                <button
                  onClick={() => {
                    if (language !== 'ar') toggleLanguage();
                  }}
                  className={`w-full p-4 rounded-xl border-2 transition-all touch-manipulation ${
                    language === 'ar'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-sm">ع</span>
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-gray-900">العربية</p>
                        <p className="text-sm text-gray-600">Arabic</p>
                      </div>
                    </div>
                    {language === 'ar' && <Check className="w-5 h-5 text-blue-600" />}
                  </div>
                </button>

                <button
                  onClick={() => {
                    if (language !== 'en') toggleLanguage();
                  }}
                  className={`w-full p-4 rounded-xl border-2 transition-all touch-manipulation ${
                    language === 'en'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-sm">EN</span>
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-gray-900">English</p>
                        <p className="text-sm text-gray-600">الإنجليزية</p>
                      </div>
                    </div>
                    {language === 'en' && <Check className="w-5 h-5 text-blue-600" />}
                  </div>
                </button>
                
                {/* Add more language options for testing scroll */}
                <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-medium text-gray-700 mb-2">
                    {language === 'ar' ? 'لغات إضافية قريباً' : 'More Languages Coming Soon'}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {language === 'ar' 
                      ? 'سنضيف المزيد من اللغات في التحديثات القادمة'
                      : 'We will add more languages in future updates'
                    }
                  </p>
                </div>
                
                <div className="space-y-2">
                  {['Français', 'Deutsch', 'Español', 'Italiano', 'Русский'].map((lang, index) => (
                    <div key={index} className="p-3 bg-gray-100 rounded-lg opacity-50">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">{lang}</span>
                        <span className="text-xs text-gray-400">
                          {language === 'ar' ? 'قريباً' : 'Coming Soon'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'currency' && (
              <div className="space-y-6">
                {Object.entries(currencyGroups).map(([groupKey, currencyCodes]) => (
                  <div key={groupKey}>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                      {groupNames[groupKey as keyof typeof groupNames]}
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {currencyCodes.map((currencyCode) => {
                        const currencyInfo = currencies[currencyCode];
                        return (
                          <button
                            key={currencyCode}
                            onClick={() => setCurrency(currencyCode)}
                            className={`p-3 rounded-lg border-2 transition-all touch-manipulation ${
                              currency === currencyCode
                                ? 'border-blue-600 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                                  <span className="font-bold text-sm">{currencyInfo.symbol}</span>
                                </div>
                                <div className="text-left">
                                  <p className="font-medium text-gray-900">{currencyInfo.code}</p>
                                  <p className="text-sm text-gray-600">{currencyInfo.name}</p>
                                </div>
                              </div>
                              {currency === currencyCode && (
                                <Check className="w-5 h-5 text-blue-600" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default LanguageCurrencySelector;