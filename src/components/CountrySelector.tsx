import React, { useState } from 'react';
import { Globe, X, Check } from 'lucide-react';
import { useCountry, type Country } from '../hooks/useCountry';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion, AnimatePresence } from 'framer-motion';

interface CountrySelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const CountrySelector: React.FC<CountrySelectorProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const { country, setCountry, countries, getCountriesByRegion } = useCountry();
  const { setCurrency } = useCurrency();

  const regionNames = {
    gulf: language === 'ar' ? 'دول الخليج العربي' : 'Gulf Countries',
    levant: language === 'ar' ? 'بلاد الشام' : 'Levant',
    africa: language === 'ar' ? 'شمال أفريقيا والسودان' : 'North Africa & Sudan',
    other: language === 'ar' ? 'دول أخرى' : 'Other Countries'
  };

  const handleCountrySelect = (countryCode: Country) => {
    setCountry(countryCode);
    // تغيير العملة تلقائياً حسب الدولة
    const countryInfo = countries[countryCode];
    setCurrency(countryInfo.currency as any);
    onClose();
  };

  if (!isOpen) return null;

  const regions = getCountriesByRegion();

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
              {language === 'ar' ? 'اختر دولتك' : 'Select Your Country'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              {Object.entries(regions).map(([regionKey, countryCodes]) => (
                <div key={regionKey} className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {regionNames[regionKey as keyof typeof regionNames]}
                  </h3>
                  <div className="space-y-3">
                    {countryCodes.map((countryCode) => {
                      const countryInfo = countries[countryCode];
                      return (
                        <button
                          key={countryCode}
                          onClick={() => handleCountrySelect(countryCode)}
                          className={`w-full p-4 rounded-xl border-2 transition-all touch-manipulation ${
                            country === countryCode
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <span className="text-2xl mr-3">{countryInfo.flag}</span>
                              <div className="text-left">
                                <p className="font-medium text-gray-900">
                                  {language === 'ar' ? countryInfo.nameAr : countryInfo.name}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {countryInfo.phoneCode} • {countryInfo.currency}
                                </p>
                              </div>
                            </div>
                            {country === countryCode && (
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
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CountrySelector;