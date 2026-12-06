import { useState, useEffect } from 'react';

export type Country = 
  | 'SA' | 'AE' | 'QA' | 'KW' | 'BH' | 'OM' // دول الخليج
  | 'JO' | 'SY' | 'LB' | 'IQ' | 'PS'        // بلاد الشام
  | 'EG' | 'DZ' | 'TN' | 'MA' | 'LY' | 'SD' // شمال أفريقيا والسودان
  | 'YE' | 'TR';                            // اليمن وتركيا

export interface ServiceProvider {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  fee?: number;
  logo?: string;
}

export interface CountryInfo {
  code: Country;
  name: string;
  nameAr: string;
  currency: string;
  flag: string;
  phoneCode: string;
  appName: string;
  appNameAr: string;
  banks: ServiceProvider[];
  utilities: {
    electricity: ServiceProvider[];
    water: ServiceProvider[];
    gas: ServiceProvider[];
    heating: ServiceProvider[];
    sewage: ServiceProvider[];
  };
  telecom: {
    mobile: ServiceProvider[];
    internet: ServiceProvider[];
    landline: ServiceProvider[];
    tv: ServiceProvider[];
  };
  government: {
    tax: ServiceProvider[];
    traffic: ServiceProvider[];
    vehicles: ServiceProvider[];
    passport: ServiceProvider[];
    courts: ServiceProvider[];
    municipalities: ServiceProvider[];
  };
  transport: {
    publicTransport: ServiceProvider[];
    tollRoads: ServiceProvider[];
    fuel: ServiceProvider[];
    parking: ServiceProvider[];
  };
  financialServices: {
    digitalWallets: ServiceProvider[];
    moneyTransfer: ServiceProvider[];
    insurance: ServiceProvider[];
    loans: ServiceProvider[];
  };
}

