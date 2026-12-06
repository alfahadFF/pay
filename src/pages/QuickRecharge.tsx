import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Gamepad2, CreditCard, Smartphone, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const QuickRecharge: React.FC = () => {
  const { language } = useLanguage();
  const { formatAmount, currentCurrency } = useCurrency();
  const [searchParams] = useSearchParams();
  
  // تحديد الخدمة من URL parameters
  const serviceFromUrl = searchParams.get('service');
  
  const [activeService, setActiveService] = useState('');
  const [step, setStep] = useState(serviceFromUrl ? 2 : 1);
  const [rechargeData, setRechargeData] = useState({
    serviceType: '',
    category: '',
    value: '',
    phoneOrId: '',
    depositType: ''
  });

  // تعيين الخدمة النشطة من URL
  React.useEffect(() => {
    if (serviceFromUrl && ['digital_vouchers', 'e_wallets', 'phone_cards'].includes(serviceFromUrl)) {
      setActiveService(serviceFromUrl);
      setRechargeData({ ...rechargeData, serviceType: serviceFromUrl });
    }
  }, [serviceFromUrl]);

  const services = [
    {
      id: 'digital_vouchers',
      icon: Gamepad2,
      title: language === 'ar' ? 'القسائم الإلكترونية' : 'Digital Vouchers',
      desc: language === 'ar' ? 'شحن الألعاب والاشتراكات' : 'Games & Subscriptions',
      color: 'bg-purple-500'
    },
    {
      id: 'e_wallets',
      icon: CreditCard,
      title: language === 'ar' ? 'المحافظ الإلكترونية' : 'E-Wallets',
      desc: language === 'ar' ? 'مزودي خدمات الدفع' : 'Payment Service Providers',
      color: 'bg-blue-500'
    },
    {
      id: 'phone_cards',
      icon: Smartphone,
      title: language === 'ar' ? 'بطاقات الهاتف' : 'Phone Cards',
      desc: language === 'ar' ? 'شحن رصيد الجوال' : 'Mobile Credit Recharge',
      color: 'bg-green-500'
    }
  ];

  const digitalVouchers = {
    games: [
      { id: 'pubg', name: 'PUBG Mobile', values: [60, 325, 660, 1800, 3850] },
      { id: 'fortnite', name: 'Fortnite', values: [10, 25, 50, 100] },
      { id: 'cod', name: 'Call of Duty', values: [10, 20, 50, 100] },
      { id: 'freefire', name: 'Free Fire', values: [100, 310, 520, 1060] }
    ],
    subscriptions: [
      { id: 'netflix', name: 'Netflix', values: [15, 30, 60] },
      { id: 'spotify', name: 'Spotify', values: [10, 30, 60] },
      { id: 'youtube', name: 'YouTube Premium', values: [12, 36, 72] },
      { id: 'disney', name: 'Disney+', values: [8, 24, 48] }
    ],
    stores: [
      { id: 'googleplay', name: 'Google Play', values: [10, 25, 50, 100] },
      { id: 'appstore', name: 'App Store', values: [10, 25, 50, 100] },
      { id: 'amazon', name: 'Amazon', values: [25, 50, 100, 200] },
      { id: 'steam', name: 'Steam', values: [20, 50, 100] }
    ],
    gaming: [
      { id: 'xbox', name: 'Xbox Live', values: [10, 25, 50] },
      { id: 'playstation', name: 'PlayStation', values: [10, 25, 50] },
      { id: 'nintendo', name: 'Nintendo eShop', values: [10, 20, 50] }
    ]
  };

  const eWallets = [
    { id: 'paypal', name: 'PayPal' },
    { id: 'skrill', name: 'Skrill' },
    { id: 'neteller', name: 'Neteller' },
    { id: 'perfectmoney', name: 'Perfect Money' },
    { id: 'webmoney', name: 'WebMoney' },
    { id: 'payeer', name: 'Payeer' }
  ];

  const depositTypes = [
    { id: 'personal', name: language === 'ar' ? 'إيداع شخصي' : 'Personal Deposit' },
    { id: 'bill_payment', name: language === 'ar' ? 'دفع فاتورة' : 'Bill Payment' },
    { id: 'business', name: language === 'ar' ? 'إيداع شركات' : 'Business Deposit' },
    { id: 'other', name: language === 'ar' ? 'أخرى' : 'Other' }
  ];

  const phoneProviders = [
    { id: 'syriatel', name: 'Syriatel' },
    { id: 'mtn', name: 'MTN Syria' },
    { id: 'zain', name: 'Zain' },
    { id: 'orange', name: 'Orange' }
  ];

  const phoneServices = [
    { id: 'prepaid', name: language === 'ar' ? 'مدفوع مسبقاً' : 'Prepaid' },
    { id: 'postpaid', name: language === 'ar' ? 'فاتورة' : 'Postpaid' },
    { id: 'internet', name: language === 'ar' ? 'إنترنت' : 'Internet' }
  ];

  const phoneCardTypes = [
    { id: 'scratch', name: language === 'ar' ? 'بطاقة خدش' : 'Scratch Card' },
    { id: 'digital', name: language === 'ar' ? 'رقمية' : 'Digital' },
    { id: 'direct', name: language === 'ar' ? 'شحن مباشر' : 'Direct Recharge' }
  ];

  const phoneCardValues = [500, 1000, 2000, 5000, 10000, 20000];

  const handleServiceSelect = (serviceId: string) => {
    setActiveService(serviceId);
    setStep(2);
    setRechargeData({ ...rechargeData, serviceType: serviceId });
  };

  const handleRecharge = () => {
    setStep(3);
    setTimeout(() => {
      setStep(1);
      setActiveService('');
      setRechargeData({
        serviceType: '',
        category: '',
        value: '',
        phoneOrId: '',
        depositType: ''
      });
    }, 3000);
  };

  const renderServiceSelection = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        {language === 'ar' ? 'الشحن السريع' : 'Quick Recharge'}
      </h2>
      
      {services.map((service) => (
        <motion.button
          key={service.id}
          onClick={() => handleServiceSelect(service.id)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left"
        >
          <div className="flex items-center">
            <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mr-4`}>
              <service.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{service.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{service.desc}</p>
            </div>
          </div>
        </motion.button>
      ))}
    </motion.div>
  );

  const renderDigitalVouchersForm = () => (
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
        <h2 className="text-xl font-bold text-gray-900">
          {language === 'ar' ? 'القسائم الإلكترونية' : 'Digital Vouchers'}
        </h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'نوع القسيمة' : 'Voucher Type'}
            </label>
            <select
              value={rechargeData.category}
              onChange={(e) => setRechargeData({ ...rechargeData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{language === 'ar' ? 'اختر النوع' : 'Select Type'}</option>
              <optgroup label={language === 'ar' ? 'الألعاب' : 'Games'}>
                {digitalVouchers.games.map(game => (
                  <option key={game.id} value={game.id}>{game.name}</option>
                ))}
              </optgroup>
              <optgroup label={language === 'ar' ? 'الاشتراكات' : 'Subscriptions'}>
                {digitalVouchers.subscriptions.map(sub => (
                  <option key={sub.id} value={sub.id}>{sub.name}</option>
                ))}
              </optgroup>
              <optgroup label={language === 'ar' ? 'المتاجر' : 'Stores'}>
                {digitalVouchers.stores.map(store => (
                  <option key={store.id} value={store.id}>{store.name}</option>
                ))}
              </optgroup>
              <optgroup label={language === 'ar' ? 'منصات الألعاب' : 'Gaming Platforms'}>
                {digitalVouchers.gaming.map(platform => (
                  <option key={platform.id} value={platform.id}>{platform.name}</option>
                ))}
              </optgroup>
            </select>
          </div>

          {rechargeData.category && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'القيمة' : 'Value'} ({currentCurrency.symbol})
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(() => {
                  const selectedItem = [
                    ...digitalVouchers.games,
                    ...digitalVouchers.subscriptions,
                    ...digitalVouchers.stores,
                    ...digitalVouchers.gaming
                  ].find(item => item.id === rechargeData.category);
                  
                  return selectedItem?.values.map(value => (
                    <button
                      key={value}
                      onClick={() => setRechargeData({ ...rechargeData, value: value.toString() })}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        rechargeData.value === value.toString()
                          ? 'border-blue-600 bg-blue-50 text-blue-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {formatAmount(value)}
                    </button>
                  ));
                })()}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'رقم الهاتف أو معرف اللعبة' : 'Phone Number or Game ID'}
            </label>
            <input
              type="text"
              value={rechargeData.phoneOrId}
              onChange={(e) => setRechargeData({ ...rechargeData, phoneOrId: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={language === 'ar' ? 'أدخل الرقم أو المعرف' : 'Enter number or ID'}
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleRecharge}
        disabled={!rechargeData.category || !rechargeData.value || !rechargeData.phoneOrId}
        className="w-full bg-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {language === 'ar' ? 'شحن الآن' : 'Recharge Now'}
      </button>
    </motion.div>
  );

  const renderEWalletsForm = () => (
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
        <h2 className="text-xl font-bold text-gray-900">
          {language === 'ar' ? 'المحافظ الإلكترونية' : 'E-Wallets'}
        </h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'مزود الخدمة' : 'Service Provider'}
            </label>
            <select
              value={rechargeData.category}
              onChange={(e) => setRechargeData({ ...rechargeData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{language === 'ar' ? 'اختر المزود' : 'Select Provider'}</option>
              {eWallets.map(wallet => (
                <option key={wallet.id} value={wallet.id}>{wallet.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'نوع الإيداع' : 'Deposit Type'}
            </label>
            <select
              value={rechargeData.depositType}
              onChange={(e) => setRechargeData({ ...rechargeData, depositType: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{language === 'ar' ? 'اختر النوع' : 'Select Type'}</option>
              {depositTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
            </label>
            <input
              type="tel"
              value={rechargeData.phoneOrId}
              onChange={(e) => setRechargeData({ ...rechargeData, phoneOrId: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+963 9XX XXX XXX"
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'المبلغ' : 'Amount'} ({currentCurrency.symbol})
            </label>
            <input
              type="number"
              value={rechargeData.value}
              onChange={(e) => setRechargeData({ ...rechargeData, value: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-2xl font-bold text-center"
              placeholder="0"
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleRecharge}
        disabled={!rechargeData.category || !rechargeData.depositType || !rechargeData.phoneOrId || !rechargeData.value}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {language === 'ar' ? 'إيداع الآن' : 'Deposit Now'}
      </button>
    </motion.div>
  );

  const renderPhoneCardsForm = () => (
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
        <h2 className="text-xl font-bold text-gray-900">
          {language === 'ar' ? 'بطاقات الهاتف' : 'Phone Cards'}
        </h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'مزود الخدمة' : 'Service Provider'}
            </label>
            <select
              value={rechargeData.category}
              onChange={(e) => setRechargeData({ ...rechargeData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{language === 'ar' ? 'اختر المزود' : 'Select Provider'}</option>
              {phoneProviders.map(provider => (
                <option key={provider.id} value={provider.id}>{provider.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'نوع الخدمة' : 'Service Type'}
            </label>
            <select
              value={rechargeData.depositType}
              onChange={(e) => setRechargeData({ ...rechargeData, depositType: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{language === 'ar' ? 'اختر النوع' : 'Select Type'}</option>
              {phoneServices.map(service => (
                <option key={service.id} value={service.id}>{service.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'نوع البطاقة' : 'Card Type'}
            </label>
            <div className="grid grid-cols-1 gap-2">
              {phoneCardTypes.map(type => (
                <button
                  key={type.id}
                  onClick={() => setRechargeData({ ...rechargeData, serviceType: type.id })}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    rechargeData.serviceType === type.id
                      ? 'border-green-600 bg-green-50 text-green-600'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'فئة البطاقة' : 'Card Value'} (SYP)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {phoneCardValues.map(value => (
                <button
                  key={value}
                  onClick={() => setRechargeData({ ...rechargeData, value: value.toString() })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    rechargeData.value === value.toString()
                      ? 'border-green-600 bg-green-50 text-green-600'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {value.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
            </label>
            <input
              type="tel"
              value={rechargeData.phoneOrId}
              onChange={(e) => setRechargeData({ ...rechargeData, phoneOrId: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+963 9XX XXX XXX"
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleRecharge}
        disabled={!rechargeData.category || !rechargeData.depositType || !rechargeData.serviceType || !rechargeData.value || !rechargeData.phoneOrId}
        className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {language === 'ar' ? 'شحن الآن' : 'Recharge Now'}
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
        {language === 'ar' ? 'تم الشحن بنجاح!' : 'Recharge Successful!'}
      </h2>
      
      <p className="text-gray-600 mb-6">
        {language === 'ar' 
          ? 'تم تنفيذ العملية بنجاح وسيتم التفعيل خلال دقائق'
          : 'Operation completed successfully and will be activated within minutes'
        }
      </p>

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
      {step === 1 && renderServiceSelection()}
      {step === 2 && (
        <>
          {activeService === 'digital_vouchers' && renderDigitalVouchersForm()}
          {activeService === 'e_wallets' && renderEWalletsForm()}
          {activeService === 'phone_cards' && renderPhoneCardsForm()}
        </>
      )}
      {step === 3 && renderSuccess()}
    </div>
  );
};

export default QuickRecharge;