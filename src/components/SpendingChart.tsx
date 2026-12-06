import React, { useState } from 'react';
import { BarChart3, TrendingUp, Calendar, Filter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';

interface ChartData {
  month: string;
  monthAr: string;
  income: number;
  expenses: number;
  savings: number;
}

const SpendingChart: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [selectedPeriod, setSelectedPeriod] = useState<'6months' | '1year'>('6months');

  const chartData: ChartData[] = [
    { month: 'Jul', monthAr: 'يوليو', income: 45000, expenses: 38000, savings: 7000 },
    { month: 'Aug', monthAr: 'أغسطس', income: 48000, expenses: 41000, savings: 7000 },
    { month: 'Sep', monthAr: 'سبتمبر', income: 46000, expenses: 39500, savings: 6500 },
    { month: 'Oct', monthAr: 'أكتوبر', income: 50000, expenses: 42000, savings: 8000 },
    { month: 'Nov', monthAr: 'نوفمبر', income: 47000, expenses: 40500, savings: 6500 },
    { month: 'Dec', monthAr: 'ديسمبر', income: 52000, expenses: 44000, savings: 8000 },
  ];

  const maxValue = Math.max(...chartData.flatMap(d => [d.income, d.expenses]));

  const getBarHeight = (value: number) => {
    return (value / maxValue) * 100;
  };

  const totalIncome = chartData.reduce((sum, data) => sum + data.income, 0);
  const totalExpenses = chartData.reduce((sum, data) => sum + data.expenses, 0);
  const totalSavings = totalIncome - totalExpenses;
  const savingsRate = ((totalSavings / totalIncome) * 100).toFixed(1);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-3">
            <BarChart3 className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'تحليل الإنفاق' : 'Spending Analysis'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'آخر 6 أشهر' : 'Last 6 months'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setSelectedPeriod('6months')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              selectedPeriod === '6months' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {language === 'ar' ? '6 أشهر' : '6M'}
          </button>
          <button
            onClick={() => setSelectedPeriod('1year')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              selectedPeriod === '1year' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {language === 'ar' ? 'سنة' : '1Y'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <p className="text-xs text-green-600 font-medium mb-1">
            {language === 'ar' ? 'الدخل' : 'Income'}
          </p>
          <p className="text-sm font-bold text-green-700">
            {formatAmount(totalIncome)}
          </p>
        </div>
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <p className="text-xs text-red-600 font-medium mb-1">
            {language === 'ar' ? 'المصروفات' : 'Expenses'}
          </p>
          <p className="text-sm font-bold text-red-700">
            {formatAmount(totalExpenses)}
          </p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-xs text-blue-600 font-medium mb-1">
            {language === 'ar' ? 'الادخار' : 'Savings'}
          </p>
          <p className="text-sm font-bold text-blue-700">
            {savingsRate}%
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <div className="flex items-end justify-between h-40 mb-4">
          {chartData.map((data, index) => (
            <motion.div
              key={data.month}
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center flex-1 mx-1"
            >
              <div className="flex items-end space-x-1 mb-2 w-full">
                {/* Income Bar */}
                <div className="flex-1 bg-gray-100 rounded-t relative">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${getBarHeight(data.income)}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                    className="bg-green-500 rounded-t transition-all duration-300 hover:bg-green-600"
                    style={{ minHeight: '4px' }}
                  />
                </div>
                {/* Expenses Bar */}
                <div className="flex-1 bg-gray-100 rounded-t relative">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${getBarHeight(data.expenses)}%` }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                    className="bg-red-500 rounded-t transition-all duration-300 hover:bg-red-600"
                    style={{ minHeight: '4px' }}
                  />
                </div>
              </div>
              <span className="text-xs text-gray-600 font-medium">
                {language === 'ar' ? data.monthAr : data.month}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
            <span className="text-gray-600">{language === 'ar' ? 'الدخل' : 'Income'}</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
            <span className="text-gray-600">{language === 'ar' ? 'المصروفات' : 'Expenses'}</span>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center mb-3">
          <TrendingUp className="w-4 h-4 text-blue-600 mr-2" />
          <span className="text-sm font-medium text-gray-900">
            {language === 'ar' ? 'رؤى ذكية' : 'Smart Insights'}
          </span>
        </div>
        <div className="space-y-2">
          <p className="text-xs text-gray-600">
            • {language === 'ar' 
              ? `متوسط الادخار الشهري: ${formatAmount(totalSavings / chartData.length)}`
              : `Average monthly savings: ${formatAmount(totalSavings / chartData.length)}`
            }
          </p>
          <p className="text-xs text-gray-600">
            • {language === 'ar' 
              ? 'أفضل شهر للادخار: ديسمبر'
              : 'Best saving month: December'
            }
          </p>
          <p className="text-xs text-green-600">
            • {language === 'ar' 
              ? 'معدل الادخار جيد! استمر على هذا المنوال'
              : 'Good saving rate! Keep it up'
            }
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default SpendingChart;