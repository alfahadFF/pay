import React, { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, Calendar, Filter, Download, Target, DollarSign } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';

interface AnalyticsData {
  period: string;
  income: number;
  expenses: number;
  savings: number;
  categories: {
    utilities: number;
    food: number;
    transport: number;
    entertainment: number;
    other: number;
  };
}

const AdvancedAnalytics: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [chartType, setChartType] = useState<'bar' | 'pie' | 'line'>('bar');

  const analyticsData: AnalyticsData[] = [
    {
      period: 'Jan 2025',
      income: 520000,
      expenses: 445000,
      savings: 75000,
      categories: {
        utilities: 125000,
        food: 180000,
        transport: 85000,
        entertainment: 35000,
        other: 20000
      }
    },
    {
      period: 'Dec 2024',
      income: 480000,
      expenses: 420000,
      savings: 60000,
      categories: {
        utilities: 115000,
        food: 165000,
        transport: 80000,
        entertainment: 40000,
        other: 20000
      }
    },
    {
      period: 'Nov 2024',
      income: 465000,
      expenses: 395000,
      savings: 70000,
      categories: {
        utilities: 110000,
        food: 155000,
        transport: 75000,
        entertainment: 35000,
        other: 20000
      }
    }
  ];

  const currentData = analyticsData[0];
  const previousData = analyticsData[1];

  const calculateChange = (current: number, previous: number) => {
    return ((current - previous) / previous) * 100;
  };

  const categoryColors = {
    utilities: '#3B82F6',
    food: '#10B981',
    transport: '#F59E0B',
    entertainment: '#8B5CF6',
    other: '#6B7280'
  };

  const categoryNames = {
    utilities: language === 'ar' ? 'الخدمات الأساسية' : 'Utilities',
    food: language === 'ar' ? 'الطعام' : 'Food',
    transport: language === 'ar' ? 'المواصلات' : 'Transport',
    entertainment: language === 'ar' ? 'الترفيه' : 'Entertainment',
    other: language === 'ar' ? 'أخرى' : 'Other'
  };

  const insights = [
    {
      title: language === 'ar' ? 'أكبر فئة إنفاق' : 'Top Spending Category',
      value: language === 'ar' ? 'الطعام' : 'Food',
      change: '+12%',
      positive: false
    },
    {
      title: language === 'ar' ? 'معدل الادخار' : 'Savings Rate',
      value: '14.4%',
      change: '+2.1%',
      positive: true
    },
    {
      title: language === 'ar' ? 'متوسط المعاملة' : 'Avg Transaction',
      value: formatAmount(8500),
      change: '-5%',
      positive: true
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mr-3">
            <BarChart3 className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'التحليلات المتقدمة' : 'Advanced Analytics'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'رؤى مالية ذكية' : 'Smart Financial Insights'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Download className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2 mb-6">
        {(['week', 'month', 'quarter', 'year'] as const).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              selectedPeriod === period 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {period === 'week' ? (language === 'ar' ? 'أسبوع' : 'Week') :
             period === 'month' ? (language === 'ar' ? 'شهر' : 'Month') :
             period === 'quarter' ? (language === 'ar' ? 'ربع' : 'Quarter') :
             (language === 'ar' ? 'سنة' : 'Year')}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <p className="text-xs text-green-600 font-medium mb-1">
            {language === 'ar' ? 'الدخل' : 'Income'}
          </p>
          <p className="text-sm font-bold text-green-700">
            {formatAmount(currentData.income)}
          </p>
          <div className="flex items-center justify-center mt-1">
            <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
            <span className="text-xs text-green-600">
              +{calculateChange(currentData.income, previousData.income).toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <p className="text-xs text-red-600 font-medium mb-1">
            {language === 'ar' ? 'المصروفات' : 'Expenses'}
          </p>
          <p className="text-sm font-bold text-red-700">
            {formatAmount(currentData.expenses)}
          </p>
          <div className="flex items-center justify-center mt-1">
            <TrendingUp className="w-3 h-3 text-red-500 mr-1" />
            <span className="text-xs text-red-600">
              +{calculateChange(currentData.expenses, previousData.expenses).toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-xs text-blue-600 font-medium mb-1">
            {language === 'ar' ? 'الادخار' : 'Savings'}
          </p>
          <p className="text-sm font-bold text-blue-700">
            {formatAmount(currentData.savings)}
          </p>
          <div className="flex items-center justify-center mt-1">
            <TrendingUp className="w-3 h-3 text-blue-500 mr-1" />
            <span className="text-xs text-blue-600">
              +{calculateChange(currentData.savings, previousData.savings).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">
          {language === 'ar' ? 'تفصيل الإنفاق' : 'Spending Breakdown'}
        </h4>
        <div className="space-y-2">
          {Object.entries(currentData.categories).map(([category, amount]) => {
            const percentage = (amount / currentData.expenses) * 100;
            return (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center flex-1">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: categoryColors[category as keyof typeof categoryColors] }}
                  />
                  <span className="text-sm text-gray-700">
                    {categoryNames[category as keyof typeof categoryNames]}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-900">
                    {formatAmount(amount)}
                  </span>
                  <span className="text-xs text-gray-500 w-12 text-right">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smart Insights */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 flex items-center">
          <Target className="w-4 h-4 mr-2 text-purple-600" />
          {language === 'ar' ? 'رؤى ذكية' : 'Smart Insights'}
        </h4>
        
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <span className="text-sm text-gray-700">{insight.title}</span>
            <div className="flex items-center space-x-2">
              <span className="font-medium text-gray-900">{insight.value}</span>
              <span className={`text-xs font-medium ${
                insight.positive ? 'text-green-600' : 'text-red-600'
              }`}>
                {insight.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Export Options */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex space-x-3">
          <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center">
            <Download className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'تصدير PDF' : 'Export PDF'}
          </button>
          <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
            <Calendar className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'تقرير مخصص' : 'Custom Report'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AdvancedAnalytics;