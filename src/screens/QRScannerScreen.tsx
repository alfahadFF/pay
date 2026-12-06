import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera } from 'expo-camera';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';

const { width, height } = Dimensions.get('window');

const QRScannerScreen = ({ navigation }: any) => {
  const { language } = useLanguage();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [flashOn, setFlashOn] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }: any) => {
    setScanned(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Simulate bill data parsing
    const billData = {
      merchant: language === 'ar' ? 'مطعم الشام' : 'Al-Sham Restaurant',
      amount: 8500,
      items: [
        { name: language === 'ar' ? 'شاورما لحم' : 'Meat Shawarma', price: 3500 },
        { name: language === 'ar' ? 'عصير برتقال' : 'Orange Juice', price: 2000 },
        { name: language === 'ar' ? 'سلطة فتوش' : 'Fattoush Salad', price: 2500 },
        { name: language === 'ar' ? 'خدمة' : 'Service', price: 500 }
      ],
      date: new Date().toLocaleDateString(),
      billNumber: 'SCAN-' + Date.now(),
      type: 'restaurant',
      rawData: data
    };

    Alert.alert(
      language === 'ar' ? 'تم مسح الكود بنجاح' : 'QR Code Scanned Successfully',
      language === 'ar' 
        ? `تم العثور على فاتورة من ${billData.merchant}\nالمبلغ: ${billData.amount.toLocaleString()} ل.س`
        : `Found bill from ${billData.merchant}\nAmount: ${billData.amount.toLocaleString()} SYP`,
      [
        {
          text: language === 'ar' ? 'مسح مرة أخرى' : 'Scan Again',
          onPress: () => setScanned(false),
        },
        {
          text: language === 'ar' ? 'دفع الآن' : 'Pay Now',
          onPress: () => {
            Alert.alert(
              language === 'ar' ? 'تم الدفع بنجاح!' : 'Payment Successful!',
              language === 'ar' 
                ? 'تم دفع الفاتورة بنجاح'
                : 'Bill paid successfully',
              [
                {
                  text: 'OK',
                  onPress: () => navigation.goBack(),
                },
              ]
            );
          },
        },
      ]
    );
  };

  const toggleFlash = () => {
    setFlashOn(!flashOn);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleDemoScan = (type: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const demoData = {
      restaurant: {
        merchant: language === 'ar' ? 'مطعم الشام' : 'Al-Sham Restaurant',
        amount: 8500,
        type: 'restaurant'
      },
      supermarket: {
        merchant: language === 'ar' ? 'سوبرماركت الأهرام' : 'Al-Ahram Supermarket',
        amount: 15750,
        type: 'supermarket'
      },
      pharmacy: {
        merchant: language === 'ar' ? 'صيدلية النور' : 'Al-Nour Pharmacy',
        amount: 4200,
        type: 'pharmacy'
      }
    };

    const data = demoData[type as keyof typeof demoData];
    handleBarCodeScanned({ type: 'qr', data: JSON.stringify(data) });
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          {language === 'ar' ? 'طلب إذن الكاميرا...' : 'Requesting camera permission...'}
        </Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          {language === 'ar' ? 'لا يوجد إذن للوصول للكاميرا' : 'No access to camera'}
        </Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={() => BarCodeScanner.requestPermissionsAsync()}
        >
          <Text style={styles.permissionButtonText}>
            {language === 'ar' ? 'طلب الإذن' : 'Request Permission'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {language === 'ar' ? 'مسح الكود' : 'Scan Code'}
        </Text>
        <TouchableOpacity style={styles.flashButton} onPress={toggleFlash}>
          <Ionicons
            name={flashOn ? 'flash' : 'flash-off'}
            size={24}
            color="white"
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Camera */}
      <View style={styles.cameraContainer}>
        <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={styles.camera}
          flashMode={flashOn ? 'torch' : 'off'}
        />
        
        {/* Scanning Overlay */}
        <View style={styles.overlay}>
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
        </View>
      </View>

      {/* Instructions */}
      <Animated.View entering={FadeInDown.delay(200)} style={styles.instructionsContainer}>
        <Text style={styles.instructionsTitle}>
          {language === 'ar' ? 'تعليمات المسح' : 'Scanning Instructions'}
        </Text>
        <View style={styles.instructionsList}>
          <Text style={styles.instructionItem}>
            • {language === 'ar' ? 'تأكد من وضوح الإضاءة' : 'Ensure good lighting'}
          </Text>
          <Text style={styles.instructionItem}>
            • {language === 'ar' ? 'اجعل الكود في وسط الإطار' : 'Center the code in the frame'}
          </Text>
          <Text style={styles.instructionItem}>
            • {language === 'ar' ? 'حافظ على ثبات الجهاز' : 'Keep device steady'}
          </Text>
        </View>
      </Animated.View>

      {/* Demo Buttons */}
      <Animated.View entering={FadeInDown.delay(300)} style={styles.demoContainer}>
        <Text style={styles.demoTitle}>
          {language === 'ar' ? 'تجربة أنواع مختلفة من الفواتير:' : 'Try different bill types:'}
        </Text>
        
        <View style={styles.demoButtons}>
          <TouchableOpacity
            style={[styles.demoButton, { backgroundColor: '#EF4444' }]}
            onPress={() => handleDemoScan('restaurant')}
            activeOpacity={0.8}
          >
            <Text style={styles.demoButtonText}>
              🍕 {language === 'ar' ? 'مطعم' : 'Restaurant'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.demoButton, { backgroundColor: '#10B981' }]}
            onPress={() => handleDemoScan('supermarket')}
            activeOpacity={0.8}
          >
            <Text style={styles.demoButtonText}>
              🛒 {language === 'ar' ? 'سوبرماركت' : 'Supermarket'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.demoButton, { backgroundColor: '#3B82F6' }]}
            onPress={() => handleDemoScan('pharmacy')}
            activeOpacity={0.8}
          >
            <Text style={styles.demoButtonText}>
              💊 {language === 'ar' ? 'صيدلية' : 'Pharmacy'}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  flashButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#3B82F6',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  instructionsContainer: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 8,
  },
  instructionsList: {
    marginLeft: 8,
  },
  instructionItem: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  demoContainer: {
    backgroundColor: 'rgba(0,0,0,0.9)',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
    marginBottom: 16,
  },
  demoButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  demoButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  demoButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  message: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  permissionButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QRScannerScreen;