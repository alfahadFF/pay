import React, { useState } from 'react';
import { User, Settings, CreditCard, Shield, Bell, HelpCircle, LogOut, Edit3, Camera, CheckCircle, Wallet, BarChart3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SecuritySettings from '../components/SecuritySettings';
import BudgetTracker from '../components/BudgetTracker';
import SpendingChart from '../components/SpendingChart';
import FavoriteBills from '../components/FavoriteBills';

const Profile: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('profile');

  const userInfo = {
    name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed',
    email: 'ahmed.mohammed@example.com',
    phone: '+963 912 345 678',
    joinDate: '2023-05-15',
    verificationLevel: 'verified',
    balance: 48520
  };

  const menuItems = [
    { id: 'profile', icon: User, title: language === 'ar' ? 'الملف الشخصي' : 'Profile' },
    { id: 'security', icon: Shield, title: language === 'ar' ? 'الأمان' : 'Security' },
    { id: 'analytics', icon: BarChart3, title: language === 'ar' ? 'التحليلات' : 'Analytics' },
    { id: 'bills', icon: CreditCard, title: language === 'ar' ? 'الفواتير' : 'Bills' },
    { id: 'help', icon: HelpCircle, title: language === 'ar' ? 'المساعدة' : 'Help' },
  ];

  const renderProfileTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Profile Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">AM</span>
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md hover:bg-blue-700 transition-colors">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <div className="ml-4 flex-1">
            <div className="flex items-center">
              <h2 className="text-xl font-bold text-gray-900">{userInfo.name}</h2>
              <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
            </div>
            <p className="text-gray-600">{userInfo.email}</p>
            <p className="text-sm text-gray-500">
              {language === 'ar' ? 'عضو منذ' : 'Member since'} {userInfo.joinDate}
            </p>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Edit3 className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Verification Status */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <h3 className="font-medium text-green-900">
                {language === 'ar' ? 'حساب موثق' : 'Verified Account'}
              </h3>
              <p className="text-sm text-green-700">
                {language === 'ar' ? 'تم التحقق من هويتك بنجاح' : 'Your identity has been successfully verified'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">{language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</p>
              <p className="font-medium text-gray-900">{userInfo.name}</p>
            </div>
            <button className="text-blue-600 text-sm hover:text-blue-700">
              {language === 'ar' ? 'تعديل' : 'Edit'}
            </button>
          </div>
          
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</p>
              <p className="font-medium text-gray-900">{userInfo.email}</p>
            </div>
            <button className="text-blue-600 text-sm hover:text-blue-700">
              {language === 'ar' ? 'تعديل' : 'Edit'}
            </button>
          </div>
          
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">{language === 'ar' ? 'رقم الجوال' : 'Phone Number'}</p>
              <p className="font-medium text-gray-900">{userInfo.phone}</p>
            </div>
            <button className="text-blue-600 text-sm hover:text-blue-700">
              {language === 'ar' ? 'تعديل' : 'Edit'}
            </button>
          </div>
        </div>
      </div>

      {/* Account Statistics */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'إحصائيات الحساب' : 'Account Statistics'}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">156</p>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'المعاملات' : 'Transactions'}
            </p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">12</p>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'الفواتير المدفوعة' : 'Bills Paid'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderSecurityTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'إعدادات الأمان' : 'Security Settings'}
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'كلمة المرور' : 'Password'}
              </h4>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'آخر تغيير: منذ 3 أشهر' : 'Last changed: 3 months ago'}
              </p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              {language === 'ar' ? 'تغيير' : 'Change'}
            </button>
          </div>

          <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'المصادقة الثنائية' : 'Two-Factor Authentication'}
              </h4>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'مفعلة' : 'Enabled'}
              </p>
            </div>
            <div className="w-12 h-6 bg-green-500 rounded-full relative">
              <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'إشعارات الدخول' : 'Login Notifications'}
              </h4>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'تلقي إشعار عند الدخول من جهاز جديد' : 'Get notified when logging in from new device'}
              </p>
            </div>
            <div className="w-12 h-6 bg-green-500 rounded-full relative">
              <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderSettingsTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'الإعدادات العامة' : 'General Settings'}
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'اللغة' : 'Language'}
              </h4>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'العربية' : 'English'}
              </p>
            </div>
            <button 
              onClick={toggleLanguage}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
            >
              {language === 'ar' ? 'EN' : 'العربية'}
            </button>
          </div>

          <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'العملة الافتراضية' : 'Default Currency'}
              </h4>
              <p className="text-sm text-gray-600">SYP - Syrian Pound</p>
            </div>
            <button className="text-blue-600 text-sm hover:text-blue-700">
              {language === 'ar' ? 'تغيير' : 'Change'}
            </button>
          </div>

          <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'حد الإنفاق اليومي' : 'Daily Spending Limit'}
              </h4>
              <p className="text-sm text-gray-600">100,000 SYP</p>
            </div>
            <button className="text-blue-600 text-sm hover:text-blue-700">
              {language === 'ar' ? 'تعديل' : 'Edit'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 text-center">{t('profile')}</h1>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="grid grid-cols-2 gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center px-3 py-3 text-xs font-medium rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <item.icon className="w-5 h-5 mb-1" />
              {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && renderProfileTab()}
      {activeTab === 'security' && renderSecurityTab()}
      {activeTab === 'settings' && renderSettingsTab()}
      
      {/* Enhanced Security Settings */}
      {activeTab === 'security' && <SecuritySettings />}

      {/* Budget and Analytics Tab */}
      {activeTab === 'analytics' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <BudgetTracker />
          <SpendingChart />
        </motion.div>
      )}

      {/* Bills Management Tab */}
      {activeTab === 'bills' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <FavoriteBills />
        </motion.div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 space-y-3">
        <Link 
          to="/payment-methods"
          className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center">
            <Wallet className="w-5 h-5 text-gray-600 mr-3" />
            <span className="font-medium text-gray-900">
              {language === 'ar' ? 'طرق الدفع' : 'Payment Methods'}
            </span>
          </div>
        </Link>

        <button className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
          <div className="flex items-center">
            <HelpCircle className="w-5 h-5 text-gray-600 mr-3" />
            <span className="font-medium text-gray-900">
              {language === 'ar' ? 'مركز المساعدة' : 'Help Center'}
            </span>
          </div>
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:bg-red-50 transition-colors text-red-600 hover:text-red-700">
          <div className="flex items-center">
            <LogOut className="w-5 h-5 mr-3" />
            <span className="font-medium">
              {language === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Profile;