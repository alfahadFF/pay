import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  Plus, 
  Eye, 
  EyeOff, 
  Bell, 
  Globe,
  Zap,
  Smartphone,
  Droplets,
  Building,
  Flame,
  Users,
  GraduationCap,
  Heart,
  TrendingUp,
  Wallet,
  QrCode,
  Send,
  MoreHorizontal,
  Star,
  Shield,
  ChevronRight,
  Activity,
  BarChart3
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNotifications } from '../context/NotificationContext';
import { useCurrency } from '../hooks/useCurrency';
import { useCountry } from '../hooks/useCountry';
import { usePerformance } from '../hooks/usePerformance';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CountrySelector from '../components/CountrySelector';
import LanguageCurrencySelector from '../components/LanguageCurrencySelector';
import NotificationPanel from '../components/NotificationPanel';
import RewardsPanel from '../components/RewardsPanel';
import CryptoWallet from '../components/CryptoWallet';
import GroupPayment from '../components/GroupPayment';
import AdvancedAnalytics from '../components/AdvancedAnalytics';
import EnhancedSecurity from '../components/EnhancedSecurity';

const Dashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const { unreadCount } = useNotifications();
  const { formatAmount, currentCurrency } = useCurrency();
  const { getCurrentCountryInfo } = useCountry();
  const { measureRenderTime, preloadRoute } = usePerformance();
  const [showBalance, setShowBalance] = useState(true);
  const [showCountrySelector, setShowCountrySelector] = useState(false);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeWidget, setActiveWidget] = useState<'rewards' | 'crypto' | 'group' | 'analytics' | 'security'>('rewards');
  
  const countryInfo = getCurrentCountryInfo();

  React.useEffect(() => {
    const cleanup = measureRenderTime('Dashboard');
    
    // Preload commonly accessed routes
    preloadRoute('Bills');
    preloadRoute('Transfer');
    
    return cleanup;
  }, [measureRenderTime, preloadRoute]);

  const quickActions = [
    { 
      icon: Send, 
      label: t('sendMoney'), 
      href: '/transfer',
      color: '#3B82F6',
      bgColor: 'bg-blue-500',
      description: language === 'ar' ? 'تحويل فوري' : 'Instant transfer'
    },
    { 
      icon: QrCode, 
      label: language === 'ar' ? 'مسح ودفع' : 'Scan & Pay', 
      href: '/bills?category=qr_scan',
      color: '#10B981',
      bgColor: 'bg-emerald-500',
      description: language === 'ar' ? 'دفع سريع' : 'Quick payment'
    },
    { 
      icon: CreditCard, 
      label: t('payBills'), 
      href: '/bills',
      color: '#8B5CF6',
      bgColor: 'bg-purple-500',
      description: language === 'ar' ? 'فواتير متنوعة' : 'Various bills'
    },
    { 
      icon: Plus, 
      label: t('buyLoad'), 
      href: '/quick-recharge',
      color: '#F59E0B',
      bgColor: 'bg-amber-500',
      description: language === 'ar' ? 'شحن سريع' : 'Quick recharge'
    },
  ];

  const services = [
    { 
      icon: Droplets, 
      label: language === 'ar' ? 'المياه' : 'Water', 
      href: '/bills?category=water',
      color: '#3B82F6',
      count: 3
    },
    { 
      icon: Zap, 
      label: language === 'ar' ? 'الكهرباء' : 'Electricity', 
      href: '/bills?category=electricity',
      color: '#EAB308',
      count: 2
    },
    { 
      icon: Flame, 
      label: language === 'ar' ? 'الغاز' : 'Gas', 
      href: '/bills?category=gas_energy',
      color: '#F97316',
      count: 4
    },
    { 
      icon: Smartphone, 
      label: language === 'ar' ? 'الاتصالات' : 'Telecom', 
      href: '/bills?category=telecom',
      color: '#8B5CF6',
      count: 6
    },
    { 
      icon: Building, 
      label: language === 'ar' ? 'حكومي' : 'Government', 
      href: '/bills?category=government',
      color: '#EF4444',
      count: 8
    },
    { 
      icon: Heart, 
      label: language === 'ar' ? 'صحة' : 'Health', 
      href: '/bills?category=health',
      color: '#EC4899',
      count: 5
    },
  ];

  const widgets = [
    { id: 'rewards', label: language === 'ar' ? 'المكافآت' : 'Rewards', icon: Star },
    { id: 'crypto', label: language === 'ar' ? 'العملات الرقمية' : 'Crypto', icon: Activity },
    { id: 'group', label: language === 'ar' ? 'جماعي' : 'Group', icon: Users },
    { id: 'analytics', label: language === 'ar' ? 'التحليلات' : 'Analytics', icon: BarChart3 },
    { id: 'security', label: language === 'ar' ? 'الأمان' : 'Security', icon: Shield }
  ];

  const renderActiveWidget = () => {
    switch (activeWidget) {
      case 'rewards': return <RewardsPanel />;
      case 'crypto': return <CryptoWallet />;
      case 'group': return <GroupPayment />;
      case 'analytics': return <AdvancedAnalytics />;
      case 'security': return <EnhancedSecurity />;
      default: return <RewardsPanel />;
    }
  };
  const recentTransactions = [
    { id: '1', type: 'send', amount: 25000, recipient: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed', date: '2025-01-15', time: '14:30', status: 'completed' },
    { id: '2', type: 'bill', amount: 12000, recipient: language === 'ar' ? 'فاتورة الكهرباء' : 'Electricity Bill', date: '2025-01-14', time: '10:15', status: 'completed' },
    { id: '3', type: 'receive', amount: 50000, recipient: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed', date: '2025-01-13', time: '16:45', status: 'completed' },
  ];

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'send': return ArrowUpRight;
      case 'receive': return ArrowDownLeft;
      case 'bill': return CreditCard;
      default: return ArrowUpRight;
    }
  };

  const getTransactionStyle = (type: string) => {
    switch (type) {
      case 'send': return { bg: 'bg-red-50', text: 'text-red-600', icon: 'text-red-500', border: 'border-red-100' };
      case 'receive': return { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: 'text-emerald-500', border: 'border-emerald-100' };
      case 'bill': return { bg: 'bg-blue-50', text: 'text-blue-600', icon: 'text-blue-500', border: 'border-blue-100' };
      default: return { bg: 'bg-gray-50', text: 'text-gray-600', icon: 'text-gray-500', border: 'border-gray-100' };
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header Section */}
        <div className="relative bg-white dark:bg-gray-900 px-6 pt-12 pb-6 transition-colors duration-300">
          <div className="relative z-10">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center border border-blue-200">
                  <span className="text-xl">{countryInfo.flag}</span>
                </div>
                <div>
                  <h1 className="text-gray-900 font-bold text-lg">
                    {countryInfo.appName}
                  </h1>
                  <p className="text-gray-600 text-sm">
                    {language === 'ar' ? 'مرحباً أحمد' : 'Hello Ahmed'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setShowNotifications(true)}
                  className="relative w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 hover:bg-gray-200 transition-all duration-200"
                >
                  <Bell className="w-5 h-5 text-gray-600" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-bold">{unreadCount}</span>
                    </span>
                  )}
                </button>
                
                <button 
                  onClick={() => setShowLanguageSelector(true)}
                  className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 hover:bg-gray-200 transition-all duration-200"
                >
                  <Globe className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Balance Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 dark:from-blue-800 dark:via-blue-900 dark:to-indigo-900 rounded-2xl p-4 shadow-lg transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-blue-100 text-xs font-medium mb-1">{t('totalBalance')}</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-white text-2xl font-bold">
                      {showBalance ? formatAmount(485200) : '••••••'}
                    </span>
                  </div>
                  <div className="flex items-center mt-2 space-x-2">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="flex items-center space-x-1 bg-emerald-500/20 px-2 py-0.5 rounded-full"
                    >
                      <TrendingUp className="w-2.5 h-2.5 text-emerald-300" />
                      <span className="text-emerald-300 font-semibold text-xs">+12.5%</span>
                    </motion.div>
                    <p className="text-blue-200 text-xs">
                      {language === 'ar' ? 'من الشهر الماضي' : 'from last month'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm border border-white/30 hover:bg-white/30 transition-all duration-200"
                >
                  {showBalance ? <Eye className="w-4 h-4 text-white" /> : <EyeOff className="w-4 h-4 text-white" />}
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <div className="flex items-center justify-between mb-2">
                    <Wallet className="w-4 h-4 text-blue-200" />
                    <button 
                      onClick={() => setShowCountrySelector(true)}
                      className="text-xs text-blue-200 bg-white/20 px-1.5 py-0.5 rounded-full hover:bg-white/30 transition-colors"
                    >
                      {currentCurrency.code}
                    </button>
                  </div>
                  <p className="text-blue-100 text-xs mb-0.5">
                    {language === 'ar' ? 'رقم المحفظة' : 'Wallet ID'}
                  </p>
                  <p className="text-white font-bold text-sm">SP-7841</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <div className="flex items-center justify-between mb-2">
                    <Shield className="w-4 h-4 text-blue-200" />
                    <Star className="w-3.5 h-3.5 text-yellow-400" />
                  </div>
                  <p className="text-blue-100 text-xs mb-0.5">
                    {language === 'ar' ? 'مستوى الأمان' : 'Security Level'}
                  </p>
                  <p className="text-white font-bold text-sm">Premium</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content Section */}
        <div className="px-6 py-4 space-y-6 dark:bg-gray-900 transition-colors duration-300">
          {/* Quick Actions */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{t('quickActions')}</h2>
              <button className="text-blue-600 dark:text-blue-400 text-sm font-semibold transition-colors duration-300">
                {language === 'ar' ? 'تخصيص' : 'Customize'}
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <Link key={index} to={action.href}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-gray-900/20 transition-all duration-300 shadow-sm"
                  >
                    <div className="relative">
                      <div className={`w-8 h-8 ${action.bgColor} rounded-lg flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                        <action.icon className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 transition-colors duration-300">{action.label}</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-xs leading-tight transition-colors duration-300">{action.description}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Services Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
                {language === 'ar' ? 'الخدمات الشائعة' : 'Popular Services'}
              </h2>
              <Link 
                to="/all-services" 
                className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300"
              >
                <span>{language === 'ar' ? 'عرض الكل' : 'View All'}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {services.map((service, index) => (
                <Link key={index} to={service.href}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-gray-900/20 transition-all duration-300 group shadow-sm"
                  >
                    <div className="text-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 mx-auto shadow-sm group-hover:shadow-md transition-shadow duration-300`}
                           style={{ backgroundColor: service.color }}>
                        <service.icon className="w-4 h-4 text-white" />
                      </div>
                      <p className="font-medium text-gray-900 dark:text-white text-xs mb-1 transition-colors duration-300">{service.label}</p>
                      <div className="flex items-center justify-center space-x-1">
                        <span className="text-xs text-gray-600 dark:text-gray-300 font-medium transition-colors duration-300">{service.count}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">{language === 'ar' ? 'خدمة' : 'services'}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Widget Selector */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
                {language === 'ar' ? 'الأدوات الذكية' : 'Smart Widgets'}
              </h2>
            </div>
            
            {/* Widget Tabs */}
            <div className="flex space-x-1 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 transition-colors duration-300">
              {widgets.map((widget) => (
                <button
                  key={widget.id}
                  onClick={() => setActiveWidget(widget.id as any)}
                  className={`flex-1 flex flex-col items-center py-2 px-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                    activeWidget === widget.id
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <widget.icon className="w-4 h-4 mb-1" />
                  {widget.label}
                </button>
              ))}
            </div>

            {/* Active Widget */}
            <motion.div
              key={activeWidget}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderActiveWidget()}
            </motion.div>
          </div>
        </div>

        {/* Modals */}
        <CountrySelector 
          isOpen={showCountrySelector} 
          onClose={() => setShowCountrySelector(false)} 
        />
        <LanguageCurrencySelector 
          isOpen={showLanguageSelector} 
          onClose={() => setShowLanguageSelector(false)} 
        />
        <NotificationPanel 
          isOpen={showNotifications} 
          onClose={() => setShowNotifications(false)} 
        />
      </div>
    </div>
  );
};

export default Dashboard;