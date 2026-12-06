import React, { useState } from 'react';
import { Send, Users, QrCode, History, ArrowLeft, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Transfer: React.FC = () => {
  const { t, language } = useLanguage();
  const { formatAmount, currentCurrency } = useCurrency();
  const [step, setStep] = useState(1);
  const [transferData, setTransferData] = useState({
    recipient: '',
    amount: '',
    note: ''
  });

  const recentRecipients = [
    { id: '1', name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed', phone: '+963912345678', avatar: 'AM' },
    { id: '2', name: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed', phone: '+963987654321', avatar: 'SA' },
    { id: '3', name: language === 'ar' ? 'محمد علي' : 'Mohammed Ali', phone: '+963956789012', avatar: 'MA' },
  ];

  const transferMethods = [
    { 
      icon: Send, 
      title: language === 'ar' ? 'تحويل برقم الجوال' : 'Transfer by Phone', 
      desc: language === 'ar' ? 'أرسل الأموال باستخدام رقم الجوال' : 'Send money using phone number',
      color: 'bg-blue-500'
    },
    { 
      icon: QrCode, 
      title: language === 'ar' ? 'تحويل بكود QR' : 'QR Code Transfer', 
      desc: language === 'ar' ? 'امسح رمز QR للتحويل السريع' : 'Scan QR code for quick transfer',
      color: 'bg-green-500'
    },
    { 
      icon: Users, 
      title: language === 'ar' ? 'تحويل لجهة اتصال' : 'Transfer to Contact', 
      desc: language === 'ar' ? 'اختر من جهات الاتصال المحفوظة' : 'Select from saved contacts',
      color: 'bg-orange-500'
    },
  ];

  const handleTransfer = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Process transfer
      setStep(4);
      setTimeout(() => {
        setStep(1);
        setTransferData({ recipient: '', amount: '', note: '' });
      }, 3000);
    }
  };

  const renderTransferMethods = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-6">{t('moneyTransfer')}</h2>
      
      {transferMethods.map((method, index) => (
        <motion.button
          key={index}
          onClick={() => setStep(2)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left"
        >
          <div className="flex items-center">
            <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center mr-4`}>
              <method.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{method.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{method.desc}</p>
            </div>
          </div>
        </motion.button>
      ))}

      {/* Recent Recipients */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'المرسل إليهم مؤخراً' : 'Recent Recipients'}
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {recentRecipients.map((recipient) => (
            <motion.button
              key={recipient.id}
              onClick={() => {
                setTransferData({ ...transferData, recipient: recipient.phone });
                setStep(2);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-white font-bold text-sm">{recipient.avatar}</span>
              </div>
              <span className="text-sm font-medium text-gray-900 text-center">{recipient.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderTransferForm = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setStep(1)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">{t('transferAmount')}</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('recipientPhone')}
            </label>
            <input
              type="tel"
              value={transferData.recipient}
              onChange={(e) => setTransferData({ ...transferData, recipient: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+963 9XX XXX XXX"
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('amount')} ({currentCurrency.code})
            </label>
            <input
              type="number"
              value={transferData.amount}
              onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-2xl font-bold text-center"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('transferNote')} ({language === 'ar' ? 'اختياري' : 'Optional'})
            </label>
            <textarea
              value={transferData.note}
              onChange={(e) => setTransferData({ ...transferData, note: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder={language === 'ar' ? 'أضف ملاحظة...' : 'Add a note...'}
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">{language === 'ar' ? 'رسوم التحويل' : 'Transfer Fee'}:</span>
            <span className="font-medium">50 {currentCurrency.symbol}</span>
          </div>
          <div className="flex justify-between items-center text-lg font-bold mt-2">
            <span className="text-gray-900">{language === 'ar' ? 'إجمالي المبلغ' : 'Total Amount'}:</span>
            <span className="text-blue-600">
              {transferData.amount ? formatAmount(parseInt(transferData.amount) + 50) : formatAmount(50)}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={handleTransfer}
        disabled={!transferData.recipient || !transferData.amount}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {language === 'ar' ? 'متابعة' : 'Continue'}
      </button>
    </motion.div>
  );

  const renderConfirmation = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setStep(2)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">
          {language === 'ar' ? 'تأكيد التحويل' : 'Confirm Transfer'}
        </h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {language === 'ar' ? 'مراجعة تفاصيل التحويل' : 'Review Transfer Details'}
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600">{language === 'ar' ? 'إلى' : 'To'}:</span>
            <span className="font-medium">{transferData.recipient}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600">{language === 'ar' ? 'المبلغ' : 'Amount'}:</span>
            <span className="font-medium">{formatAmount(parseInt(transferData.amount))}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600">{language === 'ar' ? 'الرسوم' : 'Fee'}:</span>
            <span className="font-medium">50 {currentCurrency.symbol}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
            <span className="text-gray-900 font-semibold">{language === 'ar' ? 'الإجمالي' : 'Total'}:</span>
            <span className="font-bold text-blue-600 text-lg">
              {formatAmount(parseInt(transferData.amount) + 50)}
            </span>
          </div>

          {transferData.note && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600 text-sm">{language === 'ar' ? 'الملاحظة' : 'Note'}:</span>
              <p className="mt-1 text-gray-900">{transferData.note}</p>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleTransfer}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors"
      >
        {language === 'ar' ? 'تأكيد وإرسال' : 'Confirm & Send'}
      </button>
    </motion.div>
  );

  const renderSuccess = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12"
    >
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="w-12 h-12 text-green-600" />
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        {language === 'ar' ? 'تم التحويل بنجاح!' : 'Transfer Successful!'}
      </h2>
      
      <p className="text-gray-600 mb-6">
        {language === 'ar' 
          ? 'تم إرسال المبلغ بنجاح وسيصل خلال دقائق'
          : 'Amount sent successfully and will arrive within minutes'
        }
      </p>
      
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="text-3xl font-bold text-green-600 mb-2">
          {formatAmount(parseInt(transferData.amount))}
        </div>
        <div className="text-gray-600">
          {language === 'ar' ? 'تم إرساله إلى' : 'Sent to'} {transferData.recipient}
        </div>
      </div>

      <Link
        to="/"
        className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
      >
        {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
      </Link>
    </motion.div>
  );

  return (
    <div className="max-w-md mx-auto">
      {step === 1 && renderTransferMethods()}
      {step === 2 && renderTransferForm()}
      {step === 3 && renderConfirmation()}
      {step === 4 && renderSuccess()}
    </div>
  );
};

export default Transfer;