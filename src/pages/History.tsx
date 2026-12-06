import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft, CreditCard, Filter, Search, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';

const History: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const transactions = [
    { id: '1', type: 'send', amount: 25, recipient: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed', date: '2025-01-15', time: '14:30', status: 'completed' },
    { id: '2', type: 'bill', amount: 12, recipient: language === 'ar' ? 'فاتورة الكهرباء' : 'Electricity Bill', date: '2025-01-14', time: '10:15', status: 'completed' },
    { id: '3', type: 'receive', amount: 50, recipient: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed', date: '2025-01-13', time: '16:45', status: 'completed' },
    { id: '4', type: 'withdraw', amount: 8, recipient: language === 'ar' ? 'سحب نقدي' : 'Cash Withdrawal', date: '2025-01-12', time: '09:20', status: 'pending' },
    { id: '5', type: 'send', amount: 15, recipient: language === 'ar' ? 'محمد علي' : 'Mohammed Ali', date: '2025-01-11', time: '18:30', status: 'completed' },
    { id: '6', type: 'bill', amount: 8, recipient: language === 'ar' ? 'فاتورة الإنترنت' : 'Internet Bill', date: '2025-01-10', time: '12:00', status: 'completed' },
    { id: '7', type: 'receive', amount: 32, recipient: language === 'ar' ? 'فاطمة حسن' : 'Fatima Hassan', date: '2025-01-09', time: '11:15', status: 'completed' },
    { id: '8', type: 'send', amount: 9.5, recipient: language === 'ar' ? 'خالد أحمد' : 'Khaled Ahmed', date: '2025-01-08', time: '15:45', status: 'failed' },
  ];

  const filterOptions = [
    { id: 'all', label: language === 'ar' ? 'الكل' : 'All' },
    { id: 'send', label: language === 'ar' ? 'إرسال' : 'Send' },
    { id: 'receive', label: language === 'ar' ? 'استقبال' : 'Receive' },
    { id: 'bill', label: language === 'ar' ? 'فواتير' : 'Bills' },
    { id: 'withdraw', label: language === 'ar' ? 'سحب' : 'Withdraw' },
  ];

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'send': return <ArrowUpRight className="w-5 h-5 text-red-500" />;
      case 'receive': return <ArrowDownLeft className="w-5 h-5 text-green-500" />;
      case 'bill': return <CreditCard className="w-5 h-5 text-blue-500" />;
      case 'withdraw': return <ArrowUpRight className="w-5 h-5 text-orange-500" />;
      default: return <ArrowUpRight className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'send': return 'text-red-600';
      case 'receive': return 'text-green-600';
      case 'bill': return 'text-blue-600';
      case 'withdraw': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return language === 'ar' ? 'مكتملة' : 'Completed';
      case 'pending': return language === 'ar' ? 'معلقة' : 'Pending';
      case 'failed': return language === 'ar' ? 'فاشلة' : 'Failed';
      default: return status;
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesFilter = selectedFilter === 'all' || transaction.type === selectedFilter;
    const matchesSearch = transaction.recipient.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-md mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">
          {language === 'ar' ? 'سجل المعاملات' : 'Transaction History'}
        </h1>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={language === 'ar' ? 'البحث في المعاملات...' : 'Search transactions...'}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2 mb-6">
          {filterOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedFilter(option.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === option.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'إجمالي الإرسال' : 'Total Sent'}
              </p>
              <p className="text-lg font-bold text-red-600">{formatAmount(57.5)}</p>
            </div>
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'إجمالي الاستقبال' : 'Total Received'}
              </p>
              <p className="text-lg font-bold text-green-600">{formatAmount(82)}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Transactions List */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction, index) => (
              <motion.div 
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{transaction.recipient}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">{transaction.date}</p>
                        <span className="text-xs text-gray-400">•</span>
                        <p className="text-xs text-gray-500">{transaction.time}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-sm ${getTransactionColor(transaction.type)}`}>
                      {transaction.type === 'receive' ? '+' : '-'}{formatAmount(transaction.amount)}
                    </p>
                    <div className="flex items-center justify-end mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(transaction.status)}`}>
                        {getStatusText(transaction.status)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">
                {language === 'ar' ? 'لا توجد معاملات مطابقة' : 'No matching transactions'}
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Export Button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center">
          <Calendar className="w-5 h-5 mr-2" />
          {language === 'ar' ? 'تصدير كشف حساب' : 'Export Statement'}
        </button>
      </motion.div>
    </div>
  );
};

export default History;