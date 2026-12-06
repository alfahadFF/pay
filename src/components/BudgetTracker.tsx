import React, { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Target, AlertCircle, PieChart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';

interface BudgetCategory {
  id: string;
  name: string;
  nameAr: string;
  budgetLimit: number;
  spent: number;
  color: string;
  icon: React.ComponentType<any>;
}

const BudgetTracker: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();

  const [budgetCategories] = useState<BudgetCategory[]>([
    {
      id: 'utilities',
      name: 'Utilities',
      nameAr: 'الخدمات الأساسية',
      budgetLimit: 15000,
      spent: 12500,
      color: 'bg-blue-500',
      icon: DollarSign
    },
    {
      id: 'food',
      name: 'Food & Dining',
      nameAr: 'الطعام والمطاعم',
      budgetLimit: 20000,
      spent: 18500,
      color: 'bg-green-500',
      icon: DollarSign
    },
    {
      id: 'transport',
      name: 'Transportation',
      nameAr: 'المواصلات',
      budgetLimit: 8000,
      spent: 6200,
      color: 'bg-yellow-500',
      icon: DollarSign
    },
    {
      id: 'entertainment',
      name: 'Entertainment',
      nameAr: 'الترفيه',
      budgetLimit: 5000,
      spent: 5800,
      color: 'bg-purple-500',
      icon: DollarSign
    }
  ]);

  const totalBudget = budgetCategories.reduce((sum, cat) => sum + cat.budgetLimit, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const remainingBudget = totalBudget - totalSpent;

  const getSpendingPercentage = (spent: number, limit: number) => {
    return Math.min((spent / limit) * 100, 100);
  };

  const getStatusColor = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 100) return 'text-red-600';
    if (percentage >= 80) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusIcon = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 100) return <AlertCircle className="w-4 h-4 text-red-500" />;
    if (percentage >= 80) return <TrendingUp className="w-4 h-4 text-yellow-500" />;
    return <TrendingDown className="w-4 h-4 text-green-500" />;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mr-3">
            <PieChart className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'تتبع الميزانية' : 'Budget Tracker'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'هذا الشهر' : 'This Month'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">
            {language === 'ar' ? 'المتبقي' : 'Remaining'}
          </p>
          <p className={`text-lg font-bold ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatAmount(Math.abs(remainingBudget))}
          </p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            {language === 'ar' ? 'إجمالي الإنفاق' : 'Total Spending'}
          </span>
          <span className="text-sm text-gray-600">
            {formatAmount(totalSpent)} / {formatAmount(totalBudget)}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-300 ${
              (totalSpent / totalBudget) * 100 >= 100 ? 'bg-red-500' :
              (totalSpent / totalBudget) * 100 >= 80 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {((totalSpent / totalBudget) * 100).toFixed(1)}% {language === 'ar' ? 'مستخدم' : 'used'}
        </p>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">
          {language === 'ar' ? 'تفصيل الفئات' : 'Category Breakdown'}
        </h4>
        {budgetCategories.map((category, index) => {
          const percentage = getSpendingPercentage(category.spent, category.budgetLimit);
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center flex-1">
                <div className={`w-8 h-8 ${category.color} rounded-lg flex items-center justify-center mr-3`}>
                  <category.icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">
                      {language === 'ar' ? category.nameAr : category.name}
                    </span>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(category.spent, category.budgetLimit)}
                      <span className={`text-xs font-medium ${getStatusColor(category.spent, category.budgetLimit)}`}>
                        {percentage.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-600">
                      {formatAmount(category.spent)} / {formatAmount(category.budgetLimit)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {language === 'ar' ? 'متبقي' : 'Left'}: {formatAmount(Math.max(0, category.budgetLimit - category.spent))}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        percentage >= 100 ? 'bg-red-500' :
                        percentage >= 80 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex space-x-3">
          <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            {language === 'ar' ? 'تعديل الميزانية' : 'Edit Budget'}
          </button>
          <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
            {language === 'ar' ? 'عرض التقرير' : 'View Report'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default BudgetTracker;