const COUNTRIES: Record<Country, CountryInfo> = {
  // دول الخليج
  SA: {
    code: 'SA',
    name: 'Saudi Arabia',
    nameAr: 'المملكة العربية السعودية',
    currency: 'SAR',
    flag: '🇸🇦',
    phoneCode: '+966',
    appName: 'Arabia Pay',
    appNameAr: 'العربية باي',
    banks: [
      { id: 'alrajhi', name: 'Al Rajhi Bank', nameAr: 'مصرف الراجحي', category: 'bank' },
      { id: 'sab', name: 'Saudi British Bank', nameAr: 'البنك السعودي البريطاني', category: 'bank' },
      { id: 'anb', name: 'Arab National Bank', nameAr: 'البنك العربي الوطني', category: 'bank' },
      { id: 'riyad', name: 'Riyad Bank', nameAr: 'بنك الرياض', category: 'bank' },
      { id: 'samba', name: 'Samba Financial Group', nameAr: 'سامبا المالية', category: 'bank' }
    ],
    utilities: {
      electricity: [
        { id: 'sec', name: 'Saudi Electricity Company', nameAr: 'الشركة السعودية للكهرباء', category: 'electricity', fee: 25 }
      ],
      water: [
        { id: 'nwc', name: 'National Water Company', nameAr: 'شركة المياه الوطنية', category: 'water', fee: 20 }
      ],
      gas: [
        { id: 'aramco_gas', name: 'Saudi Aramco Gas', nameAr: 'أرامكو للغاز', category: 'gas', fee: 15 }
      ],
      heating: [
        { id: 'district_heating', name: 'District Heating', nameAr: 'التدفئة المركزية', category: 'heating', fee: 30 }
      ],
      sewage: [
        { id: 'nwc_sewage', name: 'NWC Sewage Services', nameAr: 'خدمات الصرف الصحي', category: 'sewage', fee: 18 }
      ]
    },
    telecom: {
      mobile: [
        { id: 'stc', name: 'Saudi Telecom Company', nameAr: 'الاتصالات السعودية', category: 'mobile', fee: 10 },
        { id: 'mobily', name: 'Mobily', nameAr: 'موبايلي', category: 'mobile', fee: 10 },
        { id: 'zain_sa', name: 'Zain KSA', nameAr: 'زين السعودية', category: 'mobile', fee: 10 }
      ],
      internet: [
        { id: 'stc_internet', name: 'STC Internet', nameAr: 'إنترنت الاتصالات السعودية', category: 'internet', fee: 15 },
        { id: 'mobily_internet', name: 'Mobily Internet', nameAr: 'إنترنت موبايلي', category: 'internet', fee: 15 }
      ],
      landline: [
        { id: 'stc_landline', name: 'STC Landline', nameAr: 'الهاتف الثابت - الاتصالات السعودية', category: 'landline', fee: 12 }
      ],
      tv: [
        { id: 'stc_tv', name: 'STC TV', nameAr: 'تلفزيون الاتصالات السعودية', category: 'tv', fee: 25 }
      ]
    },
    government: {
      tax: [
        { id: 'zatca', name: 'ZATCA', nameAr: 'هيئة الزكاة والضريبة والجمارك', category: 'tax', fee: 50 }
      ],
      traffic: [
        { id: 'traffic_violations', name: 'Traffic Violations', nameAr: 'مخالفات المرور', category: 'traffic', fee: 35 }
      ],
      vehicles: [
        { id: 'vehicle_registration', name: 'Vehicle Registration', nameAr: 'تسجيل المركبات', category: 'vehicles', fee: 100 }
      ],
      passport: [
        { id: 'passport_services', name: 'Passport Services', nameAr: 'خدمات الجوازات', category: 'passport', fee: 75 }
      ],
      courts: [
        { id: 'ministry_justice', name: 'Ministry of Justice', nameAr: 'وزارة العدل', category: 'courts', fee: 40 }
      ],
      municipalities: [
        { id: 'riyadh_municipality', name: 'Riyadh Municipality', nameAr: 'أمانة الرياض', category: 'municipalities', fee: 30 }
      ]
    },
    transport: {
      publicTransport: [
        { id: 'riyadh_metro', name: 'Riyadh Metro', nameAr: 'مترو الرياض', category: 'transport', fee: 20 },
        { id: 'saptco', name: 'SAPTCO', nameAr: 'سابتكو', category: 'transport', fee: 15 }
      ],
      tollRoads: [
        { id: 'toll_roads', name: 'Toll Roads', nameAr: 'الطرق المدفوعة', category: 'toll', fee: 25 }
      ],
      fuel: [
        { id: 'aramco_stations', name: 'Aramco Stations', nameAr: 'محطات أرامكو', category: 'fuel', fee: 0 }
      ],
      parking: [
        { id: 'mawgif', name: 'Mawgif', nameAr: 'موقف', category: 'parking', fee: 10 }
      ]
    },
    financialServices: {
      digitalWallets: [
        { id: 'stcpay', name: 'STC Pay', nameAr: 'الاتصالات باي', category: 'wallet' },
        { id: 'alrajhi_wallet', name: 'Al Rajhi Wallet', nameAr: 'محفظة الراجحي', category: 'wallet' }
      ],
      moneyTransfer: [
        { id: 'western_union', name: 'Western Union', nameAr: 'ويسترن يونيون', category: 'transfer', fee: 20 },
        { id: 'moneygram', name: 'MoneyGram', nameAr: 'موني جرام', category: 'transfer', fee: 18 }
      ],
      insurance: [
        { id: 'tawuniya', name: 'Tawuniya', nameAr: 'التعاونية للتأمين', category: 'insurance' },
        { id: 'allianz', name: 'Allianz', nameAr: 'أليانز', category: 'insurance' }
      ],
      loans: [
        { id: 'bank_loans', name: 'Bank Loans', nameAr: 'القروض البنكية', category: 'loans' }
      ]
    }
  },

  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    nameAr: 'دولة الإمارات العربية المتحدة',
    currency: 'AED',
    flag: '🇦🇪',
    phoneCode: '+971',
    appName: 'Emirates Pay',
    appNameAr: 'الإمارات باي',
    banks: [
      { id: 'emirates_nbd', name: 'Emirates NBD', nameAr: 'بنك الإمارات دبي الوطني', category: 'bank' },
      { id: 'adcb', name: 'Abu Dhabi Commercial Bank', nameAr: 'بنك أبوظبي التجاري', category: 'bank' },
      { id: 'fab', name: 'First Abu Dhabi Bank', nameAr: 'بنك أبوظبي الأول', category: 'bank' },
      { id: 'mashreq', name: 'Mashreq Bank', nameAr: 'بنك المشرق', category: 'bank' },
      { id: 'rakbank', name: 'RAK Bank', nameAr: 'بنك رأس الخيمة الوطني', category: 'bank' }
    ],
    utilities: {
      electricity: [
        { id: 'dewa', name: 'Dubai Electricity & Water Authority', nameAr: 'هيئة كهرباء ومياه دبي', category: 'electricity', fee: 30 },
        { id: 'adwea', name: 'Abu Dhabi Water & Electricity Authority', nameAr: 'هيئة مياه وكهرباء أبوظبي', category: 'electricity', fee: 28 }
      ],
      water: [
        { id: 'dewa_water', name: 'DEWA Water', nameAr: 'مياه هيئة كهرباء ومياه دبي', category: 'water', fee: 25 }
      ],
      gas: [
        { id: 'emirates_gas', name: 'Emirates Gas', nameAr: 'غاز الإمارات', category: 'gas', fee: 20 }
      ],
      heating: [
        { id: 'district_cooling', name: 'District Cooling', nameAr: 'التبريد المركزي', category: 'heating', fee: 35 }
      ],
      sewage: [
        { id: 'sewage_services', name: 'Sewage Services', nameAr: 'خدمات الصرف الصحي', category: 'sewage', fee: 22 }
      ]
    },
    telecom: {
      mobile: [
        { id: 'etisalat', name: 'Etisalat', nameAr: 'اتصالات', category: 'mobile', fee: 12 },
        { id: 'du', name: 'du', nameAr: 'دو', category: 'mobile', fee: 12 },
        { id: 'virgin_mobile', name: 'Virgin Mobile', nameAr: 'فيرجن موبايل', category: 'mobile', fee: 10 }
      ],
      internet: [
        { id: 'etisalat_internet', name: 'Etisalat Internet', nameAr: 'إنترنت اتصالات', category: 'internet', fee: 18 },
        { id: 'du_internet', name: 'du Internet', nameAr: 'إنترنت دو', category: 'internet', fee: 18 }
      ],
      landline: [
        { id: 'etisalat_landline', name: 'Etisalat Landline', nameAr: 'الهاتف الثابت - اتصالات', category: 'landline', fee: 15 }
      ],
      tv: [
        { id: 'etisalat_tv', name: 'Etisalat TV', nameAr: 'تلفزيون اتصالات', category: 'tv', fee: 30 }
      ]
    },
    government: {
      tax: [
        { id: 'fta', name: 'Federal Tax Authority', nameAr: 'الهيئة الاتحادية للضرائب', category: 'tax', fee: 45 }
      ],
      traffic: [
        { id: 'dubai_police', name: 'Dubai Police Traffic', nameAr: 'شرطة دبي - المرور', category: 'traffic', fee: 40 }
      ],
      vehicles: [
        { id: 'rta_dubai', name: 'RTA Dubai', nameAr: 'هيئة الطرق والمواصلات - دبي', category: 'vehicles', fee: 120 }
      ],
      passport: [
        { id: 'ica', name: 'ICA Services', nameAr: 'الهوية والجنسية', category: 'passport', fee: 80 }
      ],
      courts: [
        { id: 'dubai_courts', name: 'Dubai Courts', nameAr: 'محاكم دبي', category: 'courts', fee: 50 }
      ],
      municipalities: [
        { id: 'dubai_municipality', name: 'Dubai Municipality', nameAr: 'بلدية دبي', category: 'municipalities', fee: 35 }
      ]
    },
    transport: {
      publicTransport: [
        { id: 'dubai_metro', name: 'Dubai Metro', nameAr: 'مترو دبي', category: 'transport', fee: 25 },
        { id: 'dubai_bus', name: 'Dubai Bus', nameAr: 'حافلات دبي', category: 'transport', fee: 15 }
      ],
      tollRoads: [
        { id: 'salik', name: 'Salik', nameAr: 'سالك', category: 'toll', fee: 4 }
      ],
      fuel: [
        { id: 'enoc', name: 'ENOC', nameAr: 'إينوك', category: 'fuel', fee: 0 },
        { id: 'eppco', name: 'EPPCO', nameAr: 'إيبكو', category: 'fuel', fee: 0 }
      ],
      parking: [
        { id: 'dubai_parking', name: 'Dubai Parking', nameAr: 'مواقف دبي', category: 'parking', fee: 8 }
      ]
    },
    financialServices: {
      digitalWallets: [
        { id: 'etisalat_wallet', name: 'Etisalat Wallet', nameAr: 'محفظة اتصالات', category: 'wallet' },
        { id: 'cbd_now', name: 'CBD Now', nameAr: 'سي بي دي الآن', category: 'wallet' }
      ],
      moneyTransfer: [
        { id: 'al_ansari', name: 'Al Ansari Exchange', nameAr: 'الأنصاري للصرافة', category: 'transfer', fee: 15 },
        { id: 'uae_exchange', name: 'UAE Exchange', nameAr: 'الإمارات للصرافة', category: 'transfer', fee: 18 }
      ],
      insurance: [
        { id: 'axa', name: 'AXA', nameAr: 'أكسا', category: 'insurance' },
        { id: 'oman_insurance', name: 'Oman Insurance', nameAr: 'عُمان للتأمين', category: 'insurance' }
      ],
      loans: [
        { id: 'personal_loans', name: 'Personal Loans', nameAr: 'القروض الشخصية', category: 'loans' }
      ]
    }
  },

  JO: {
    code: 'JO',
    name: 'Jordan',
    nameAr: 'المملكة الأردنية الهاشمية',
    currency: 'JOD',
    flag: '🇯🇴',
    phoneCode: '+962',
    appName: 'JO Pay',
    appNameAr: 'الأردن باي',
    banks: [
      { id: 'arab_bank', name: 'Arab Bank', nameAr: 'البنك العربي', category: 'bank' },
      { id: 'housing_bank', name: 'Housing Bank', nameAr: 'بنك الإسكان', category: 'bank' },
      { id: 'jordan_bank', name: 'Bank of Jordan', nameAr: 'بنك الأردن', category: 'bank' },
      { id: 'cairo_amman', name: 'Cairo Amman Bank', nameAr: 'بنك القاهرة عمان', category: 'bank' }
    ],
    utilities: {
      electricity: [
        { id: 'nepco', name: 'National Electric Power Company', nameAr: 'الشركة الوطنية للكهرباء', category: 'electricity', fee: 22 }
      ],
      water: [
        { id: 'waj', name: 'Water Authority of Jordan', nameAr: 'سلطة المياه', category: 'water', fee: 18 },
        { id: 'miyahuna', name: 'Miyahuna', nameAr: 'مياهنا', category: 'water', fee: 20 }
      ],
      gas: [
        { id: 'jordan_gas', name: 'Jordan Gas', nameAr: 'غاز الأردن', category: 'gas', fee: 15 }
      ],
      heating: [
        { id: 'heating_services', name: 'Heating Services', nameAr: 'خدمات التدفئة', category: 'heating', fee: 25 }
      ],
      sewage: [
        { id: 'sewage_jordan', name: 'Sewage Services', nameAr: 'خدمات الصرف الصحي', category: 'sewage', fee: 16 }
      ]
    },
    telecom: {
      mobile: [
        { id: 'zain_jo', name: 'Zain Jordan', nameAr: 'زين الأردن', category: 'mobile', fee: 8 },
        { id: 'orange_jo', name: 'Orange Jordan', nameAr: 'أورانج الأردن', category: 'mobile', fee: 8 },
        { id: 'umniah', name: 'Umniah', nameAr: 'أمنية', category: 'mobile', fee: 8 }
      ],
      internet: [
        { id: 'orange_internet', name: 'Orange Internet', nameAr: 'إنترنت أورانج', category: 'internet', fee: 12 },
        { id: 'zain_internet', name: 'Zain Internet', nameAr: 'إنترنت زين', category: 'internet', fee: 12 }
      ],
      landline: [
        { id: 'orange_landline', name: 'Orange Landline', nameAr: 'الهاتف الثابت - أورانج', category: 'landline', fee: 10 }
      ],
      tv: [
        { id: 'orange_tv', name: 'Orange TV', nameAr: 'تلفزيون أورانج', category: 'tv', fee: 20 }
      ]
    },
    government: {
      tax: [
        { id: 'istd', name: 'Income and Sales Tax Department', nameAr: 'دائرة ضريبة الدخل والمبيعات', category: 'tax', fee: 35 }
      ],
      traffic: [
        { id: 'traffic_dept', name: 'Traffic Department', nameAr: 'إدارة السير', category: 'traffic', fee: 25 }
      ],
      vehicles: [
        { id: 'vehicle_licensing', name: 'Vehicle Licensing', nameAr: 'ترخيص المركبات', category: 'vehicles', fee: 80 }
      ],
      passport: [
        { id: 'passport_dept', name: 'Passport Department', nameAr: 'دائرة الجوازات', category: 'passport', fee: 60 }
      ],
      courts: [
        { id: 'justice_ministry', name: 'Ministry of Justice', nameAr: 'وزارة العدل', category: 'courts', fee: 30 }
      ],
      municipalities: [
        { id: 'gam', name: 'Greater Amman Municipality', nameAr: 'أمانة عمان الكبرى', category: 'municipalities', fee: 25 }
      ]
    },
    transport: {
      publicTransport: [
        { id: 'brt_amman', name: 'BRT Amman', nameAr: 'الباص السريع - عمان', category: 'transport', fee: 12 }
      ],
      tollRoads: [
        { id: 'highway_tolls', name: 'Highway Tolls', nameAr: 'رسوم الطرق السريعة', category: 'toll', fee: 15 }
      ],
      fuel: [
        { id: 'jopetrol', name: 'JoPetrol', nameAr: 'جوبترول', category: 'fuel', fee: 0 }
      ],
      parking: [
        { id: 'amman_parking', name: 'Amman Parking', nameAr: 'مواقف عمان', category: 'parking', fee: 5 }
      ]
    },
    financialServices: {
      digitalWallets: [
        { id: 'efawateercom', name: 'eFAWATEERcom', nameAr: 'إي فواتيركم', category: 'wallet' },
        { id: 'madfooatcom', name: 'Madfooatcom', nameAr: 'مدفوعات كوم', category: 'wallet' }
      ],
      moneyTransfer: [
        { id: 'western_union_jo', name: 'Western Union', nameAr: 'ويسترن يونيون', category: 'transfer', fee: 15 },
        { id: 'moneygram_jo', name: 'MoneyGram', nameAr: 'موني جرام', category: 'transfer', fee: 12 }
      ],
      insurance: [
        { id: 'jordan_insurance', name: 'Jordan Insurance', nameAr: 'الأردنية للتأمين', category: 'insurance' },
        { id: 'middle_east_insurance', name: 'Middle East Insurance', nameAr: 'الشرق الأوسط للتأمين', category: 'insurance' }
      ],
      loans: [
        { id: 'bank_loans_jo', name: 'Bank Loans', nameAr: 'القروض البنكية', category: 'loans' }
      ]
    }
  },

  SY: {
    code: 'SY',
    name: 'Syria',
    nameAr: 'الجمهورية العربية السورية',
    currency: 'SYP',
    flag: '🇸🇾',
    phoneCode: '+963',
    appName: 'Syria Pay',
    appNameAr: 'سوريا باي',
    banks: [
      { id: 'cbs', name: 'Commercial Bank of Syria', nameAr: 'المصرف التجاري السوري', category: 'bank' },
      { id: 'bemo', name: 'Bemo Bank', nameAr: 'بنك بيمو', category: 'bank' },
      { id: 'audi_syria', name: 'Bank Audi Syria', nameAr: 'بنك عودة سوريا', category: 'bank' },
      { id: 'byblos_syria', name: 'Byblos Bank Syria', nameAr: 'بنك بيبلوس سوريا', category: 'bank' }
    ],
    utilities: {
      electricity: [
        { id: 'electricity_ministry', name: 'Ministry of Electricity', nameAr: 'وزارة الكهرباء', category: 'electricity', fee: 15 }
      ],
      water: [
        { id: 'water_ministry', name: 'Ministry of Water Resources', nameAr: 'وزارة الموارد المائية', category: 'water', fee: 12 }
      ],
      gas: [
        { id: 'gas_company', name: 'Syrian Gas Company', nameAr: 'الشركة السورية للغاز', category: 'gas', fee: 10 }
      ],
      heating: [
        { id: 'heating_syria', name: 'Heating Services', nameAr: 'خدمات التدفئة', category: 'heating', fee: 18 }
      ],
      sewage: [
        { id: 'sewage_syria', name: 'Sewage Services', nameAr: 'خدمات الصرف الصحي', category: 'sewage', fee: 10 }
      ]
    },
    telecom: {
      mobile: [
        { id: 'syriatel', name: 'Syriatel', nameAr: 'سيرياتيل', category: 'mobile', fee: 5 },
        { id: 'mtn_syria', name: 'MTN Syria', nameAr: 'إم تي إن سوريا', category: 'mobile', fee: 5 }
      ],
      internet: [
        { id: 'ste', name: 'Syrian Telecommunications Establishment', nameAr: 'المؤسسة العامة للاتصالات', category: 'internet', fee: 8 }
      ],
      landline: [
        { id: 'ste_landline', name: 'STE Landline', nameAr: 'الهاتف الثابت - المؤسسة العامة للاتصالات', category: 'landline', fee: 6 }
      ],
      tv: [
        { id: 'syria_tv', name: 'Syria TV', nameAr: 'التلفزيون السوري', category: 'tv', fee: 12 }
      ]
    },
    government: {
      tax: [
        { id: 'tax_ministry', name: 'Ministry of Finance - Tax', nameAr: 'وزارة المالية - الضرائب', category: 'tax', fee: 25 }
      ],
      traffic: [
        { id: 'traffic_police', name: 'Traffic Police', nameAr: 'شرطة المرور', category: 'traffic', fee: 20 }
      ],
      vehicles: [
        { id: 'vehicle_registration_sy', name: 'Vehicle Registration', nameAr: 'تسجيل المركبات', category: 'vehicles', fee: 50 }
      ],
      passport: [
        { id: 'immigration_passport', name: 'Immigration and Passports', nameAr: 'الهجرة والجوازات', category: 'passport', fee: 40 }
      ],
      courts: [
        { id: 'justice_ministry_sy', name: 'Ministry of Justice', nameAr: 'وزارة العدل', category: 'courts', fee: 20 }
      ],
      municipalities: [
        { id: 'damascus_municipality', name: 'Damascus Municipality', nameAr: 'محافظة دمشق', category: 'municipalities', fee: 15 }
      ]
    },
    transport: {
      publicTransport: [
        { id: 'damascus_transport', name: 'Damascus Public Transport', nameAr: 'النقل العام - دمشق', category: 'transport', fee: 8 }
      ],
      tollRoads: [
        { id: 'highway_fees', name: 'Highway Fees', nameAr: 'رسوم الطرق السريعة', category: 'toll', fee: 10 }
      ],
      fuel: [
        { id: 'fuel_stations', name: 'Fuel Stations', nameAr: 'محطات الوقود', category: 'fuel', fee: 0 }
      ],
      parking: [
        { id: 'damascus_parking', name: 'Damascus Parking', nameAr: 'مواقف دمشق', category: 'parking', fee: 3 }
      ]
    },
    financialServices: {
      digitalWallets: [
        { id: 'syriatel_cash', name: 'Syriatel Cash', nameAr: 'سيرياتيل كاش', category: 'wallet' },
        { id: 'mtn_mobile_money', name: 'MTN Mobile Money', nameAr: 'إم تي إن موبايل موني', category: 'wallet' }
      ],
      moneyTransfer: [
        { id: 'western_union_sy', name: 'Western Union', nameAr: 'ويسترن يونيون', category: 'transfer', fee: 12 },
        { id: 'moneygram_sy', name: 'MoneyGram', nameAr: 'موني جرام', category: 'transfer', fee: 10 }
      ],
      insurance: [
        { id: 'syria_insurance', name: 'Syrian Insurance Company', nameAr: 'الشركة السورية للتأمين', category: 'insurance' }
      ],
      loans: [
        { id: 'bank_loans_sy', name: 'Bank Loans', nameAr: 'القروض البنكية', category: 'loans' }
      ]
    }
  },

  EG: {
    code: 'EG',
    name: 'Egypt',
    nameAr: 'جمهورية مصر العربية',
    currency: 'EGP',
    flag: '🇪🇬',
    phoneCode: '+20',
    appName: 'Egypt Pay',
    appNameAr: 'مصر باي',
    banks: [
      { id: 'nbe', name: 'National Bank of Egypt', nameAr: 'البنك الأهلي المصري', category: 'bank' },
      { id: 'banque_misr', name: 'Banque Misr', nameAr: 'بنك مصر', category: 'bank' },
      { id: 'cib', name: 'Commercial International Bank', nameAr: 'البنك التجاري الدولي', category: 'bank' },
      { id: 'qnb_alahli', name: 'QNB ALAHLI', nameAr: 'بنك قطر الوطني الأهلي', category: 'bank' }
    ],
    utilities: {
      electricity: [
        { id: 'eehc', name: 'Egyptian Electricity Holding Company', nameAr: 'الشركة القابضة لكهرباء مصر', category: 'electricity', fee: 18 }
      ],
      water: [
        { id: 'hcww', name: 'Holding Company for Water and Wastewater', nameAr: 'الشركة القابضة لمياه الشرب والصرف الصحي', category: 'water', fee: 15 }
      ],
      gas: [
        { id: 'egas', name: 'Egyptian Natural Gas Holding Company', nameAr: 'الشركة المصرية القابضة للغازات الطبيعية', category: 'gas', fee: 12 }
      ],
      heating: [
        { id: 'heating_egypt', name: 'Heating Services', nameAr: 'خدمات التدفئة', category: 'heating', fee: 20 }
      ],
      sewage: [
        { id: 'sewage_egypt', name: 'Sewage Services', nameAr: 'خدمات الصرف الصحي', category: 'sewage', fee: 12 }
      ]
    },
    telecom: {
      mobile: [
        { id: 'orange_egypt', name: 'Orange Egypt', nameAr: 'أورانج مصر', category: 'mobile', fee: 6 },
        { id: 'vodafone_egypt', name: 'Vodafone Egypt', nameAr: 'فودافون مصر', category: 'mobile', fee: 6 },
        { id: 'etisalat_misr', name: 'Etisalat Misr', nameAr: 'اتصالات مصر', category: 'mobile', fee: 6 },
        { id: 'we', name: 'WE', nameAr: 'وي', category: 'mobile', fee: 6 }
      ],
      internet: [
        { id: 'we_internet', name: 'WE Internet', nameAr: 'إنترنت وي', category: 'internet', fee: 10 },
        { id: 'orange_internet_eg', name: 'Orange Internet', nameAr: 'إنترنت أورانج', category: 'internet', fee: 10 }
      ],
      landline: [
        { id: 'we_landline', name: 'WE Landline', nameAr: 'الهاتف الثابت - وي', category: 'landline', fee: 8 }
      ],
      tv: [
        { id: 'nilesat', name: 'Nilesat', nameAr: 'نايل سات', category: 'tv', fee: 15 }
      ]
    },
    government: {
      tax: [
        { id: 'eta', name: 'Egyptian Tax Authority', nameAr: 'مصلحة الضرائب المصرية', category: 'tax', fee: 30 }
      ],
      traffic: [
        { id: 'traffic_dept_eg', name: 'Traffic Department', nameAr: 'إدارة المرور', category: 'traffic', fee: 22 }
      ],
      vehicles: [
        { id: 'vehicle_licensing_eg', name: 'Vehicle Licensing', nameAr: 'ترخيص المركبات', category: 'vehicles', fee: 60 }
      ],
      passport: [
        { id: 'passport_immigration', name: 'Passport and Immigration', nameAr: 'الجوازات والهجرة', category: 'passport', fee: 45 }
      ],
      courts: [
        { id: 'justice_ministry_eg', name: 'Ministry of Justice', nameAr: 'وزارة العدل', category: 'courts', fee: 25 }
      ],
      municipalities: [
        { id: 'cairo_governorate', name: 'Cairo Governorate', nameAr: 'محافظة القاهرة', category: 'municipalities', fee: 20 }
      ]
    },
    transport: {
      publicTransport: [
        { id: 'cairo_metro', name: 'Cairo Metro', nameAr: 'مترو الأنفاق', category: 'transport', fee: 10 },
        { id: 'cairo_transport', name: 'Cairo Transport Authority', nameAr: 'هيئة النقل العام بالقاهرة', category: 'transport', fee: 8 }
      ],
      tollRoads: [
        { id: 'toll_roads_eg', name: 'Toll Roads', nameAr: 'الطرق المدفوعة', category: 'toll', fee: 12 }
      ],
      fuel: [
        { id: 'egpc', name: 'Egyptian General Petroleum Corporation', nameAr: 'الهيئة المصرية العامة للبترول', category: 'fuel', fee: 0 }
      ],
      parking: [
        { id: 'cairo_parking', name: 'Cairo Parking', nameAr: 'مواقف القاهرة', category: 'parking', fee: 4 }
      ]
    },
    financialServices: {
      digitalWallets: [
        { id: 'vodafone_cash', name: 'Vodafone Cash', nameAr: 'فودافون كاش', category: 'wallet' },
        { id: 'orange_money', name: 'Orange Money', nameAr: 'أورانج موني', category: 'wallet' },
        { id: 'instapay', name: 'InstaPay', nameAr: 'إنستاباي', category: 'wallet' }
      ],
      moneyTransfer: [
        { id: 'western_union_eg', name: 'Western Union', nameAr: 'ويسترن يونيون', category: 'transfer', fee: 15 },
        { id: 'moneygram_eg', name: 'MoneyGram', nameAr: 'موني جرام', category: 'transfer', fee: 12 }
      ],
      insurance: [
        { id: 'misr_insurance', name: 'Misr Insurance', nameAr: 'مصر للتأمين', category: 'insurance' },
        { id: 'allianz_egypt', name: 'Allianz Egypt', nameAr: 'أليانز مصر', category: 'insurance' }
      ],
      loans: [
        { id: 'bank_loans_eg', name: 'Bank Loans', nameAr: 'القروض البنكية', category: 'loans' }
      ]
    }
  },

  // يمكن إضافة باقي الدول بنفس الطريقة...
  QA: {
    code: 'QA',
    name: 'Qatar',
    nameAr: 'دولة قطر',
    currency: 'QAR',
    flag: '🇶🇦',
    phoneCode: '+974',
    appName: 'Qatar Pay',
    appNameAr: 'قطر باي',
    banks: [
      { id: 'qnb', name: 'Qatar National Bank', nameAr: 'بنك قطر الوطني', category: 'bank' },
      { id: 'cbq', name: 'Commercial Bank of Qatar', nameAr: 'البنك التجاري القطري', category: 'bank' },
      { id: 'doha_bank', name: 'Doha Bank', nameAr: 'بنك الدوحة', category: 'bank' }
    ],
    utilities: {
      electricity: [
        { id: 'kahramaa', name: 'Qatar General Electricity & Water Corporation', nameAr: 'كهرماء', category: 'electricity', fee: 35 }
      ],
      water: [
        { id: 'kahramaa_water', name: 'Kahramaa Water', nameAr: 'مياه كهرماء', category: 'water', fee: 30 }
      ],
      gas: [
        { id: 'qatar_gas', name: 'Qatar Gas', nameAr: 'غاز قطر', category: 'gas', fee: 25 }
      ],
      heating: [
        { id: 'district_cooling_qa', name: 'District Cooling', nameAr: 'التبريد المركزي', category: 'heating', fee: 40 }
      ],
      sewage: [
        { id: 'ashghal', name: 'Ashghal', nameAr: 'أشغال', category: 'sewage', fee: 28 }
      ]
    },
    telecom: {
      mobile: [
        { id: 'ooredoo_qa', name: 'Ooredoo Qatar', nameAr: 'أوريدو قطر', category: 'mobile', fee: 15 },
        { id: 'vodafone_qa', name: 'Vodafone Qatar', nameAr: 'فودافون قطر', category: 'mobile', fee: 15 }
      ],
      internet: [
        { id: 'ooredoo_internet', name: 'Ooredoo Internet', nameAr: 'إنترنت أوريدو', category: 'internet', fee: 20 }
      ],
      landline: [
        { id: 'ooredoo_landline', name: 'Ooredoo Landline', nameAr: 'الهاتف الثابت - أوريدو', category: 'landline', fee: 18 }
      ],
      tv: [
        { id: 'beinsports', name: 'beIN Sports', nameAr: 'بي إن سبورتس', category: 'tv', fee: 35 }
      ]
    },
    government: {
      tax: [
        { id: 'tax_dept_qa', name: 'Tax Department', nameAr: 'دائرة الضرائب', category: 'tax', fee: 50 }
      ],
      traffic: [
        { id: 'traffic_dept_qa', name: 'Traffic Department', nameAr: 'إدارة المرور', category: 'traffic', fee: 45 }
      ],
      vehicles: [
        { id: 'vehicle_registration_qa', name: 'Vehicle Registration', nameAr: 'تسجيل المركبات', category: 'vehicles', fee: 150 }
      ],
      passport: [
        { id: 'moi_qatar', name: 'Ministry of Interior', nameAr: 'وزارة الداخلية', category: 'passport', fee: 100 }
      ],
      courts: [
        { id: 'courts_qa', name: 'Qatar Courts', nameAr: 'المحاكم القطرية', category: 'courts', fee: 60 }
      ],
      municipalities: [
        { id: 'doha_municipality', name: 'Doha Municipality', nameAr: 'بلدية الدوحة', category: 'municipalities', fee: 40 }
      ]
    },
    transport: {
      publicTransport: [
        { id: 'mowasalat', name: 'Mowasalat', nameAr: 'مواصلات', category: 'transport', fee: 30 },
        { id: 'doha_metro', name: 'Doha Metro', nameAr: 'مترو الدوحة', category: 'transport', fee: 25 }
      ],
      tollRoads: [
        { id: 'toll_roads_qa', name: 'Toll Roads', nameAr: 'الطرق المدفوعة', category: 'toll', fee: 20 }
      ],
      fuel: [
        { id: 'woqod', name: 'Woqod', nameAr: 'وقود', category: 'fuel', fee: 0 }
      ],
      parking: [
        { id: 'doha_parking', name: 'Doha Parking', nameAr: 'مواقف الدوحة', category: 'parking', fee: 12 }
      ]
    },
    financialServices: {
      digitalWallets: [
        { id: 'ooredoo_money', name: 'Ooredoo Money', nameAr: 'أوريدو موني', category: 'wallet' }
      ],
      moneyTransfer: [
        { id: 'western_union_qa', name: 'Western Union', nameAr: 'ويسترن يونيون', category: 'transfer', fee: 25 },
        { id: 'moneygram_qa', name: 'MoneyGram', nameAr: 'موني جرام', category: 'transfer', fee: 22 }
      ],
      insurance: [
        { id: 'qatar_insurance', name: 'Qatar Insurance', nameAr: 'قطر للتأمين', category: 'insurance' }
      ],
      loans: [
        { id: 'bank_loans_qa', name: 'Bank Loans', nameAr: 'القروض البنكية', category: 'loans' }
      ]
    }
  },

  // باقي الدول يمكن إضافتها بنفس النمط...
  KW: {
    code: 'KW',
    name: 'Kuwait',
    nameAr: 'دولة الكويت',
    currency: 'KWD',
    flag: '🇰🇼',
    phoneCode: '+965',
    appName: 'Kuwait Pay',
    appNameAr: 'الكويت باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  BH: {
    code: 'BH',
    name: 'Bahrain',
    nameAr: 'مملكة البحرين',
    currency: 'BHD',
    flag: '🇧🇭',
    phoneCode: '+973',
    appName: 'Bahrain Pay',
    appNameAr: 'البحرين باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  OM: {
    code: 'OM',
    name: 'Oman',
    nameAr: 'سلطنة عُمان',
    currency: 'OMR',
    flag: '🇴🇲',
    phoneCode: '+968',
    appName: 'Oman Pay',
    appNameAr: 'عُمان باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  LB: {
    code: 'LB',
    name: 'Lebanon',
    nameAr: 'الجمهورية اللبنانية',
    currency: 'LBP',
    flag: '🇱🇧',
    phoneCode: '+961',
    appName: 'Lebanon Pay',
    appNameAr: 'لبنان باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  IQ: {
    code: 'IQ',
    name: 'Iraq',
    nameAr: 'جمهورية العراق',
    currency: 'IQD',
    flag: '🇮🇶',
    phoneCode: '+964',
    appName: 'Iraq Pay',
    appNameAr: 'العراق باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  PS: {
    code: 'PS',
    name: 'Palestine',
    nameAr: 'دولة فلسطين',
    currency: 'JOD',
    flag: '🇵🇸',
    phoneCode: '+970',
    appName: 'Palestine Pay',
    appNameAr: 'فلسطين باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  DZ: {
    code: 'DZ',
    name: 'Algeria',
    nameAr: 'الجمهورية الجزائرية الديمقراطية الشعبية',
    currency: 'DZD',
    flag: '🇩🇿',
    phoneCode: '+213',
    appName: 'Algeria Pay',
    appNameAr: 'الجزائر باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  TN: {
    code: 'TN',
    name: 'Tunisia',
    nameAr: 'الجمهورية التونسية',
    currency: 'TND',
    flag: '🇹🇳',
    phoneCode: '+216',
    appName: 'Tunisia Pay',
    appNameAr: 'تونس باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  MA: {
    code: 'MA',
    name: 'Morocco',
    nameAr: 'المملكة المغربية',
    currency: 'MAD',
    flag: '🇲🇦',
    phoneCode: '+212',
    appName: 'Morocco Pay',
    appNameAr: 'المغرب باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  LY: {
    code: 'LY',
    name: 'Libya',
    nameAr: 'دولة ليبيا',
    currency: 'LYD',
    flag: '🇱🇾',
    phoneCode: '+218',
    appName: 'Libya Pay',
    appNameAr: 'ليبيا باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  SD: {
    code: 'SD',
    name: 'Sudan',
    nameAr: 'جمهورية السودان',
    currency: 'SDG',
    flag: '🇸🇩',
    phoneCode: '+249',
    appName: 'Sudan Pay',
    appNameAr: 'السودان باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  YE: {
    code: 'YE',
    name: 'Yemen',
    nameAr: 'الجمهورية اليمنية',
    currency: 'YER',
    flag: '🇾🇪',
    phoneCode: '+967',
    appName: 'Yemen Pay',
    appNameAr: 'اليمن باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  },

  TR: {
    code: 'TR',
    name: 'Turkey',
    nameAr: 'جمهورية تركيا',
    currency: 'TRY',
    flag: '🇹🇷',
    phoneCode: '+90',
    appName: 'Turkey Pay',
    appNameAr: 'تركيا باي',
    banks: [],
    utilities: { electricity: [], water: [], gas: [], heating: [], sewage: [] },
    telecom: { mobile: [], internet: [], landline: [], tv: [] },
    government: { tax: [], traffic: [], vehicles: [], passport: [], courts: [], municipalities: [] },
    transport: { publicTransport: [], tollRoads: [], fuel: [], parking: [] },
    financialServices: { digitalWallets: [], moneyTransfer: [], insurance: [], loans: [] }
  }
};

