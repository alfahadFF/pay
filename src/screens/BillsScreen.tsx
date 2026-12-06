import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';

const { width } = Dimensions.get('window');

const BillsScreen = ({ navigation }: any) => {
  const { t, language } = useLanguage();
  const { formatAmount } = useCurrency();

  const billCategories = [
    {
      id: 'qr_scan',
      title: language === 'ar' ? 'مسح الكود' : 'Scan QR Code',
      icon: 'qr-code',
      color: '#8B5CF6',
    },
    {
      id: 'utilities',
      title: language === 'ar' ? 'الخدمات الأساسية' : 'Utilities',
      icon: 'flash',
      color: '#EAB308',
    },
    {
      id: 'telecom',
      title: language === 'ar' ? 'الاتصالات' : 'Telecommunications',
      icon: 'phone-portrait',
      color: '#8B5CF6',
    },
    {
      id: 'government',
      title: language === 'ar' ? 'الحكومي' : 'Government',
      icon: 'business',
      color: '#EF4444',
    },
    {
      id: 'education',
      title: language === 'ar' ? 'التعليم' : 'Education',
      icon: 'school',
      color: '#10B981',
    },
    {
      id: 'health',
      title: language === 'ar' ? 'الصحة' : 'Health',
      icon: 'medical',
      color: '#EC4899',
    },
  ];

  const upcomingBills = [
    {
      id: '1',
      type: 'electricity',
      provider: language === 'ar' ? 'وزارة الكهرباء' : 'Ministry of Electricity',
      amount: 85,
      dueDate: '2025-01-20',
      status: 'pending',
    },
    {
      id: '2',
      type: 'telecom',
      provider: 'Syriatel',
      amount: 120,
      dueDate: '2025-01-22',
      status: 'pending',
    },
  ];

  const handlePress = (categoryId?: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (categoryId === 'qr_scan') {
      navigation.navigate('QRScanner');
    }
  };

  const getBillIcon = (type: string) => {
    switch (type) {
      case 'electricity': return 'flash';
      case 'telecom': return 'phone-portrait';
      case 'water': return 'water';
      default: return 'card';
    }
  };

  const getBillColor = (type: string) => {
    switch (type) {
      case 'electricity': return '#EAB308';
      case 'telecom': return '#8B5CF6';
      case 'water': return '#3B82F6';
      default: return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            handlePress();
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('billPayments')}</Text>
        <View style={styles.placeholder} />
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Upcoming Bills */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <Text style={styles.sectionTitle}>
            {language === 'ar' ? 'الفواتير المستحقة' : 'Upcoming Bills'}
          </Text>
          {upcomingBills.map((bill) => (
            <TouchableOpacity
              key={bill.id}
              style={styles.billCard}
              onPress={() => handlePress()}
              activeOpacity={0.8}
            >
              <View style={styles.billLeft}>
                <View style={[styles.billIcon, { backgroundColor: getBillColor(bill.type) }]}>
                  <Ionicons name={getBillIcon(bill.type) as any} size={20} color="white" />
                </View>
                <View>
                  <Text style={styles.billProvider}>{bill.provider}</Text>
                  <Text style={styles.billDueDate}>
                    {language === 'ar' ? 'مستحق في' : 'Due'} {bill.dueDate}
                  </Text>
                </View>
              </View>
              <View style={styles.billRight}>
                <Text style={styles.billAmount}>{formatAmount(bill.amount)}</Text>
                <TouchableOpacity style={styles.payButton} onPress={() => handlePress()}>
                  <Text style={styles.payButtonText}>
                    {language === 'ar' ? 'ادفع الآن' : 'Pay Now'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Categories */}
        <Animated.View entering={FadeInDown.delay(300)}>
          <Text style={styles.sectionTitle}>
            {language === 'ar' ? 'أنواع الفواتير' : 'Bill Categories'}
          </Text>
          <View style={styles.categoriesContainer}>
            {billCategories.map((category, index) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => handlePress(category.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Ionicons name={category.icon as any} size={24} color="white" />
                </View>
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  billCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  billLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  billIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  billProvider: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  billDueDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  billRight: {
    alignItems: 'flex-end',
  },
  billAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  payButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  payButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryCard: {
    width: (width - 56) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
});

export default BillsScreen;