import React, { useState } from 'react';
import { Zap, Droplets, Wifi, Smartphone, Car, Home, ArrowLeft, Check, Flame, Snowflake, Building, GraduationCap, Heart, Gamepad2, Phone, Tv, DollarSign, FileText, Shield, Wrench, Bus, Fuel, Music, Newspaper, Dumbbell, Users, CreditCard, QrCode, Camera, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../hooks/useCurrency';
import { useCountry } from '../hooks/useCountry';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';

// Dynamic import for QRScanner to prevent Node.js conflicts
const QRScanner = React.lazy(() => import('../components/QRScanner'));

const Bills: React.FC = () => {
  const { t, language } = useLanguage();
  const { formatAmount, currentCurrency } = useCurrency();
  const { getCurrentCountryInfo, getServicesByCategory } = useCountry();
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl || '');
  const [selectedBill, setSelectedBill] = useState('');
  const [step, setStep] = useState(1);
  const [paymentData, setPaymentData] = useState({
    accountNumber: '',
    amount: '',
    autoPayment: false,
    billData: null as any
  });

  const countryInfo = getCurrentCountryInfo();

  // Get services by category from country data
  const getCountryServices = (categoryId: string) => {
    switch (categoryId) {
      case 'utilities':
        return [...countryInfo.utilities.electricity, ...countryInfo.utilities.water, ...countryInfo.utilities.gas];
      case 'telecom':
        return [...countryInfo.telecom.mobile, ...countryInfo.telecom.internet, ...countryInfo.telecom.landline, ...countryInfo.telecom.tv];
      case 'government':
        return [...countryInfo.government.tax, ...countryInfo.government.traffic, ...countryInfo.government.vehicles];
      default:
        return [];
    }
  };

  const billCategories = [
    {
      id: 'qr_scan',
      title: language === 'ar' ? 'مسح الكود' : 'Scan QR Code',
      icon: QrCode,
      color: 'bg-indigo-500',
      services: [
        { id: 'qr_bill', name: language === 'ar' ? 'فاتورة بكود QR' : 'QR Code Bill', nameAr: 'فاتورة بكود QR', category: 'qr_scan', fee: 0 },
        { id: 'barcode_bill', name: language === 'ar' ? 'فاتورة بالباركود' : 'Barcode Bill', nameAr: 'فاتورة بالباركود', category: 'qr_scan', fee: 0 },
        { id: 'receipt_scan', name: language === 'ar' ? 'مسح الإيصال' : 'Receipt Scan', nameAr: 'مسح الإيصال', category: 'qr_scan', fee: 0 }
      ]
    },
    // الخدمات الأساسية
    {
      id: 'water',
      title: language === 'ar' ? 'المياه' : 'Water Services',
      icon: Droplets,
      color: 'bg-blue-500',
      services: countryInfo.utilities.water
    },
    {
      id: 'electricity',
      title: language === 'ar' ? 'الكهرباء' : 'Electricity',
      icon: Zap,
      color: 'bg-yellow-500',
      services: countryInfo.utilities.electricity
    },
    {
      id: 'gas_energy',
      title: language === 'ar' ? 'الغاز والطاقة' : 'Gas & Energy',
      icon: Flame,
      color: 'bg-orange-500',
      services: [...countryInfo.utilities.gas, ...countryInfo.utilities.heating]
    },
    {
      id: 'telecom',
      title: language === 'ar' ? 'الاتصالات' : 'Telecommunications',
      icon: Smartphone,
      color: 'bg-purple-500',
      services: [...countryInfo.telecom.mobile, ...countryInfo.telecom.internet, ...countryInfo.telecom.landline, ...countryInfo.telecom.tv]
    },

    // الخدمات الحكومية
    {
      id: 'government',
      title: language === 'ar' ? 'الحكومي' : 'Government Services',
      icon: Building,
      color: 'bg-red-500',
      services: [...countryInfo.government.tax, ...countryInfo.government.traffic, ...countryInfo.government.vehicles, ...countryInfo.government.passport, ...countryInfo.government.courts, ...countryInfo.government.municipalities]
    },
    {
      id: 'unions_organizations',
      title: language === 'ar' ? 'النقابات والمنظمات' : 'Unions & Organizations',
      icon: Users,
      color: 'bg-teal-500',
      services: [
        { id: 'professional_unions', name: language === 'ar' ? 'نقابات مهنية' : 'Professional Unions', nameAr: 'نقابات مهنية', category: 'unions_organizations', fee: 60 },
        { id: 'labor_unions', name: language === 'ar' ? 'اتحادات عمالية' : 'Labor Unions', nameAr: 'اتحادات عمالية', category: 'unions_organizations', fee: 40 },
        { id: 'charities', name: language === 'ar' ? 'جمعيات خيرية' : 'Charities', nameAr: 'جمعيات خيرية', category: 'unions_organizations', fee: 0 },
        { id: 'social_clubs', name: language === 'ar' ? 'أندية اجتماعية' : 'Social Clubs', nameAr: 'أندية اجتماعية', category: 'unions_organizations', fee: 50 }
      ]
    },
    {
      id: 'education',
      title: language === 'ar' ? 'التعليم' : 'Education',
      icon: GraduationCap,
      color: 'bg-green-500',
      services: [
        { id: 'schools', name: language === 'ar' ? 'مدارس' : 'Schools', nameAr: 'مدارس', category: 'education', fee: 100 },
        { id: 'universities', name: language === 'ar' ? 'جامعات' : 'Universities', nameAr: 'جامعات', category: 'education', fee: 300 },
        { id: 'exam_fees', name: language === 'ar' ? 'رسوم امتحانات' : 'Exam Fees', nameAr: 'رسوم امتحانات', category: 'education', fee: 100 },
        { id: 'online_learning', name: language === 'ar' ? 'تعليم إلكتروني' : 'Online Learning', nameAr: 'تعليم إلكتروني', category: 'education', fee: 30 }
      ]
    },
    {
      id: 'health',
      title: language === 'ar' ? 'الطب والصحة' : 'Health & Medical',
      icon: Heart,
      color: 'bg-pink-500',
      services: [
        { id: 'hospitals', name: language === 'ar' ? 'مستشفيات' : 'Hospitals', nameAr: 'مستشفيات', category: 'health', fee: 200 },
        { id: 'clinics', name: language === 'ar' ? 'عيادات' : 'Clinics', nameAr: 'عيادات', category: 'health', fee: 150 },
        { id: 'labs', name: language === 'ar' ? 'مختبرات' : 'Labs', nameAr: 'مختبرات', category: 'health', fee: 80 },
        { id: 'pharmacies', name: language === 'ar' ? 'صيدليات' : 'Pharmacies', nameAr: 'صيدليات', category: 'health', fee: 20 }
      ]
    },

    // الخدمات المالية
    {
      id: 'banking',
      title: language === 'ar' ? 'البنوك' : 'Banking Services',
      icon: CreditCard,
      color: 'bg-blue-600',
      services: countryInfo.banks
    },
    {
      id: 'financing',
      title: language === 'ar' ? 'التمويل' : 'Financing Services',
      icon: DollarSign,
      color: 'bg-emerald-500',
      services: [...countryInfo.financialServices.digitalWallets, ...countryInfo.financialServices.moneyTransfer, ...countryInfo.financialServices.loans]
    },
    {
      id: 'insurance',
      title: language === 'ar' ? 'التأمين' : 'Insurance Services',
      icon: Shield,
      color: 'bg-cyan-500',
      services: countryInfo.financialServices.insurance
    },

    // التجارة والإعلام
    {
      id: 'ecommerce',
      title: language === 'ar' ? 'التجارة الإلكترونية' : 'E-Commerce',
      icon: ShoppingCart,
      color: 'bg-violet-500',
      services: [
        { id: 'online_shopping', name: language === 'ar' ? 'مواقع تسوق' : 'Shopping Sites', nameAr: 'مواقع تسوق', category: 'ecommerce', fee: 15 },
        { id: 'local_stores', name: language === 'ar' ? 'متاجر محلية' : 'Local Stores', nameAr: 'متاجر محلية', category: 'ecommerce', fee: 10 },
        { id: 'wholesale', name: language === 'ar' ? 'أسواق جملة' : 'Wholesale', nameAr: 'أسواق جملة', category: 'ecommerce', fee: 25 }
      ]
    },
    {
      id: 'media',
      title: language === 'ar' ? 'الإعلام' : 'Media Services',
      icon: Tv,
      color: 'bg-rose-500',
      services: [
        { id: 'newspapers', name: language === 'ar' ? 'جرائد رقمية' : 'Digital Newspapers', nameAr: 'جرائد رقمية', category: 'media', fee: 20 },
        { id: 'streaming', name: language === 'ar' ? 'منصات بث' : 'Streaming', nameAr: 'منصات بث', category: 'media', fee: 35 },
        { id: 'music', name: language === 'ar' ? 'خدمات موسيقى' : 'Music Services', nameAr: 'خدمات موسيقى', category: 'media', fee: 25 }
      ]
    },

    // النقل والترفيه
    {
      id: 'transport_travel',
      title: language === 'ar' ? 'النقل والسفر' : 'Transport & Travel',
      icon: Car,
      color: 'bg-amber-500',
      services: [...countryInfo.transport.publicTransport, ...countryInfo.transport.tollRoads, ...countryInfo.transport.fuel, ...countryInfo.transport.parking]
    },
    {
      id: 'entertainment',
      title: language === 'ar' ? 'الترفيه' : 'Entertainment',
      icon: Gamepad2,
      color: 'bg-purple-500',
      services: [
        { id: 'gaming', name: language === 'ar' ? 'ألعاب إلكترونية' : 'Gaming', nameAr: 'ألعاب إلكترونية', category: 'entertainment', fee: 25 },
        { id: 'sports', name: language === 'ar' ? 'فعاليات رياضية' : 'Sports Events', nameAr: 'فعاليات رياضية', category: 'entertainment', fee: 60 },
        { id: 'cinema', name: language === 'ar' ? 'سينما ومسارح' : 'Cinema & Theater', nameAr: 'سينما ومسارح', category: 'entertainment', fee: 40 },
        { id: 'fitness', name: language === 'ar' ? 'أندية رياضية' : 'Fitness Clubs', nameAr: 'أندية رياضية', category: 'entertainment', fee: 80 }
      ]
    },

    // الإضافات الموسعة
    {
      id: 'real_estate',
      title: language === 'ar' ? 'العقارات والإسكان' : 'Real Estate & Housing',
      icon: Home,
      color: 'bg-stone-500',
      services: [
        { id: 'rent', name: language === 'ar' ? 'إيجار' : 'Rent', nameAr: 'إيجار', category: 'real_estate', fee: 50 },
        { id: 'installments', name: language === 'ar' ? 'أقساط عقار' : 'Property Installments', nameAr: 'أقساط عقار', category: 'real_estate', fee: 75 },
        { id: 'maintenance', name: language === 'ar' ? 'صيانة' : 'Maintenance', nameAr: 'صيانة', category: 'real_estate', fee: 40 }
      ]
    },
    {
      id: 'agriculture',
      title: language === 'ar' ? 'الزراعة' : 'Agriculture',
      icon: Wrench,
      color: 'bg-lime-500',
      services: [
        { id: 'irrigation', name: language === 'ar' ? 'مياه ري' : 'Irrigation', nameAr: 'مياه ري', category: 'agriculture', fee: 30 },
        { id: 'fertilizers', name: language === 'ar' ? 'أسمدة ومبيدات' : 'Fertilizers', nameAr: 'أسمدة ومبيدات', category: 'agriculture', fee: 45 },
        { id: 'machinery', name: language === 'ar' ? 'ميكنة زراعية' : 'Agricultural Machinery', nameAr: 'ميكنة زراعية', category: 'agriculture', fee: 80 }
      ]
    },
    {
      id: 'industry',
      title: language === 'ar' ? 'الصناعة' : 'Industry',
      icon: Building,
      color: 'bg-slate-500',
      services: [
        { id: 'factory_bills', name: language === 'ar' ? 'فواتير مصانع' : 'Factory Bills', nameAr: 'فواتير مصانع', category: 'industry', fee: 200 },
        { id: 'industrial_energy', name: language === 'ar' ? 'طاقة صناعية' : 'Industrial Energy', nameAr: 'طاقة صناعية', category: 'industry', fee: 150 },
        { id: 'logistics', name: language === 'ar' ? 'خدمات لوجستية' : 'Logistics Services', nameAr: 'خدمات لوجستية', category: 'industry', fee: 100 }
      ]
    }
  ];

  // تعيين الفئة النشطة من URL
  React.useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
      setStep(2);
    }
  }, [categoryFromUrl]);

  const upcomingBills = [
    { id: '1', type: 'electricity', provider: countryInfo.utilities.electricity[0]?.name || (language === 'ar' ? 'مؤسسة الكهرباء' : 'Electricity Corp'), amount: 85, dueDate: '2025-01-20', status: 'pending' },
    { id: '2', type: 'telecom', provider: countryInfo.telecom.internet[0]?.name || 'STE', amount: 120, dueDate: '2025-01-22', status: 'pending' },
    { id: '3', type: 'telecom', provider: countryInfo.telecom.mobile[0]?.name || 'Syriatel', amount: 50, dueDate: '2025-01-25', status: 'paid' },
  ];

  const getCurrentCategory = () => {
    return billCategories.find(cat => cat.id === selectedCategory);
  };

  const getCurrentProvider = () => {
    const category = getCurrentCategory();
    return category?.services?.find(service => service.id === selectedBill);
  };

  const handlePayment = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setStep(4);
      setTimeout(() => {
        setStep(1);
        setSelectedCategory('');
        setSelectedBill('');
        setPaymentData({ accountNumber: '', amount: '', autoPayment: false, billData: null });
      }, 3000);
    }
  };

  const renderCategories = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h2 className="text-xl font-bold text-gray-900">{t('billPayments')}</h2>

      {/* Upcoming Bills */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'الفواتير المستحقة' : 'Upcoming Bills'}
        </h3>
        <div className="space-y-3">
          {upcomingBills.slice(0, 2).map((bill) => (
            <div key={bill.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${billCategories.find(cat => cat.id === bill.type)?.color} rounded-lg flex items-center justify-center mr-3`}>
                    {React.createElement(billCategories.find(cat => cat.id === bill.type)?.icon || Zap, {
                      className: 'w-5 h-5 text-white'
                    })}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{bill.provider}</p>
                    <p className="text-sm text-gray-500">
                      {language === 'ar' ? 'مستحق في' : 'Due'} {bill.dueDate}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatAmount(bill.amount)}</p>
                  {bill.status === 'pending' && (
                    <button className="text-blue-600 text-sm font-medium hover:text-blue-700 mt-1">
                      {language === 'ar' ? 'ادفع الآن' : 'Pay Now'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {language === 'ar' ? 'أنواع الفواتير' : 'Bill Categories'}
        </h3>
        <div className="space-y-3">
          {billCategories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setStep(2);
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left"
            >
              <div className="flex items-center">
                <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mr-4`}>
                  {React.createElement(category.icon, {
                    className: 'w-6 h-6 text-white'
                  })}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{category.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {category.services.length} {language === 'ar' ? 'خدمة' : 'services'}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderProviders = () => (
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
        <h2 className="text-xl font-bold text-gray-900">{getCurrentCategory()?.title}</h2>
      </div>

      {/* QR Scan Category - Direct to Camera */}
      {selectedCategory === 'qr_scan' && (
        <div className="text-center py-8">
          <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <QrCode className="w-12 h-12 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'مسح كود الدفع' : 'Scan Payment Code'}
          </h3>
          <p className="text-gray-600 mb-8">
            {language === 'ar' 
              ? 'وجه الكاميرا نحو كود QR أو الباركود للدفع الفوري'
              : 'Point camera at QR code or barcode for instant payment'
            }
          </p>
          <button
            onClick={() => setStep(5)} // Go directly to camera
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors"
          >
            <Camera className="w-6 h-6 inline mr-2" />
            {language === 'ar' ? 'فتح الكاميرا' : 'Open Camera'}
          </button>
        </div>
      )}

      {/* Other Categories - Show Services */}
      {selectedCategory !== 'qr_scan' && (
      <div className="space-y-3">
        {getCurrentCategory()?.services.map((service) => (
          <motion.button
            key={service.id}
            onClick={() => {
              setSelectedBill(service.id);
              setStep(3);
            }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`w-12 h-12 ${getCurrentCategory()?.color || 'bg-blue-500'} rounded-xl flex items-center justify-center mr-4`}>
                  {React.createElement(getCurrentCategory()?.icon || Zap, {
                    className: 'w-6 h-6 text-white'
                  })}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{language === 'ar' ? service.nameAr : service.name}</h3>
                  <p className="text-sm text-gray-600">
                    {language === 'ar' ? 'رسوم الخدمة' : 'Service Fee'}: {service.fee || 25} {currentCurrency.symbol}
                  </p>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
      )}
    </motion.div>
  );

  const renderPaymentForm = () => (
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
          {language === 'ar' ? 'دفع الفاتورة' : 'Pay Bill'}
        </h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center mb-4">
          <div className={`w-12 h-12 ${getCurrentCategory()?.color || 'bg-blue-500'} rounded-xl flex items-center justify-center mr-4`}>
            {React.createElement(getCurrentCategory()?.icon || Zap, {
              className: 'w-6 h-6 text-white'
            })}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {language === 'ar' ? getCurrentProvider()?.nameAr : getCurrentProvider()?.name}
            </h3>
            <p className="text-sm text-gray-600">{getCurrentCategory()?.title}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'رقم الحساب/العداد' : 'Account/Meter Number'}
            </label>
            <input
              type="text"
              value={paymentData.accountNumber}
              onChange={(e) => setPaymentData({ ...paymentData, accountNumber: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={language === 'ar' ? 'أدخل رقم الحساب' : 'Enter account number'}
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'المبلغ (اختياري)' : 'Amount (Optional)'}
            </label>
            <input
              type="number"
              value={paymentData.amount}
              onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={language === 'ar' ? 'سيتم جلب المبلغ المستحق' : 'Due amount will be fetched'}
            />
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <input
              type="checkbox"
              id="autoPayment"
              checked={paymentData.autoPayment}
              onChange={(e) => setPaymentData({ ...paymentData, autoPayment: e.target.checked })}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <label htmlFor="autoPayment" className="ml-3 text-sm text-gray-700">
              {language === 'ar' ? 'تفعيل الدفع التلقائي الشهري' : 'Enable monthly auto-payment'}
            </label>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">{language === 'ar' ? 'رسوم الخدمة' : 'Service Fee'}:</span>
            <span className="font-medium">{getCurrentProvider()?.fee || 25} {currentCurrency.symbol}</span>
          </div>
        </div>
      </div>

      <button
        onClick={handlePayment}
        disabled={!paymentData.accountNumber}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {language === 'ar' ? 'جلب الفاتورة والدفع' : 'Fetch Bill & Pay'}
      </button>
    </motion.div>
  );

  const handleQRScan = (billData: any) => {
    setPaymentData({
      ...paymentData,
      billData
    });
    setStep(6);
  };

  const renderScannedBillConfirmation = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setStep(5)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">
          {language === 'ar' ? 'تأكيد الفاتورة' : 'Confirm Bill'}
        </h2>
      </div>

      {/* Success Scan Indicator */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center">
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-3">
          <Check className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-green-900">
            {language === 'ar' ? 'تم مسح الفاتورة بنجاح' : 'Bill Scanned Successfully'}
          </h3>
          <p className="text-sm text-green-700">
            {language === 'ar' ? 'تم التعرف على جميع البيانات' : 'All data recognized'}
          </p>
        </div>
      </div>

      {/* Bill Details */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center mb-4">
          <div className={`w-12 h-12 ${
            paymentData.billData?.type === 'restaurant' ? 'bg-red-500' : 
            paymentData.billData?.type === 'supermarket' ? 'bg-green-500' :
            paymentData.billData?.type === 'pharmacy' ? 'bg-blue-500' :
            'bg-orange-500'
          } rounded-xl flex items-center justify-center mr-4`}>
            {paymentData.billData?.type === 'restaurant' ? <Gamepad2 className="w-6 h-6 text-white" /> : 
             paymentData.billData?.type === 'supermarket' ? <ShoppingCart className="w-6 h-6 text-white" /> :
             paymentData.billData?.type === 'pharmacy' ? <Heart className="w-6 h-6 text-white" /> :
             <CreditCard className="w-6 h-6 text-white" />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{paymentData.billData?.merchant}</h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'فاتورة رقم' : 'Invoice'}: {paymentData.billData?.billNumber}
            </p>
            <p className="text-xs text-gray-500">
              {paymentData.billData?.date}
            </p>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-3 mb-4">
          <h4 className="font-medium text-gray-900">
            {language === 'ar' ? 'تفاصيل الفاتورة' : 'Bill Details'}:
          </h4>
          {paymentData.billData?.items?.map((item: any, index: number) => (
            <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">{item.name}</span>
              <span className="font-medium">{formatAmount(item.price)}</span>
            </div>
          ))}
        </div>

        {/* Total Amount */}
        <div className="border-t pt-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'المبلغ الإجمالي' : 'Total Amount'}:
            </span>
            <span className="text-2xl font-bold text-blue-600">
              {formatAmount(paymentData.billData?.amount || 0)}
            </span>
          </div>
        </div>

        {/* Payment Confirmation */}
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-3">
            {language === 'ar' ? 'جاهز للدفع' : 'Ready to Pay'}:
          </h4>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                <CreditCard className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium">
                {language === 'ar' ? 'رصيد المحفظة' : 'Wallet Balance'}
              </span>
            </div>
            <span className="text-green-600 font-semibold">
              {formatAmount(48520)}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={handlePayment}
        className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-colors flex items-center justify-center"
      >
        <Check className="w-6 h-6 mr-2" />
        {language === 'ar' ? 'دفع فوري' : 'Pay Now'} - {formatAmount(paymentData.billData?.amount || 0)}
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
        {language === 'ar' ? 'تم دفع الفاتورة بنجاح!' : 'Bill Paid Successfully!'}
      </h2>
      
      <p className="text-gray-600 mb-6">
        {language === 'ar' 
          ? 'تم دفع الفاتورة بنجاح وسيتم تحديث حسابك خلال دقائق'
          : 'Bill paid successfully and your account will be updated within minutes'
        }
      </p>
      
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="text-sm text-gray-600 mb-2">
          {language === 'ar' ? getCurrentProvider()?.nameAr : getCurrentProvider()?.name}
        </div>
        <div className="text-2xl font-bold text-green-600 mb-2">
          {language === 'ar' ? 'تم الدفع' : 'Paid'}
        </div>
        <div className="text-gray-600">
          {language === 'ar' ? 'رقم الحساب' : 'Account'}: {paymentData.accountNumber}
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
      {step === 1 && renderCategories()}
      {step === 2 && renderProviders()}
      {step === 3 && renderPaymentForm()}
      {step === 4 && renderSuccess()}
      {step === 5 && (
        <React.Suspense fallback={
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">
                {language === 'ar' ? 'جاري تحميل الكاميرا...' : 'Loading camera...'}
              </p>
            </div>
          </div>
        }>
          <QRScanner 
            onScan={handleQRScan}
            onBack={() => setStep(2)}
          />
        </React.Suspense>
      )}
      {step === 6 && renderScannedBillConfirmation()}
    </div>
  );
};

export default Bills;