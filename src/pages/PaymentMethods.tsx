import React, { useState } from 'react';
import { Plus, CreditCard, Building, DollarSign, Edit3, Trash2, Check, X, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank' | 'app_card';
  name: string;
  details: string;
  isDefault: boolean;
  balance?: number;
  expiryDate?: string;
  lastFour?: string;
}

const PaymentMethods: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedType, setSelectedType] = useState<'card' | 'paypal' | 'bank' | 'app_card'>('card');
  const [showBalance, setShowBalance] = useState<{ [key: string]: boolean }>({});
  const [editingMethod, setEditingMethod] = useState<string | null>(null);
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      name: language === 'ar' ? 'بطاقة فيزا الرئيسية' : 'Main Visa Card',
      details: '**** **** **** 1234',
      isDefault: true,
      expiryDate: '12/26',
      lastFour: '1234'
    },
    {
      id: '2',
      type: 'paypal',
      name: 'PayPal',
      details: 'ahmed@example.com',
      isDefault: false,
      balance: 150.50
    },
    {
      id: '3',
      type: 'bank',
      name: language === 'ar' ? 'البنك التجاري السوري' : 'Commercial Bank of Syria',
      details: 'Account: ****5678',
      isDefault: false,
      balance: 2500.00
    },
    {
      id: '4',
      type: 'app_card',
      name: language === 'ar' ? 'بطاقة شحن سوريا باي' : 'Syria Pay Card',
      details: 'SP-****-7841',
      isDefault: false,
      balance: 500.00
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    email: '',
    accountNumber: '',
    bankName: '',
    cardCode: '',
    amount: ''
  });

  const paymentTypeOptions = [
    {
      type: 'card' as const,
      icon: CreditCard,
      title: language === 'ar' ? 'بطاقة ائتمان/خصم' : 'Credit/Debit Card',
      desc: language === 'ar' ? 'فيزا، ماستركارد، أمريكان إكسبريس' : 'Visa, Mastercard, American Express',
      color: 'bg-blue-500'
    },
    {
      type: 'paypal' as const,
      icon: DollarSign,
      title: 'PayPal',
      desc: language === 'ar' ? 'حساب باي بال' : 'PayPal Account',
      color: 'bg-yellow-500'
    },
    {
      type: 'bank' as const,
      icon: Building,
      title: language === 'ar' ? 'حساب بنكي' : 'Bank Account',
      desc: language === 'ar' ? 'حساب بنكي محلي' : 'Local Bank Account',
      color: 'bg-green-500'
    },
    {
      type: 'app_card' as const,
      icon: Plus,
      title: language === 'ar' ? 'بطاقة شحن التطبيق' : 'App Recharge Card',
      desc: language === 'ar' ? 'بطاقة شحن سوريا باي' : 'Syria Pay Recharge Card',
      color: 'bg-purple-500'
    }
  ];

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card': return CreditCard;
      case 'paypal': return DollarSign;
      case 'bank': return Building;
      case 'app_card': return Plus;
      default: return CreditCard;
    }
  };

  const getPaymentColor = (type: string) => {
    switch (type) {
      case 'card': return 'bg-blue-500';
      case 'paypal': return 'bg-yellow-500';
      case 'bank': return 'bg-green-500';
      case 'app_card': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const toggleBalanceVisibility = (id: string) => {
    setShowBalance(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAddPaymentMethod = () => {
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: selectedType,
      name: formData.name,
      details: selectedType === 'card' ? `**** **** **** ${formData.cardNumber.slice(-4)}` :
               selectedType === 'paypal' ? formData.email :
               selectedType === 'bank' ? `Account: ****${formData.accountNumber.slice(-4)}` :
               `SP-****-${formData.cardCode.slice(-4)}`,
      isDefault: paymentMethods.length === 0,
      ...(selectedType === 'card' && { 
        expiryDate: formData.expiryDate,
        lastFour: formData.cardNumber.slice(-4)
      }),
      ...(selectedType !== 'card' && { 
        balance: selectedType === 'app_card' ? parseFloat(formData.amount) : 0 
      })
    };

    setPaymentMethods([...paymentMethods, newMethod]);
    setShowAddForm(false);
    setFormData({
      name: '', cardNumber: '', expiryDate: '', cvv: '', email: '', 
      accountNumber: '', bankName: '', cardCode: '', amount: ''
    });
  };

  const setAsDefault = (id: string) => {
    setPaymentMethods(methods =>
      methods.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
  };

  const removePaymentMethod = (id: string) => {
    setPaymentMethods(methods => methods.filter(method => method.id !== id));
  };

  const startEditing = (id: string) => {
    const method = paymentMethods.find(m => m.id === id);
    if (method) {
      setEditingMethod(id);
      setSelectedType(method.type);
      setFormData({
        name: method.name,
        cardNumber: method.lastFour ? `****-****-****-${method.lastFour}` : '',
        expiryDate: method.expiryDate || '',
        cvv: '',
        email: method.type === 'paypal' ? method.details : '',
        accountNumber: method.type === 'bank' ? method.details.replace('Account: ****', '') : '',
        bankName: method.type === 'bank' ? method.name : '',
        cardCode: method.type === 'app_card' ? method.details.replace('SP-****-', '') : '',
        amount: method.balance?.toString() || ''
      });
      setShowAddForm(true);
    }
  };

  const saveEdit = () => {
    if (editingMethod) {
      setPaymentMethods(methods =>
        methods.map(method => {
          if (method.id === editingMethod) {
            return {
              ...method,
              name: formData.name,
              details: selectedType === 'card' ? `**** **** **** ${formData.cardNumber.slice(-4)}` :
                       selectedType === 'paypal' ? formData.email :
                       selectedType === 'bank' ? `Account: ****${formData.accountNumber.slice(-4)}` :
                       `SP-****-${formData.cardCode.slice(-4)}`,
              ...(selectedType === 'card' && { 
                expiryDate: formData.expiryDate,
                lastFour: formData.cardNumber.slice(-4)
              }),
              ...(selectedType !== 'card' && { 
                balance: selectedType === 'app_card' ? parseFloat(formData.amount) || method.balance : method.balance
              })
            };
          }
          return method;
        })
      );
      setEditingMethod(null);
      setShowAddForm(false);
      setFormData({
        name: '', cardNumber: '', expiryDate: '', cvv: '', email: '', 
        accountNumber: '', bankName: '', cardCode: '', amount: ''
      });
    }
  };

  const renderAddForm = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {editingMethod 
            ? (language === 'ar' ? 'تعديل طريقة الدفع' : 'Edit Payment Method')
            : (language === 'ar' ? 'إضافة طريقة دفع جديدة' : 'Add New Payment Method')
          }
        </h3>
        <button
          onClick={() => {
            setShowAddForm(false);
            setEditingMethod(null);
            setFormData({
              name: '', cardNumber: '', expiryDate: '', cvv: '', email: '', 
              accountNumber: '', bankName: '', cardCode: '', amount: ''
            });
          }}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Payment Type Selection */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">
          {language === 'ar' ? 'نوع طريقة الدفع' : 'Payment Method Type'}
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {paymentTypeOptions.map((option) => (
            <button
              key={option.type}
              onClick={() => setSelectedType(option.type)}
              className={`p-3 rounded-lg border-2 transition-all text-left ${
                selectedType === option.type
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center mb-2">
                <div className={`w-8 h-8 ${option.color} rounded-lg flex items-center justify-center mr-3`}>
                  <option.icon className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-gray-900 text-sm">{option.title}</span>
              </div>
              <p className="text-xs text-gray-600">{option.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'ar' ? 'اسم طريقة الدفع' : 'Payment Method Name'}
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder={language === 'ar' ? 'مثال: بطاقتي الرئيسية' : 'e.g., My Main Card'}
          />
        </div>

        {selectedType === 'card' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'رقم البطاقة' : 'Card Number'}
              </label>
              <input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ar' ? 'تاريخ الانتهاء' : 'Expiry Date'}
                </label>
                <input
                  type="text"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                <input
                  type="text"
                  value={formData.cvv}
                  onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>
          </>
        )}

        {selectedType === 'paypal' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="example@email.com"
            />
          </div>
        )}

        {selectedType === 'bank' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'اسم البنك' : 'Bank Name'}
              </label>
              <input
                type="text"
                value={formData.bankName}
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={language === 'ar' ? 'البنك التجاري السوري' : 'Commercial Bank of Syria'}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'رقم الحساب' : 'Account Number'}
              </label>
              <input
                type="text"
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="1234567890"
              />
            </div>
          </>
        )}

        {selectedType === 'app_card' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'رمز البطاقة' : 'Card Code'}
              </label>
              <input
                type="text"
                value={formData.cardCode}
                onChange={(e) => setFormData({ ...formData, cardCode: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="SP-XXXX-XXXX-XXXX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'قيمة البطاقة' : 'Card Value'}
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="100"
              />
            </div>
          </>
        )}
      </div>

      <div className="flex space-x-3 mt-6">
        <button
          onClick={editingMethod ? saveEdit : handleAddPaymentMethod}
          disabled={!formData.name}
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {editingMethod 
            ? (language === 'ar' ? 'حفظ التعديل' : 'Save Changes')
            : (language === 'ar' ? 'إضافة' : 'Add')
          }
        </button>
        <button
          onClick={() => {
            setShowAddForm(false);
            setEditingMethod(null);
            setFormData({
              name: '', cardNumber: '', expiryDate: '', cvv: '', email: '', 
              accountNumber: '', bankName: '', cardCode: '', amount: ''
            });
          }}
          className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          {language === 'ar' ? 'إلغاء' : 'Cancel'}
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center mb-6">
        <Link
          to="/profile"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          {language === 'ar' ? 'طرق الدفع' : 'Payment Methods'}
        </h1>
      </div>

      {/* Add Payment Method Button */}
      {!showAddForm && (
        <motion.button
          onClick={() => setShowAddForm(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors mb-6 flex items-center justify-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          {language === 'ar' ? 'إضافة طريقة دفع جديدة' : 'Add New Payment Method'}
        </motion.button>
      )}

      {/* Add Form */}
      <AnimatePresence>
        {showAddForm && renderAddForm()}
      </AnimatePresence>

      {/* Payment Methods List */}
      <div className="space-y-4">
        {paymentMethods.map((method, index) => {
          const IconComponent = getPaymentIcon(method.type);
          return (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-xl p-4 shadow-sm border-2 transition-all ${
                method.isDefault ? 'border-blue-600 bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className={`w-12 h-12 ${getPaymentColor(method.type)} rounded-xl flex items-center justify-center mr-4`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{method.name}</h3>
                    <p className="text-sm text-gray-600">{method.details}</p>
                    {method.expiryDate && (
                      <p className="text-xs text-gray-500">
                        {language === 'ar' ? 'ينتهي في' : 'Expires'} {method.expiryDate}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {method.balance !== undefined && (
                    <button
                      onClick={() => toggleBalanceVisibility(method.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      {showBalance[method.id] ? 
                        <EyeOff className="w-4 h-4 text-gray-600" /> : 
                        <Eye className="w-4 h-4 text-gray-600" />
                      }
                    </button>
                  )}
                  <button
                    onClick={() => removePaymentMethod(method.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>

              {method.balance !== undefined && (
                <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {language === 'ar' ? 'الرصيد المتاح' : 'Available Balance'}:
                    </span>
                    <span className="font-bold text-gray-900">
                      {showBalance[method.id] ? formatAmount(method.balance) : '••••••'}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                {method.isDefault ? (
                  <div className="flex items-center text-blue-600">
                    <Check className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">
                      {language === 'ar' ? 'الطريقة الافتراضية' : 'Default Method'}
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => setAsDefault(method.id)}
                    className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
                  >
                    {language === 'ar' ? 'جعلها افتراضية' : 'Set as Default'}
                  </button>
                )}
                
                <button 
                  onClick={() => startEditing(method.id)}
                  className="text-gray-600 text-sm hover:text-gray-700 transition-colors flex items-center"
                >
                  <Edit3 className="w-4 h-4 mr-1" />
                  {language === 'ar' ? 'تعديل' : 'Edit'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {paymentMethods.length === 0 && !showAddForm && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-4">
            {language === 'ar' ? 'لا توجد طرق دفع مضافة' : 'No payment methods added'}
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {language === 'ar' ? 'إضافة طريقة دفع' : 'Add Payment Method'}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentMethods;