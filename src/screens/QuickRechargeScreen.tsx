import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';

const QuickRechargeScreen = ({ navigation }: any) => {
  const { language } = useLanguage();
  const { formatAmount, currentCurrency } = useCurrency();
  const [activeService, setActiveService] = useState('');
  const [step, setStep] = useState(1);
  const [rechargeData, setRechargeData] = useState({
    serviceType: '',
    category: '',
    value: '',
    phoneOrId: '',
    depositType: ''
  });

  const services = [
    {
      id: 'digital_vouchers',
      icon: 'game-controller',
      title: language === 'ar' ? 'القسائم الإلكترونية' : 'Digital Vouchers',
      desc: language === 'ar' ? 'شحن الألعاب والاشتراكات' : 'Games & Subscriptions',
      color: '#8B5CF6'
    },
    {
      id: 'e_wallets',
      icon: 'card',
      title: language === 'ar' ? 'المحافظ الإلكترونية' : 'E-Wallets',
      desc: language === 'ar' ? 'مزودي خدمات الدفع' : 'Payment Service Providers',
      color: '#3B82F6'
    },
    {
      id: 'phone_cards',
      icon: 'phone-portrait',
      title: language === 'ar' ? 'بطاقات الهاتف' : 'Phone Cards',
      desc: language === 'ar' ? 'شحن رصيد الجوال' : 'Mobile Credit Recharge',
      color: '#10B981'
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
    ]
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleServiceSelect = (serviceId: string) => {
    setActiveService(serviceId);
    setStep(2);
    setRechargeData({ ...rechargeData, serviceType: serviceId });
  };

  const handleRecharge = () => {
    Alert.alert(
      language === 'ar' ? 'تم الشحن بنجاح!' : 'Recharge Successful!',
      language === 'ar'
        ? 'تم تنفيذ العملية بنجاح وسيتم التفعيل خلال دقائق'
        : 'Operation completed successfully and will be activated within minutes',
      [
        {
          text: 'OK',
          onPress: () => {
            setStep(1);
            setActiveService('');
            setRechargeData({
              serviceType: '',
              category: '',
              value: '',
              phoneOrId: '',
              depositType: ''
            });
            navigation.goBack();
          },
        },
      ]
    );
  };

  const renderServiceSelection = () => (
    <Animated.View entering={FadeInDown.delay(200)}>
      <Text style={styles.title}>
        {language === 'ar' ? 'الشحن السريع' : 'Quick Recharge'}
      </Text>
      
      {services.map((service) => (
        <TouchableOpacity
          key={service.id}
          style={styles.serviceCard}
          onPress={() => {
            handlePress();
            handleServiceSelect(service.id);
          }}
          activeOpacity={0.8}
        >
          <View style={[styles.serviceIcon, { backgroundColor: service.color }]}>
            <Ionicons name={service.icon as any} size={24} color="white" />
          </View>
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={styles.serviceDesc}>{service.desc}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>
      ))}
    </Animated.View>
  );

  const renderDigitalVouchersForm = () => (
    <Animated.View entering={FadeInDown.delay(200)}>
      <Text style={styles.title}>
        {language === 'ar' ? 'القسائم الإلكترونية' : 'Digital Vouchers'}
      </Text>

      <View style={styles.formCard}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>
            {language === 'ar' ? 'نوع القسيمة' : 'Voucher Type'}
          </Text>
          <View style={styles.categoryGrid}>
            {digitalVouchers.games.slice(0, 4).map((game) => (
              <TouchableOpacity
                key={game.id}
                style={[
                  styles.categoryButton,
                  rechargeData.category === game.id && styles.selectedCategory
                ]}
                onPress={() => {
                  handlePress();
                  setRechargeData({ ...rechargeData, category: game.id });
                }}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.categoryButtonText,
                  rechargeData.category === game.id && styles.selectedCategoryText
                ]}>
                  {game.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {rechargeData.category && (
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              {language === 'ar' ? 'القيمة' : 'Value'} ({currentCurrency.symbol})
            </Text>
            <View style={styles.valueGrid}>
              {digitalVouchers.games
                .find(game => game.id === rechargeData.category)
                ?.values.map(value => (
                  <TouchableOpacity
                    key={value}
                    style={[
                      styles.valueButton,
                      rechargeData.value === value.toString() && styles.selectedValue
                    ]}
                    onPress={() => {
                      handlePress();
                      setRechargeData({ ...rechargeData, value: value.toString() });
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={[
                      styles.valueButtonText,
                      rechargeData.value === value.toString() && styles.selectedValueText
                    ]}>
                      {formatAmount(value)}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        )}

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>
            {language === 'ar' ? 'رقم الهاتف أو معرف اللعبة' : 'Phone Number or Game ID'}
          </Text>
          <TextInput
            style={styles.input}
            value={rechargeData.phoneOrId}
            onChangeText={(text) => setRechargeData({ ...rechargeData, phoneOrId: text })}
            placeholder={language === 'ar' ? 'أدخل الرقم أو المعرف' : 'Enter number or ID'}
          />
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.rechargeButton,
          (!rechargeData.category || !rechargeData.value || !rechargeData.phoneOrId) && styles.disabledButton
        ]}
        onPress={() => {
          handlePress();
          handleRecharge();
        }}
        disabled={!rechargeData.category || !rechargeData.value || !rechargeData.phoneOrId}
        activeOpacity={0.8}
      >
        <Text style={styles.rechargeButtonText}>
          {language === 'ar' ? 'شحن الآن' : 'Recharge Now'}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            handlePress();
            if (step > 1) {
              setStep(1);
              setActiveService('');
            } else {
              navigation.goBack();
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {step === 1 
            ? (language === 'ar' ? 'الشحن السريع' : 'Quick Recharge')
            : (language === 'ar' ? 'تفاصيل الشحن' : 'Recharge Details')
          }
        </Text>
        <View style={styles.placeholder} />
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {step === 1 && renderServiceSelection()}
        {step === 2 && activeService === 'digital_vouchers' && renderDigitalVouchersForm()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 14,
    color: '#6B7280',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryButton: {
    width: '48%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginBottom: 8,
    alignItems: 'center',
  },
  selectedCategory: {
    borderColor: '#3B82F6',
    backgroundColor: '#EBF4FF',
  },
  categoryButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
  },
  selectedCategoryText: {
    color: '#3B82F6',
  },
  valueGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  valueButton: {
    width: '30%',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginBottom: 8,
    alignItems: 'center',
  },
  selectedValue: {
    borderColor: '#3B82F6',
    backgroundColor: '#EBF4FF',
  },
  valueButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  selectedValueText: {
    color: '#3B82F6',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#F9FAFB',
  },
  rechargeButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  rechargeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default QuickRechargeScreen;