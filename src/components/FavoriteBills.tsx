import React, { useState } from 'react';
import { Star, Zap, Droplets, Smartphone, Plus, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface FavoriteBill {
  id: string;
  name: string;
  nameAr: string;
  provider: string;
  providerAr: string;
  accountNumber: string;
  category: string;
  icon: React.ComponentType<any>;
  color: string;
  lastAmount: number;
  autoPayEnabled: boolean;
  nextDueDate: string;
}

const FavoriteBills: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();

  const [favoriteBills] = useState<FavoriteBill[]>([
    {
      id: '1',
      name: 'Electricity Bill',
      nameAr: 'فاتورة الكهرباء',
      provider: 'Ministry of Electricity',
      providerAr: 'وزارة الكهرباء',
      accountNumber: '****1234',
      category: 'utilities',
      icon: Zap,
      color: 'bg-yellow-500',
      lastAmount: 8500,
      autoPayEnabled: true,
      nextDueDate: '2025-01-25'
    },
    {
      id: '2',
      name: 'Water Bill',
      nameAr: 'فاتورة المياه',
      provider: 'Water Authority',
      providerAr: 'مؤسسة المياه',
      accountNumber: '****5678',
      category: 'utilities',
      icon: Droplets,
      color: 'bg-blue-500',
      lastAmount: 3200,
      autoPayEnabled: false,
      nextDueDate: '2025-01-28'
    },
    {
      id: '3',
      name: 'Mobile Bill',
      nameAr: 'فاتورة الجوال',
      provider: 'Syriatel',
      providerAr: 'سيرياتيل',
      accountNumber: '****9012',
      category: 'telecom',
      icon: Smartphone,
      color: 'bg-purple-500',
      lastAmount: 5000,
      autoPayEnabled: true,
      nextDueDate: '2025-02-01'
    }
  ]);

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDueDateColor = (daysUntilDue: number) => {
    if (daysUntilDue <= 3) return 'text-red-600';
    if (daysUntilDue <= 7) return 'text-yellow-600';
    return 'text-green-600';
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
          <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center mr-3">
            <Star className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'الفواتير المفضلة' : 'Favorite Bills'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'دفع سريع للفواتير المحفوظة' : 'Quick pay for saved bills'}
            </p>
          </div>
        </div>
        <Link
          to="/bills"
          className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center"
        >
          {language === 'ar' ? 'إدارة' : 'Manage'}
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>

      {/* Favorite Bills List */}
      <div className="space-y-4">
        {favoriteBills.map((bill, index) => {
          const daysUntilDue = getDaysUntilDue(bill.nextDueDate);
          return (
            <motion.div
              key={bill.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center flex-1">
                <div className={`w-12 h-12 ${bill.color} rounded-xl flex items-center justify-center mr-4`}>
                  <bill.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900">
                      {language === 'ar' ? bill.nameAr : bill.name}
                    </h4>
                    {bill.autoPayEnabled && (
                      <div className="flex items-center text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                        <Clock className="w-3 h-3 mr-1" />
                        {language === 'ar' ? 'تلقائي' : 'Auto'}
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {language === 'ar' ? bill.providerAr : bill.provider} • {bill.accountNumber}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">
                      {language === 'ar' ? 'آخر مبلغ' : 'Last amount'}: {formatAmount(bill.lastAmount)}
                    </span>
                    <span className={`text-xs font-medium ${getDueDateColor(daysUntilDue)}`}>
                      {daysUntilDue > 0 
                        ? (language === 'ar' ? `${daysUntilDue} أيام متبقية` : `${daysUntilDue} days left`)
                        : (language === 'ar' ? 'مستحقة اليوم' : 'Due today')
                      }
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Link
                  to={`/bills?provider=${bill.id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  {language === 'ar' ? 'ادفع' : 'Pay'}
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add New Favorite */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4"
      >
        <Link
          to="/bills"
          className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group"
        >
          <Plus className="w-5 h-5 text-gray-400 group-hover:text-blue-500 mr-2" />
          <span className="text-gray-600 group-hover:text-blue-600 font-medium">
            {language === 'ar' ? 'إضافة فاتورة مفضلة' : 'Add Favorite Bill'}
          </span>
        </Link>
      </motion.div>

      {/* Auto-Pay Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <Clock className="w-4 h-4 text-green-600 mr-2" />
            <span className="text-gray-600">
              {language === 'ar' ? 'الدفع التلقائي مفعل لـ' : 'Auto-pay enabled for'} {favoriteBills.filter(b => b.autoPayEnabled).length} {language === 'ar' ? 'فواتير' : 'bills'}
            </span>
          </div>
          <button className="text-blue-600 font-medium hover:text-blue-700">
            {language === 'ar' ? 'إعدادات' : 'Settings'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FavoriteBills;