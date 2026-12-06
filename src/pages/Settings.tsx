import React, { useState } from 'react';
import { ArrowLeft, Globe, DollarSign, Bell, Shield, Moon, Sun, Smartphone, Lock, Eye, EyeOff, HelpCircle, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { useCountry } from '../hooks/useCountry';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CountrySelector from '../components/CountrySelector';
import LanguageCurrencySelector from '../components/LanguageCurrencySelector';

const Settings: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const { currentCurrency } = useCurrency();
  const { getCurrentCountryInfo } = useCountry();
  const [showCountrySelector, setShowCountrySelector] = useState(false);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('dark-mode');
    return saved ? JSON.parse(saved) : false;
  });
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sms: true,
    marketing: false
  });
  const [security, setSecurity] = useState({
    biometric: false,
    autoLock: true,
    transactionAlerts: true
  });

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem('dark-mode', JSON.stringify(newDarkMode));
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const countryInfo = getCurrentCountryInfo();

  const settingsGroups = [
    {
      title: language === 'ar' ? 'التفضيلات العامة' : 'General Preferences',
      items: [
        {
          id: 'language',
          icon: Globe,
          title: language === 'ar' ? 'اللغة' : 'Language',
          subtitle: language === 'ar' ? 'العربية' : 'English',
          action: () => setShowLanguageSelector(true)
        },
        {
          id: 'country',
          icon: Globe,
          title: language === 'ar' ? 'الدولة' : 'Country',
          subtitle: language === 'ar' ? countryInfo.nameAr : countryInfo.name,
          action: () => setShowCountrySelector(true)
        },
        {
          id: 'currency',
          icon: DollarSign,
          title: language === 'ar' ? 'العملة' : 'Currency',
          subtitle: `${currentCurrency.code} - ${currentCurrency.name}`,
          action: () => setShowLanguageSelector(true)
        },
        {
          id: 'theme',
          icon: isDark ? Moon : Sun,
          title: language === 'ar' ? 'المظهر' : 'Theme',
          subtitle: isDark ? (language === 'ar' ? 'داكن' : 'Dark') : (language === 'ar' ? 'فاتح' : 'Light'),
          toggle: true,
          value: isDark,
          onChange: toggleDarkMode
        }
      ]
    },
    {
      title: language === 'ar' ? 'الإشعارات' : 'Notifications',
      items: [
        {
          id: 'push_notifications',
          icon: Bell,
          title: language === 'ar' ? 'الإشعارات الفورية' : 'Push Notifications',
          subtitle: language === 'ar' ? 'تلقي تنبيهات فورية' : 'Receive instant alerts',
          toggle: true,
          value: notifications.push,
          onChange: (value: boolean) => setNotifications({ ...notifications, push: value })
        },
        {
          id: 'email_notifications',
          icon: Bell,
          title: language === 'ar' ? 'إشعارات البريد الإلكتروني' : 'Email Notifications',
          subtitle: language === 'ar' ? 'تلقي إشعارات عبر البريد' : 'Receive email alerts',
          toggle: true,
          value: notifications.email,
          onChange: (value: boolean) => setNotifications({ ...notifications, email: value })
        },
        {
          id: 'sms_notifications',
          icon: Smartphone,
          title: language === 'ar' ? 'رسائل SMS' : 'SMS Notifications',
          subtitle: language === 'ar' ? 'تلقي رسائل نصية' : 'Receive text messages',
          toggle: true,
          value: notifications.sms,
          onChange: (value: boolean) => setNotifications({ ...notifications, sms: value })
        }
      ]
    },
    {
      title: language === 'ar' ? 'الأمان والخصوصية' : 'Security & Privacy',
      items: [
        {
          id: 'biometric_auth',
          icon: Shield,
          title: language === 'ar' ? 'المصادقة البيومترية' : 'Biometric Authentication',
          subtitle: language === 'ar' ? 'بصمة الإصبع أو الوجه' : 'Fingerprint or face recognition',
          toggle: true,
          value: security.biometric,
          onChange: (value: boolean) => setSecurity({ ...security, biometric: value })
        },
        {
          id: 'auto_lock',
          icon: Lock,
          title: language === 'ar' ? 'القفل التلقائي' : 'Auto Lock',
          subtitle: language === 'ar' ? 'قفل التطبيق عند عدم الاستخدام' : 'Lock app when inactive',
          toggle: true,
          value: security.autoLock,
          onChange: (value: boolean) => setSecurity({ ...security, autoLock: value })
        },
        {
          id: 'transaction_alerts',
          icon: Shield,
          title: language === 'ar' ? 'تنبيهات المعاملات' : 'Transaction Alerts',
          subtitle: language === 'ar' ? 'إشعار عند كل معاملة' : 'Alert for every transaction',
          toggle: true,
          value: security.transactionAlerts,
          onChange: (value: boolean) => setSecurity({ ...security, transactionAlerts: value })
        }
      ]
    },
    {
      title: language === 'ar' ? 'المساعدة والدعم' : 'Help & Support',
      items: [
        {
          id: 'help_center',
          icon: HelpCircle,
          title: language === 'ar' ? 'مركز المساعدة' : 'Help Center',
          subtitle: language === 'ar' ? 'الأسئلة الشائعة والدعم' : 'FAQ and support',
          action: () => {}
        },
        {
          id: 'about',
          icon: Info,
          title: language === 'ar' ? 'حول التطبيق' : 'About App',
          subtitle: language === 'ar' ? 'الإصدار والمعلومات' : 'Version and information',
          action: () => {}
        }
      ]
    }
  ];

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link
          to="/"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          {language === 'ar' ? 'الإعدادات' : 'Settings'}
        </h1>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100"
          >
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">{group.title}</h2>
            </div>
            
            <div className="divide-y divide-gray-100">
              {group.items.map((item, itemIndex) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (groupIndex * 0.1) + (itemIndex * 0.05) }}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center flex-1">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                        <item.icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.subtitle}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      {item.toggle ? (
                        <button
                          onClick={() => item.onChange && item.onChange(!item.value)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            item.value ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              item.value ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      ) : (
                        <button
                          onClick={item.action}
                          className="text-blue-600 text-sm font-medium hover:text-blue-700"
                        >
                          {language === 'ar' ? 'تغيير' : 'Change'}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* App Version */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-center"
      >
        <p className="text-gray-500 text-sm">
          {language === 'ar' ? 'إصدار التطبيق' : 'App Version'} 1.0.0
        </p>
        <p className="text-gray-400 text-xs mt-1">
          {language === 'ar' ? 'آخر تحديث: يناير 2025' : 'Last updated: January 2025'}
        </p>
      </motion.div>

      {/* Modals */}
      <CountrySelector 
        isOpen={showCountrySelector} 
        onClose={() => setShowCountrySelector(false)} 
      />
      <LanguageCurrencySelector 
        isOpen={showLanguageSelector} 
        onClose={() => setShowLanguageSelector(false)} 
      />
    </div>
  );
};

export default Settings;