// تحديد الدولة الافتراضية
const getDefaultCountry = (): Country => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const locale = navigator.language || 'en';
  
  // تحديد الدولة حسب المنطقة الزمنية أو اللغة
  if (timezone.includes('Riyadh') || locale.includes('sa')) return 'SA';
  if (timezone.includes('Dubai') || locale.includes('ae')) return 'AE';
  if (timezone.includes('Doha') || locale.includes('qa')) return 'QA';
  if (timezone.includes('Kuwait') || locale.includes('kw')) return 'KW';
  if (timezone.includes('Bahrain') || locale.includes('bh')) return 'BH';
  if (timezone.includes('Muscat') || locale.includes('om')) return 'OM';
  if (timezone.includes('Amman') || locale.includes('jo')) return 'JO';
  if (timezone.includes('Damascus') || locale.includes('sy')) return 'SY';
  if (timezone.includes('Beirut') || locale.includes('lb')) return 'LB';
  if (timezone.includes('Baghdad') || locale.includes('iq')) return 'IQ';
  if (timezone.includes('Gaza') || timezone.includes('Hebron') || locale.includes('ps')) return 'PS';
  if (timezone.includes('Cairo') || locale.includes('eg')) return 'EG';
  if (timezone.includes('Algiers') || locale.includes('dz')) return 'DZ';
  if (timezone.includes('Tunis') || locale.includes('tn')) return 'TN';
  if (timezone.includes('Casablanca') || locale.includes('ma')) return 'MA';
  if (timezone.includes('Tripoli') || locale.includes('ly')) return 'LY';
  if (timezone.includes('Khartoum') || locale.includes('sd')) return 'SD';
  if (timezone.includes('Sanaa') || locale.includes('ye')) return 'YE';
  if (timezone.includes('Istanbul') || locale.includes('tr')) return 'TR';
  
  return 'SY'; // افتراضي
};

