import React, { useState } from 'react';
import { Shield, Fingerprint, Smartphone, Lock, Eye, AlertTriangle, CheckCircle, Key, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useBiometric } from '../hooks/useBiometric';
import { motion } from 'framer-motion';

const EnhancedSecurity: React.FC = () => {
  const { language } = useLanguage();
  const { capabilities, isEnabled, enableBiometric, disableBiometric } = useBiometric();
  const [sessionTimeout, setSessionTimeout] = useState(15);
  const [securityLevel, setSecurityLevel] = useState<'basic' | 'enhanced' | 'maximum'>('enhanced');

  const securityFeatures = [
    {
      id: 'biometric',
      icon: Fingerprint,
      title: language === 'ar' ? 'المصادقة البيومترية' : 'Biometric Authentication',
      description: language === 'ar' ? 'بصمة الإصبع أو التعرف على الوجه' : 'Fingerprint or face recognition',
      enabled: isEnabled,
      available: capabilities.isAvailable,
      toggle: async () => {
        if (isEnabled) {
          disableBiometric();
        } else {
          await enableBiometric();
        }
      }
    },
    {
      id: 'two_factor',
      icon: Smartphone,
      title: language === 'ar' ? 'المصادقة الثنائية' : 'Two-Factor Authentication',
      description: language === 'ar' ? 'رمز التحقق عبر SMS' : 'SMS verification code',
      enabled: true,
      available: true,
      toggle: () => {}
    },
    {
      id: 'auto_lock',
      icon: Lock,
      title: language === 'ar' ? 'القفل التلقائي' : 'Auto Lock',
      description: language === 'ar' ? 'قفل التطبيق عند عدم النشاط' : 'Lock app when inactive',
      enabled: true,
      available: true,
      toggle: () => {}
    }
  ];

  const securityLevels = [
    {
      level: 'basic' as const,
      name: language === 'ar' ? 'أساسي' : 'Basic',
      description: language === 'ar' ? 'حماية أساسية' : 'Basic protection',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200'
    },
    {
      level: 'enhanced' as const,
      name: language === 'ar' ? 'محسن' : 'Enhanced',
      description: language === 'ar' ? 'حماية متقدمة' : 'Advanced protection',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      level: 'maximum' as const,
      name: language === 'ar' ? 'أقصى' : 'Maximum',
      description: language === 'ar' ? 'حماية قصوى' : 'Maximum protection',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    }
  ];

  const getSecurityScore = () => {
    let score = 0;
    securityFeatures.forEach(feature => {
      if (feature.enabled && feature.available) score += 25;
    });
    if (securityLevel === 'enhanced') score += 10;
    if (securityLevel === 'maximum') score += 25;
    return Math.min(100, score);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center mr-3">
            <Shield className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'الأمان المتقدم' : 'Enhanced Security'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'حماية شاملة لحسابك' : 'Comprehensive account protection'}
            </p>
          </div>
        </div>
        
        {/* Security Score */}
        <div className="text-center">
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={getSecurityScore() >= 80 ? '#10b981' : getSecurityScore() >= 60 ? '#f59e0b' : '#ef4444'}
                strokeWidth="2"
                strokeDasharray={`${getSecurityScore()}, 100`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-sm font-bold ${
                getSecurityScore() >= 80 ? 'text-green-600' : 
                getSecurityScore() >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {getSecurityScore()}%
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {language === 'ar' ? 'نقاط الأمان' : 'Security Score'}
          </p>
        </div>
      </div>

      {/* Security Level Selection */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">
          {language === 'ar' ? 'مستوى الأمان' : 'Security Level'}
        </h4>
        <div className="space-y-2">
          {securityLevels.map((level) => (
            <button
              key={level.level}
              onClick={() => setSecurityLevel(level.level)}
              className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                securityLevel === level.level
                  ? `${level.borderColor} ${level.bgColor}`
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h5 className={`font-medium ${securityLevel === level.level ? level.color : 'text-gray-900'}`}>
                    {level.name}
                  </h5>
                  <p className="text-sm text-gray-600">{level.description}</p>
                </div>
                {securityLevel === level.level && (
                  <CheckCircle className={`w-5 h-5 ${level.color.replace('text-', 'text-')}`} />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Security Features */}
      <div className="space-y-4 mb-6">
        <h4 className="font-medium text-gray-900">
          {language === 'ar' ? 'ميزات الأمان' : 'Security Features'}
        </h4>
        {securityFeatures.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center flex-1">
              <div className={`w-10 h-10 ${feature.enabled ? 'bg-green-100' : 'bg-gray-100'} rounded-lg flex items-center justify-center mr-4`}>
                <feature.icon className={`w-5 h-5 ${feature.enabled ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div className="flex-1">
                <h5 className="font-medium text-gray-900">{feature.title}</h5>
                <p className="text-sm text-gray-600">{feature.description}</p>
                {!feature.available && (
                  <p className="text-xs text-red-600 mt-1">
                    {language === 'ar' ? 'غير متاح على هذا الجهاز' : 'Not available on this device'}
                  </p>
                )}
              </div>
            </div>
            
            <button
              onClick={feature.toggle}
              disabled={!feature.available}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                feature.enabled && feature.available ? 'bg-green-600' : 'bg-gray-300'
              } ${!feature.available ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  feature.enabled && feature.available ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Session Settings */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Clock className="w-5 h-5 text-blue-600 mr-2" />
            <span className="font-medium text-gray-900">
              {language === 'ar' ? 'انتهاء الجلسة' : 'Session Timeout'}
            </span>
          </div>
          <span className="text-sm text-blue-600 font-medium">
            {sessionTimeout} {language === 'ar' ? 'دقيقة' : 'min'}
          </span>
        </div>
        <input
          type="range"
          min="5"
          max="60"
          value={sessionTimeout}
          onChange={(e) => setSessionTimeout(parseInt(e.target.value))}
          className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>5 {language === 'ar' ? 'دقائق' : 'min'}</span>
          <span>60 {language === 'ar' ? 'دقيقة' : 'min'}</span>
        </div>
      </div>

      {/* Security Tips */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <h5 className="font-medium text-yellow-900 mb-2">
              {language === 'ar' ? 'نصائح أمنية' : 'Security Tips'}
            </h5>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• {language === 'ar' ? 'لا تشارك كلمة المرور مع أحد' : 'Never share your password'}</li>
              <li>• {language === 'ar' ? 'استخدم شبكة Wi-Fi آمنة' : 'Use secure Wi-Fi networks'}</li>
              <li>• {language === 'ar' ? 'راجع معاملاتك بانتظام' : 'Review transactions regularly'}</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EnhancedSecurity;