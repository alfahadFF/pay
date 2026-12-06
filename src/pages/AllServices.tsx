import React, { useState } from 'react';
import { ArrowLeft, Search, Zap, Droplets, Flame, Smartphone, Building, Users, GraduationCap, Heart, CreditCard, DollarSign, Shield, ShoppingCart, Tv, Car, Gamepad2, Home, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCountry } from '../hooks/useCountry';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AllServices: React.FC = () => {
  const { language } = useLanguage();
  const { getCurrentCountryInfo } = useCountry();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const countryInfo = getCurrentCountryInfo();

  const serviceCategories = [
    {
      id: 'utilities',
      title: language === 'ar' ? 'الخدمات الأساسية' : 'Basic Utilities',
      icon: Zap,
      color: 'bg-blue-500',
      services: [
        { id: 'water', title: language === 'ar' ? 'المياه' : 'Water Services', icon: Droplets, color: 'bg-blue-500', href: '/bills?category=water' },
        { id: 'electricity', title: language === 'ar' ? 'الكهرباء' : 'Electricity', icon: Zap, color: 'bg-yellow-500', href: '/bills?category=electricity' },
        { id: 'gas_energy', title: language === 'ar' ? 'الغاز والطاقة' : 'Gas & Energy', icon: Flame, color: 'bg-orange-500', href: '/bills?category=gas_energy' },
        { id: 'telecom', title: language === 'ar' ? 'الاتصالات' : 'Telecommunications', icon: Smartphone, color: 'bg-purple-500', href: '/bills?category=telecom' }
      ]
    },
    {
      id: 'government',
      title: language === 'ar' ? 'الخدمات الحكومية والمجتمعية' : 'Government & Community Services',
      icon: Building,
      color: 'bg-red-500',
      services: [
        { id: 'government', title: language === 'ar' ? 'الرسوم الحكومية' : 'Government Fees', icon: Building, color: 'bg-red-500', href: '/bills?category=government' },
        { id: 'unions_organizations', title: language === 'ar' ? 'النقابات والمنظمات' : 'Unions & Organizations', icon: Users, color: 'bg-teal-500', href: '/bills?category=unions_organizations' },
        { id: 'education', title: language === 'ar' ? 'التعليم' : 'Education', icon: GraduationCap, color: 'bg-green-500', href: '/bills?category=education' },
        { id: 'health', title: language === 'ar' ? 'الطب والصحة' : 'Health & Medical', icon: Heart, color: 'bg-pink-500', href: '/bills?category=health' }
      ]
    },
    {
      id: 'financial',
      title: language === 'ar' ? 'التمويل والخدمات المالية' : 'Financial Services',
      icon: CreditCard,
      color: 'bg-blue-600',
      services: [
        { id: 'banking', title: language === 'ar' ? 'البنوك' : 'Banking Services', icon: CreditCard, color: 'bg-blue-600', href: '/bills?category=banking' },
        { id: 'financing', title: language === 'ar' ? 'التمويل' : 'Financing Services', icon: DollarSign, color: 'bg-emerald-500', href: '/bills?category=financing' },
        { id: 'insurance', title: language === 'ar' ? 'التأمين' : 'Insurance Services', icon: Shield, color: 'bg-cyan-500', href: '/bills?category=insurance' }
      ]
    },
    {
      id: 'commercial',
      title: language === 'ar' ? 'التجارة والخدمات التجارية' : 'Commercial Services',
      icon: ShoppingCart,
      color: 'bg-violet-500',
      services: [
        { id: 'ecommerce', title: language === 'ar' ? 'التجارة الإلكترونية' : 'E-Commerce', icon: ShoppingCart, color: 'bg-violet-500', href: '/bills?category=ecommerce' },
        { id: 'media', title: language === 'ar' ? 'الإعلام' : 'Media Services', icon: Tv, color: 'bg-rose-500', href: '/bills?category=media' }
      ]
    },
    {
      id: 'transport_entertainment',
      title: language === 'ar' ? 'النقل والسفر والترفيه' : 'Transport & Entertainment',
      icon: Car,
      color: 'bg-amber-500',
      services: [
        { id: 'transport_travel', title: language === 'ar' ? 'النقل والسفر' : 'Transport & Travel', icon: Car, color: 'bg-amber-500', href: '/bills?category=transport_travel' },
        { id: 'entertainment', title: language === 'ar' ? 'الترفيه' : 'Entertainment', icon: Gamepad2, color: 'bg-purple-500', href: '/bills?category=entertainment' }
      ]
    },
    {
      id: 'extended',
      title: language === 'ar' ? 'إضافات موسعة' : 'Extended Services',
      icon: Home,
      color: 'bg-stone-500',
      services: [
        { id: 'real_estate', title: language === 'ar' ? 'العقارات والإسكان' : 'Real Estate & Housing', icon: Home, color: 'bg-stone-500', href: '/bills?category=real_estate' },
        { id: 'agriculture', title: language === 'ar' ? 'الزراعة' : 'Agriculture', icon: Wrench, color: 'bg-lime-500', href: '/bills?category=agriculture' },
        { id: 'industry', title: language === 'ar' ? 'الصناعة' : 'Industry', icon: Building, color: 'bg-slate-500', href: '/bills?category=industry' }
      ]
    }
  ];

  const allServices = serviceCategories.flatMap(category => category.services);

  const filteredServices = allServices.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
      serviceCategories.find(cat => cat.services.some(s => s.id === service.id))?.id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryFilters = [
    { id: 'all', title: language === 'ar' ? 'الكل' : 'All' },
    ...serviceCategories.map(cat => ({ id: cat.id, title: cat.title }))
  ];

  // Show country-specific service counts
  const getServiceCount = (categoryId: string) => {
    switch (categoryId) {
      case 'utilities':
        return countryInfo.utilities.electricity.length + countryInfo.utilities.water.length + countryInfo.utilities.gas.length;
      case 'government':
        return countryInfo.government.tax.length + countryInfo.government.traffic.length + countryInfo.government.vehicles.length;
      case 'financial':
        return countryInfo.banks.length + countryInfo.financialServices.digitalWallets.length;
      case 'transport_entertainment':
        return countryInfo.transport.publicTransport.length + countryInfo.transport.fuel.length;
      default:
        return 3; // Default count for other categories
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center mb-6"
      >
        <Link
          to="/"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {language === 'ar' ? 'جميع الخدمات' : 'All Services'}
          </h1>
          <p className="text-sm text-gray-600">
            {language === 'ar' ? countryInfo.nameAr : countryInfo.name}
          </p>
        </div>
      </motion.div>

      {/* Search Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative mb-6"
      >
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={language === 'ar' ? 'البحث في الخدمات...' : 'Search services...'}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        />
      </motion.div>

      {/* Category Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex space-x-2 overflow-x-auto pb-2 mb-6"
      >
        {categoryFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setSelectedCategory(filter.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === filter.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {filter.title}
          </button>
        ))}
      </motion.div>

      {/* Services Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        {selectedCategory === 'all' ? (
          // Show by categories
          serviceCategories.map((category, categoryIndex) => (
            <div key={category.id}>
              <div className="flex items-center mb-4">
                <div className={`w-8 h-8 ${category.color} rounded-lg flex items-center justify-center mr-3`}>
                  <category.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{category.title}</h2>
                  <p className="text-sm text-gray-500">
                    {getServiceCount(category.id)} {language === 'ar' ? 'خدمة متاحة' : 'services available'}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {category.services
                  .filter(service => service.title.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((service, serviceIndex) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (categoryIndex * 0.1) + (serviceIndex * 0.05) }}
                    >
                      <Link
                        to={service.href}
                        className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 active:scale-95 touch-manipulation"
                      >
                        <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-3 transition-colors`}>
                          <service.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-700 text-center leading-tight">{service.title}</span>
                      </Link>
                    </motion.div>
                  ))}
              </div>
            </div>
          ))
        ) : (
          // Show filtered services
          <div className="grid grid-cols-2 gap-3">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={service.href}
                  className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 active:scale-95 touch-manipulation"
                >
                  <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-3 transition-colors`}>
                    <service.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">{service.title}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">
              {language === 'ar' ? 'لا توجد خدمات مطابقة' : 'No matching services'}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AllServices;