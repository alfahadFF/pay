import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Shield, Zap, Globe, CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCountry } from '../hooks/useCountry';

interface WelcomeScreenProps {
  onComplete: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const { language, toggleLanguage } = useLanguage();
  const { getCurrentCountryInfo } = useCountry();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);

  const countryInfo = getCurrentCountryInfo();

  const steps = [
    {
      title: language === 'ar' ? 'مرحباً بك في سوريا باي' : 'Welcome to Syria Pay',
      subtitle: language === 'ar' ? 'منصة الدفع الرقمي الشاملة' : 'Complete Digital Payment Platform',
      icon: '🎉',
      description: language === 'ar' 
        ? 'ادفع فواتيرك، حوّل الأموال، واشحن خدماتك بسهولة وأمان'
        : 'Pay bills, transfer money, and recharge services easily and securely'
    },
    {
      title: language === 'ar' ? 'أمان متقدم' : 'Advanced Security',
      subtitle: language === 'ar' ? 'حماية من الدرجة الأولى' : 'Bank-level Protection',
      icon: '🔒',
      description: language === 'ar'
        ? 'تشفير متقدم، مصادقة ثنائية، وحماية بيومترية لضمان أمان معاملاتك'
        : 'Advanced encryption, two-factor authentication, and biometric protection'
    },
    {
      title: language === 'ar' ? 'تحويلات فورية' : 'Instant Transfers',
      subtitle: language === 'ar' ? 'سرعة البرق' : 'Lightning Fast',
      icon: '⚡',
      description: language === 'ar'
        ? 'حوّل الأموال في ثوانٍ إلى أي مكان في المنطقة'
        : 'Transfer money in seconds anywhere in the region'
    },
    {
      title: language === 'ar' ? 'خدمات شاملة' : 'Comprehensive Services',
      subtitle: language === 'ar' ? 'كل ما تحتاجه في مكان واحد' : 'Everything You Need',
      icon: '🌟',
      description: language === 'ar'
        ? 'ادفع جميع فواتيرك، اشحن خدماتك، وأدر أموالك من تطبيق واحد'
        : 'Pay all your bills, recharge services, and manage money from one app'
    }
  ];

  const features = [
    { icon: Shield, text: language === 'ar' ? 'حماية متقدمة' : 'Advanced Security' },
    { icon: Zap, text: language === 'ar' ? 'تحويلات فورية' : 'Instant Transfers' },
    { icon: Globe, text: language === 'ar' ? 'تغطية إقليمية' : 'Regional Coverage' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleting(true);
      setTimeout(() => {
        localStorage.setItem('welcome-completed', 'true');
        onComplete();
      }, 1500);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('welcome-completed', 'true');
    onComplete();
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 z-50 flex flex-col">
      <div className="max-w-md mx-auto w-full h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 pt-12">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{countryInfo.flag}</span>
            <span className="text-white font-bold text-lg">
              {countryInfo.appName}
            </span>
          </div>
          <button
            onClick={handleSkip}
            className="text-white/80 text-sm hover:text-white transition-colors"
          >
            {language === 'ar' ? 'تخطي' : 'Skip'}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center px-6">
          <AnimatePresence mode="wait">
            {!isCompleting ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <div className="text-6xl mb-6">{steps[currentStep].icon}</div>
                <h1 className="text-3xl font-bold text-white mb-3">
                  {steps[currentStep].title}
                </h1>
                <p className="text-xl text-blue-100 mb-6">
                  {steps[currentStep].subtitle}
                </p>
                <p className="text-white/90 text-lg leading-relaxed mb-8">
                  {steps[currentStep].description}
                </p>

                {currentStep === steps.length - 1 && (
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                      >
                        <feature.icon className="w-6 h-6 text-white mx-auto mb-2" />
                        <p className="text-white text-xs font-medium">{feature.text}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-3">
                  {language === 'ar' ? 'مرحباً بك!' : 'Welcome Aboard!'}
                </h1>
                <p className="text-white/90">
                  {language === 'ar' ? 'جاري تحضير تجربتك...' : 'Setting up your experience...'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!isCompleting && (
          <div className="p-6 pb-12">
            {/* Progress Indicator */}
            <div className="flex justify-center space-x-2 mb-6">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentStep ? 'bg-white w-6' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleNext}
                className="w-full bg-white text-blue-600 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
              >
                {currentStep === steps.length - 1 
                  ? (language === 'ar' ? 'ابدأ الآن' : 'Get Started')
                  : (language === 'ar' ? 'التالي' : 'Next')
                }
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>

              {currentStep === 0 && (
                <button
                  onClick={toggleLanguage}
                  className="w-full bg-white/20 text-white py-3 rounded-xl font-medium hover:bg-white/30 transition-colors"
                >
                  {language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WelcomeScreen;