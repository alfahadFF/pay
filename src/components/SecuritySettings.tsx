import React, { useState } from 'react';
import { Shield, Smartphone, Eye, EyeOff, Fingerprint, Lock, AlertTriangle, CheckCircle, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

interface SecurityFeature {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  enabled: boolean;
  icon: React.ComponentType<any>;
  type: 'toggle' | 'action' | 'info';
}

const SecuritySettings: React.FC = () => {
  const { language } = useLanguage();
  const [securityFeatures, setSecurityFeatures] = useState<SecurityFeature[]>([
    {
      id: 'two_factor',
      name: 'Two-Factor Authentication',
      nameAr: 'المصادقة الثنائية',
      description: 'Add extra security with SMS or app verification',
      descriptionAr: 'أضف حماية إضافية برسائل SMS أو تطبيق التحقق',
      enabled: true,
      icon: Smartphone,
      type: 'toggle'
    },
    {
      id: 'biometric',
      name: 'Biometric Login',
      nameAr: 'تسجيل الدخول البيومتري',
      description: 'Use fingerprint or face recognition',
      descriptionAr: 'استخدم بصمة الإصبع أو التعرف على الوجه',
      enabled: false,
      icon: Fingerprint,
      type: 'toggle'
    },
    {
      id: 'transaction_limits',
      name: 'Transaction Limits',
      nameAr: 'حدود المعاملات',
      description: 'Set daily and monthly spending limits',
      descriptionAr: 'حدد حدود الإنفاق اليومية والشهرية',
      enabled: true,
      icon: Lock,
      type: 'action'
    },
    {
      id: 'login_alerts',
      name: 'Login Notifications',
      nameAr: 'تنبيهات تسجيل الدخول',
      description: 'Get notified of new device logins',
      descriptionAr: 'احصل على تنبيهات عند تسجيل الدخول من أجهزة جديدة',
      enabled: true,
      icon: AlertTriangle,
      type: 'toggle'
    }
  ]);

  const [showLimits, setShowLimits] = useState(false);
  const [limits, setLimits] = useState({
    daily: 50000,
    monthly: 500000,
    single: 25000
  });

  const toggleFeature = (id: string) => {
    setSecurityFeatures(prev =>
      prev.map(feature =>
        feature.id === id ? { ...feature, enabled: !feature.enabled } : feature
      )
    );
  };

  const securityScore = Math.round((securityFeatures.filter(f => f.enabled).length / securityFeatures.length) * 100);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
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
              {language === 'ar' ? 'إعدادات الأمان' : 'Security Settings'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'احم حسابك ومعاملاتك' : 'Protect your account and transactions'}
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
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={`${securityScore}, 100`}
                className={getScoreColor(securityScore)}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-sm font-bold ${getScoreColor(securityScore)}`}>
                {securityScore}%
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {language === 'ar' ? 'نقاط الأمان' : 'Security Score'}
          </p>
        </div>
      </div>

      {/* Security Features */}
      <div className="space-y-4">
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
                <h4 className="font-medium text-gray-900">
                  {language === 'ar' ? feature.nameAr : feature.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'ar' ? feature.descriptionAr : feature.description}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {feature.enabled && (
                <CheckCircle className="w-5 h-5 text-green-500" />
              )}
              
              {feature.type === 'toggle' && (
                <button
                  onClick={() => toggleFeature(feature.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    feature.enabled ? 'bg-green-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      feature.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              )}
              
              {feature.type === 'action' && (
                <button
                  onClick={() => feature.id === 'transaction_limits' && setShowLimits(!showLimits)}
                  className="text-blue-600 text-sm font-medium hover:text-blue-700"
                >
                  {language === 'ar' ? 'تعديل' : 'Edit'}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Transaction Limits Panel */}
      {showLimits && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200"
        >
          <h4 className="font-medium text-gray-900 mb-4">
            {language === 'ar' ? 'حدود المعاملات' : 'Transaction Limits'}
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'الحد اليومي' : 'Daily Limit'}
              </label>
              <input
                type="number"
                value={limits.daily}
                onChange={(e) => setLimits({ ...limits, daily: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'الحد الشهري' : 'Monthly Limit'}
              </label>
              <input
                type="number"
                value={limits.monthly}
                onChange={(e) => setLimits({ ...limits, monthly: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'حد المعاملة الواحدة' : 'Single Transaction Limit'}
              </label>
              <input
                type="number"
                value={limits.single}
                onChange={(e) => setLimits({ ...limits, single: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex space-x-3">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                {language === 'ar' ? 'حفظ' : 'Save'}
              </button>
              <button 
                onClick={() => setShowLimits(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Security Tips */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="font-medium text-gray-900 mb-3">
          {language === 'ar' ? 'نصائح الأمان' : 'Security Tips'}
        </h4>
        <div className="space-y-2">
          <div className="flex items-start">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
            <p className="text-sm text-gray-600">
              {language === 'ar' 
                ? 'استخدم كلمة مرور قوية تحتوي على أرقام ورموز'
                : 'Use a strong password with numbers and symbols'
              }
            </p>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
            <p className="text-sm text-gray-600">
              {language === 'ar' 
                ? 'لا تشارك معلومات حسابك مع أي شخص'
                : 'Never share your account information with anyone'
              }
            </p>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
            <p className="text-sm text-gray-600">
              {language === 'ar' 
                ? 'راجع معاملاتك بانتظام للتأكد من عدم وجود أنشطة مشبوهة'
                : 'Review your transactions regularly for suspicious activity'
              }
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SecuritySettings;