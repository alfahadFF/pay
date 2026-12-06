import React, { useState } from 'react';
import { Users, Plus, DollarSign, Calendar, Check, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion, AnimatePresence } from 'framer-motion';

interface GroupMember {
  id: string;
  name: string;
  phone: string;
  amount: number;
  paid: boolean;
  avatar: string;
}

interface GroupPayment {
  id: string;
  title: string;
  description: string;
  totalAmount: number;
  members: GroupMember[];
  createdBy: string;
  dueDate: string;
  status: 'active' | 'completed' | 'cancelled';
}

const GroupPayment: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPayment, setNewPayment] = useState({
    title: '',
    description: '',
    totalAmount: '',
    dueDate: ''
  });

  const groupPayments: GroupPayment[] = [
    {
      id: '1',
      title: language === 'ar' ? 'عشاء الأصدقاء' : 'Friends Dinner',
      description: language === 'ar' ? 'مطعم الشام - أمس' : 'Al-Sham Restaurant - Yesterday',
      totalAmount: 25000,
      members: [
        { id: '1', name: language === 'ar' ? 'أحمد' : 'Ahmed', phone: '+963912345678', amount: 8500, paid: true, avatar: 'A' },
        { id: '2', name: language === 'ar' ? 'سارة' : 'Sara', phone: '+963987654321', amount: 8500, paid: false, avatar: 'S' },
        { id: '3', name: language === 'ar' ? 'محمد' : 'Mohammed', phone: '+963956789012', amount: 8000, paid: true, avatar: 'M' }
      ],
      createdBy: 'أحمد',
      dueDate: '2025-01-20',
      status: 'active'
    },
    {
      id: '2',
      title: language === 'ar' ? 'هدية زواج' : 'Wedding Gift',
      description: language === 'ar' ? 'هدية جماعية لخالد' : 'Group gift for Khaled',
      totalAmount: 50000,
      members: [
        { id: '1', name: language === 'ar' ? 'أحمد' : 'Ahmed', phone: '+963912345678', amount: 12500, paid: true, avatar: 'A' },
        { id: '2', name: language === 'ar' ? 'سارة' : 'Sara', phone: '+963987654321', amount: 12500, paid: true, avatar: 'S' },
        { id: '3', name: language === 'ar' ? 'محمد' : 'Mohammed', phone: '+963956789012', amount: 12500, paid: true, avatar: 'M' },
        { id: '4', name: language === 'ar' ? 'فاطمة' : 'Fatima', phone: '+963945678901', amount: 12500, paid: true, avatar: 'F' }
      ],
      createdBy: 'سارة',
      dueDate: '2025-01-18',
      status: 'completed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return language === 'ar' ? 'نشط' : 'Active';
      case 'completed': return language === 'ar' ? 'مكتمل' : 'Completed';
      case 'cancelled': return language === 'ar' ? 'ملغي' : 'Cancelled';
      default: return status;
    }
  };

  const calculateProgress = (members: GroupMember[]) => {
    const paidMembers = members.filter(m => m.paid).length;
    return (paidMembers / members.length) * 100;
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
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mr-3">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'المدفوعات الجماعية' : 'Group Payments'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'شارك التكاليف مع الأصدقاء' : 'Split costs with friends'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Create Form */}
      <AnimatePresence>
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900">
                {language === 'ar' ? 'إنشاء دفعة جماعية جديدة' : 'Create New Group Payment'}
              </h4>
              <button
                onClick={() => setShowCreateForm(false)}
                className="p-1 hover:bg-purple-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            <div className="space-y-3">
              <input
                type="text"
                placeholder={language === 'ar' ? 'عنوان الدفعة' : 'Payment title'}
                value={newPayment.title}
                onChange={(e) => setNewPayment({ ...newPayment, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
              <input
                type="number"
                placeholder={language === 'ar' ? 'المبلغ الإجمالي' : 'Total amount'}
                value={newPayment.totalAmount}
                onChange={(e) => setNewPayment({ ...newPayment, totalAmount: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
              <div className="flex space-x-2">
                <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                  {language === 'ar' ? 'إنشاء' : 'Create'}
                </button>
                <button 
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Group Payments List */}
      <div className="space-y-4">
        {groupPayments.map((payment, index) => (
          <motion.div
            key={payment.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-medium text-gray-900">{payment.title}</h4>
                <p className="text-sm text-gray-600">{payment.description}</p>
              </div>
              <div className="text-right">
                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(payment.status)}`}>
                  {getStatusText(payment.status)}
                </span>
                <p className="text-sm font-bold text-gray-900 mt-1">
                  {formatAmount(payment.totalAmount)}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-600">
                  {language === 'ar' ? 'التقدم' : 'Progress'}
                </span>
                <span className="text-xs text-gray-600">
                  {payment.members.filter(m => m.paid).length}/{payment.members.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${calculateProgress(payment.members)}%` }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-purple-500 h-2 rounded-full"
                />
              </div>
            </div>

            {/* Members */}
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {payment.members.slice(0, 4).map((member) => (
                  <div
                    key={member.id}
                    className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold ${
                      member.paid ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {member.avatar}
                  </div>
                ))}
                {payment.members.length > 4 && (
                  <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-xs text-gray-600">+{payment.members.length - 4}</span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-500">{payment.dueDate}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default GroupPayment;