export function useCountry() {
  const [country, setCountry] = useState<Country>(() => {
    const saved = localStorage.getItem('preferred-country');
    return (saved as Country) || getDefaultCountry();
  });

  useEffect(() => {
    localStorage.setItem('preferred-country', country);
  }, [country]);

  const getCurrentCountryInfo = () => COUNTRIES[country];
  
  const getCountriesByRegion = () => {
    return {
      gulf: ['SA', 'AE', 'QA', 'KW', 'BH', 'OM'] as Country[],
      levant: ['JO', 'SY', 'LB', 'IQ', 'PS'] as Country[],
      africa: ['EG', 'DZ', 'TN', 'MA', 'LY', 'SD'] as Country[],
      other: ['YE', 'TR'] as Country[]
    };
  };

  const getServicesByCategory = (category: string) => {
    const countryInfo = getCurrentCountryInfo();
    
    switch (category) {
      case 'utilities':
        return [
          ...countryInfo.utilities.electricity,
          ...countryInfo.utilities.water,
          ...countryInfo.utilities.gas,
          ...countryInfo.utilities.heating,
          ...countryInfo.utilities.sewage
        ];
      case 'telecom':
        return [
          ...countryInfo.telecom.mobile,
          ...countryInfo.telecom.internet,
          ...countryInfo.telecom.landline,
          ...countryInfo.telecom.tv
        ];
      case 'government':
        return [
          ...countryInfo.government.tax,
          ...countryInfo.government.traffic,
          ...countryInfo.government.vehicles,
          ...countryInfo.government.passport,
          ...countryInfo.government.courts,
          ...countryInfo.government.municipalities
        ];
      case 'transport':
        return [
          ...countryInfo.transport.publicTransport,
          ...countryInfo.transport.tollRoads,
          ...countryInfo.transport.fuel,
          ...countryInfo.transport.parking
        ];
      case 'financial':
        return [
          ...countryInfo.financialServices.digitalWallets,
          ...countryInfo.financialServices.moneyTransfer,
          ...countryInfo.financialServices.insurance,
          ...countryInfo.financialServices.loans
        ];
      default:
        return [];
    }
  };

  return {
    country,
    setCountry,
    countries: COUNTRIES,
    getCurrentCountryInfo,
    getCountriesByRegion,
    getServicesByCategory,
    getDefaultCountry
  };
}