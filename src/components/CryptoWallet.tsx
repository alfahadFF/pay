import React, { useState } from 'react';
import { Bitcoin, TrendingUp, TrendingDown, Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

interface CryptoCurrency {
  symbol: string;
  name: string;
  nameAr: string;
  balance: number;
  usdValue: number;
  change24h: number;
  icon: string;
}

const CryptoWallet: React.FC = () => {
  const { language } = useLanguage();
  const [showBalances, setShowBalances] = useState(false);

  const cryptoAssets: CryptoCurrency[] = [
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      nameAr: 'بيتكوين',
      balance: 0.00234,
      usdValue: 234.50,
      change24h: 2.34,
      icon: '₿'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      nameAr: 'إيثيريوم',
      balance: 0.1567,
      usdValue: 156.78,
      change24h: -1.23,
      icon: 'Ξ'
    },
    {
      symbol: 'USDT',
      name: 'Tether',
      nameAr: 'تيثر',
      balance: 500.00,
      usdValue: 500.00,
      change24h: 0.01,
      icon: '₮'
    }
  ];

  const totalValue = cryptoAssets.reduce((sum, asset) => sum + asset.usdValue, 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mr-3">
            <Bitcoin className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'المحفظة الرقمية' : 'Crypto Wallet'}
            </h3>
            <p className="text-sm text-gray-600">
              {language === 'ar' ? 'العملات المشفرة' : 'Digital Assets'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {showBalances ? <EyeOff className="w-4 h-4 text-gray-600" /> : <Eye className="w-4 h-4 text-gray-600" />}
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Plus className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Total Portfolio Value */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-4 mb-6 border border-orange-200">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-1">
            {language === 'ar' ? 'إجمالي المحفظة' : 'Total Portfolio'}
          </p>
          <p className="text-2xl font-bold text-gray-900">
            {showBalances ? `$${totalValue.toFixed(2)}` : '••••••'}
          </p>
          <div className="flex items-center justify-center mt-2">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 font-medium text-sm">+5.67%</span>
            <span className="text-gray-500 text-sm ml-1">
              {language === 'ar' ? 'اليوم' : 'today'}
            </span>
          </div>
        </div>
      </div>

      {/* Crypto Assets */}
      <div className="space-y-3">
        {cryptoAssets.map((asset, index) => (
          <motion.div
            key={asset.symbol}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">{asset.icon}</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">
                  {language === 'ar' ? asset.nameAr : asset.name}
                </h4>
                <p className="text-sm text-gray-600">{asset.symbol}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-medium text-gray-900">
                {showBalances ? `$${asset.usdValue.toFixed(2)}` : '••••'}
              </p>
              <div className="flex items-center justify-end">
                {asset.change24h >= 0 ? (
                  <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                )}
                <span className={`text-xs font-medium ${
                  asset.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
            <ArrowDownLeft className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'شراء' : 'Buy'}
          </button>
          <button className="flex items-center justify-center bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
            <ArrowUpRight className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'بيع' : 'Sell'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CryptoWallet;