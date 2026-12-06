import React, { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { ArrowLeft, QrCode, Camera, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

interface QRScannerProps {
  onScan: (billData: any) => void;
  onBack: () => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScan, onBack }) => {
  const { language } = useLanguage();

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      },
      false
    );

    const onScanSuccess = (decodedText: string, decodedResult: any) => {
      // Parse the scanned data and create bill
      try {
        const billData = JSON.parse(decodedText);
        onScan({
          merchant: billData.merchant || (language === 'ar' ? 'متجر غير محدد' : 'Unknown Store'),
          amount: billData.amount || 0,
          items: billData.items || [],
          date: new Date().toLocaleDateString(),
          billNumber: billData.billNumber || 'SCAN-' + Date.now(),
          type: billData.type || 'general'
        });
        scanner.clear();
      } catch (error) {
        // If not JSON, treat as simple bill
        onScan({
          merchant: language === 'ar' ? 'فاتورة ممسوحة' : 'Scanned Bill',
          amount: Math.floor(Math.random() * 20000) + 5000, // Random amount for demo
          items: [
            { name: language === 'ar' ? 'خدمة' : 'Service', price: Math.floor(Math.random() * 15000) + 3000 },
            { name: language === 'ar' ? 'ضريبة' : 'Tax', price: Math.floor(Math.random() * 5000) + 1000 }
          ],
          date: new Date().toLocaleDateString(),
          billNumber: 'SCAN-' + Date.now(),
          type: 'scanned',
          rawData: decodedText
        });
        scanner.clear();
      }
    };

    const onScanFailure = (error: any) => {
      // Handle scan failure silently
    };

    scanner.render(onScanSuccess, onScanFailure);

    return () => {
      scanner.clear().catch(console.error);
    };
  }, [language, onScan]);

  const handleDemoScan = (type: string) => {
    const demoData = {
      restaurant: {
        merchant: language === 'ar' ? 'مطعم الشام' : 'Al-Sham Restaurant',
        amount: 8500,
        items: [
          { name: language === 'ar' ? 'شاورما لحم' : 'Meat Shawarma', price: 3500 },
          { name: language === 'ar' ? 'عصير برتقال' : 'Orange Juice', price: 2000 },
          { name: language === 'ar' ? 'سلطة فتوش' : 'Fattoush Salad', price: 2500 },
          { name: language === 'ar' ? 'خدمة' : 'Service', price: 500 }
        ],
        date: new Date().toLocaleDateString(),
        billNumber: 'REST-2025-001234',
        type: 'restaurant'
      },
      supermarket: {
        merchant: language === 'ar' ? 'سوبرماركت الأهرام' : 'Al-Ahram Supermarket',
        amount: 15750,
        items: [
          { name: language === 'ar' ? 'خضروات وفواكه' : 'Fruits & Vegetables', price: 8500 },
          { name: language === 'ar' ? 'منتجات ألبان' : 'Dairy Products', price: 4250 },
          { name: language === 'ar' ? 'مواد تنظيف' : 'Cleaning Supplies', price: 3000 }
        ],
        date: new Date().toLocaleDateString(),
        billNumber: 'SUP-2025-001234',
        type: 'supermarket'
      },
      pharmacy: {
        merchant: language === 'ar' ? 'صيدلية النور' : 'Al-Nour Pharmacy',
        amount: 4200,
        items: [
          { name: language === 'ar' ? 'دواء للضغط' : 'Blood Pressure Medicine', price: 2500 },
          { name: language === 'ar' ? 'فيتامينات' : 'Vitamins', price: 1200 },
          { name: language === 'ar' ? 'كمامات طبية' : 'Medical Masks', price: 500 }
        ],
        date: new Date().toLocaleDateString(),
        billNumber: 'PHA-2025-001234',
        type: 'pharmacy'
      }
    };

    onScan(demoData[type as keyof typeof demoData]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center mb-6">
        <button 
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">
          {language === 'ar' ? 'مسح الكود' : 'Scan Code'}
        </h2>
      </div>

      {/* QR Code Scanner */}
      <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
        <div 
          id="qr-reader" 
          className="w-full"
          style={{ minHeight: '300px' }}
        />
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 rounded-xl p-4">
        <h3 className="font-semibold text-blue-900 mb-2">
          {language === 'ar' ? 'تعليمات المسح' : 'Scanning Instructions'}
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• {language === 'ar' ? 'تأكد من وضوح الإضاءة' : 'Ensure good lighting'}</li>
          <li>• {language === 'ar' ? 'اجعل الكود في وسط الإطار' : 'Center the code in the frame'}</li>
          <li>• {language === 'ar' ? 'حافظ على ثبات الجهاز' : 'Keep device steady'}</li>
          <li>• {language === 'ar' ? 'يدعم جميع أنواع الأكواد والفواتير' : 'Supports all types of codes and bills'}</li>
        </ul>
      </div>

      {/* Manual Entry Option */}
      <div className="text-center">
        <p className="text-gray-600 mb-4">
          {language === 'ar' ? 'لا يمكن مسح الكود؟' : "Can't scan the code?"}
        </p>
        <button
          onClick={() => handleDemoScan('restaurant')}
          className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          {language === 'ar' ? 'إدخال يدوي' : 'Manual Entry'}
        </button>
      </div>

      {/* Demo Scan Buttons - Multiple Types */}
      <div className="space-y-3">
        <p className="text-center text-gray-600 font-medium">
          {language === 'ar' ? 'تجربة أنواع مختلفة من الفواتير:' : 'Try different bill types:'}
        </p>
        
        <button
          onClick={() => handleDemoScan('restaurant')}
          className="w-full bg-red-500 text-white py-3 rounded-xl font-medium hover:bg-red-600 transition-colors"
        >
          🍕 {language === 'ar' ? 'تجربة فاتورة مطعم' : 'Demo Restaurant Bill'}
        </button>

        <button
          onClick={() => handleDemoScan('supermarket')}
          className="w-full bg-green-500 text-white py-3 rounded-xl font-medium hover:bg-green-600 transition-colors"
        >
          🛒 {language === 'ar' ? 'تجربة فاتورة سوبرماركت' : 'Demo Supermarket Bill'}
        </button>

        <button
          onClick={() => handleDemoScan('pharmacy')}
          className="w-full bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors"
        >
          💊 {language === 'ar' ? 'تجربة فاتورة صيدلية' : 'Demo Pharmacy Bill'}
        </button>
      </div>
    </motion.div>
  );
};

export default QRScanner;