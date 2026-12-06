import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';
import { useNotifications } from '../context/NotificationContext';
import { useCurrency } from '../context/CurrencyContext';
import { useCountry } from '../context/CountryContext';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }: any) => {
  const { t, language } = useLanguage();
  const { unreadCount } = useNotifications();
  const { formatAmount } = useCurrency();
  const { getCurrentCountryInfo } = useCountry();
  const [showBalance, setShowBalance] = useState(true);

  const countryInfo = getCurrentCountryInfo();

  const quickActions = [
    {
      icon: 'send',
      label: t('sendMoney'),
      color: '#3B82F6',
      screen: 'Transfer',
    },
    {
      icon: 'card',
      label: t('payBills'),
      color: '#10B981',
      screen: 'Bills',
    },
    {
      icon: 'add-circle',
      label: t('buyLoad'),
      color: '#F59E0B',
      screen: 'QuickRecharge',
    },
  ];

  const services = [
    { icon: 'water', label: language === 'ar' ? 'المياه' : 'Water', color: '#3B82F6' },
    { icon: 'flash', label: language === 'ar' ? 'الكهرباء' : 'Electricity', color: '#EAB308' },
    { icon: 'flame', label: language === 'ar' ? 'الغاز' : 'Gas', color: '#F97316' },
    { icon: 'phone-portrait', label: language === 'ar' ? 'الاتصالات' : 'Telecom', color: '#8B5CF6' },
  ];

  const recentTransactions = [
    {
      id: '1',
      type: 'send',
      amount: 2500,
      recipient: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed',
      date: '2025-01-15',
      status: 'completed',
    },
    {
      id: '2',
      type: 'bill',
      amount: 1200,
      recipient: language === 'ar' ? 'فاتورة الكهرباء' : 'Electricity Bill',
      date: '2025-01-14',
      status: 'completed',
    },
    {
      id: '3',
      type: 'receive',
      amount: 5000,
      recipient: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed',
      date: '2025-01-13',
      status: 'completed',
    },
  ];

  const handlePress = (screen?: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (screen) {
      navigation.navigate(screen);
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'send': return 'arrow-up-circle';
      case 'receive': return 'arrow-down-circle';
      case 'bill': return 'card';
      default: return 'swap-horizontal';
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'send': return '#EF4444';
      case 'receive': return '#10B981';
      case 'bill': return '#3B82F6';
      default: return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />
      
      {/* Header */}
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={styles.flagContainer}>
              <Text style={styles.flag}>{countryInfo.flag}</Text>
            </View>
            <View>
              <Text style={styles.appName}>
                {language === 'ar' ? countryInfo.appNameAr : countryInfo.appName}
              </Text>
              <Text style={styles.greeting}>
                {language === 'ar' ? 'مرحباً أحمد' : 'Hello Ahmed'}
              </Text>
            </View>
          </View>
          
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => handlePress()}
            >
              <Ionicons name="notifications" size={24} color="white" />
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => handlePress()}
            >
              <Ionicons name="globe" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <LinearGradient
            colors={['#1E40AF', '#3B82F6']}
            style={styles.balanceCard}
          >
            <View style={styles.balanceHeader}>
              <View>
                <Text style={styles.balanceLabel}>{t('totalBalance')}</Text>
                <Text style={styles.balanceAmount}>
                  {showBalance ? formatAmount(48520) : '••••••'}
                </Text>
                <Text style={styles.balanceSubtext}>
                  {language === 'ar' ? 'العملة الحالية' : 'Current Currency'}: SYP
                </Text>
              </View>
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => {
                  handlePress();
                  setShowBalance(!showBalance);
                }}
              >
                <Ionicons
                  name={showBalance ? 'eye' : 'eye-off'}
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            
            <View style={styles.balanceFooter}>
              <View>
                <Text style={styles.balanceFooterLabel}>
                  {language === 'ar' ? 'الشهر الماضي' : 'Last Month'}
                </Text>
                <Text style={styles.balanceFooterValue}>+12.5%</Text>
              </View>
              <View style={styles.balanceFooterRight}>
                <Text style={styles.balanceFooterLabel}>
                  {language === 'ar' ? 'رقم المحفظة' : 'Wallet ID'}
                </Text>
                <Text style={styles.walletId}>SP-7841</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Summary Cards */}
        <Animated.View entering={FadeInDown.delay(300)} style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>
                {language === 'ar' ? 'هذا الشهر' : 'This Month'}
              </Text>
              <Text style={styles.summaryAmount}>{formatAmount(42500)}</Text>
              <Text style={styles.summarySubtext}>
                {language === 'ar' ? 'إجمالي الإنفاق' : 'Total Spending'}
              </Text>
            </View>
            <View style={[styles.summaryIcon, { backgroundColor: '#EBF4FF' }]}>
              <Ionicons name="arrow-up" size={20} color="#3B82F6" />
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>
                {language === 'ar' ? 'فواتير معلقة' : 'Pending Bills'}
              </Text>
              <Text style={[styles.summaryAmount, { color: '#F59E0B' }]}>3</Text>
              <Text style={styles.summarySubtext}>
                {language === 'ar' ? 'تحتاج دفع' : 'Need Payment'}
              </Text>
            </View>
            <View style={[styles.summaryIcon, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="card" size={20} color="#F59E0B" />
            </View>
          </View>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.delay(400)}>
          <Text style={styles.sectionTitle}>{t('quickActions')}</Text>
          <View style={styles.quickActionsContainer}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickActionCard}
                onPress={() => handlePress(action.screen)}
                activeOpacity={0.8}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon as any} size={28} color="white" />
                </View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Services */}
        <Animated.View entering={FadeInDown.delay(500)}>
          <Text style={styles.sectionTitle}>
            {language === 'ar' ? 'الخدمات' : 'Services'}
          </Text>
          <View style={styles.servicesContainer}>
            {services.map((service, index) => (
              <TouchableOpacity
                key={index}
                style={styles.serviceCard}
                onPress={() => handlePress('Bills')}
                activeOpacity={0.8}
              >
                <View style={[styles.serviceIcon, { backgroundColor: service.color }]}>
                  <Ionicons name={service.icon as any} size={20} color="white" />
                </View>
                <Text style={styles.serviceLabel}>{service.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Recent Transactions */}
        <Animated.View entering={FadeInDown.delay(600)}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.sectionTitle}>{t('recentTransactions')}</Text>
            <TouchableOpacity onPress={() => handlePress('History')}>
              <Text style={styles.viewAllText}>
                {language === 'ar' ? 'عرض الكل' : 'View All'}
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.transactionsContainer}>
            {recentTransactions.map((transaction, index) => (
              <TouchableOpacity
                key={transaction.id}
                style={styles.transactionCard}
                onPress={() => handlePress()}
                activeOpacity={0.8}
              >
                <View style={styles.transactionLeft}>
                  <View style={styles.transactionIconContainer}>
                    <Ionicons
                      name={getTransactionIcon(transaction.type) as any}
                      size={20}
                      color={getTransactionColor(transaction.type)}
                    />
                  </View>
                  <View>
                    <Text style={styles.transactionRecipient}>
                      {transaction.recipient}
                    </Text>
                    <Text style={styles.transactionDate}>{transaction.date}</Text>
                  </View>
                </View>
                
                <View style={styles.transactionRight}>
                  <Text
                    style={[
                      styles.transactionAmount,
                      { color: getTransactionColor(transaction.type) },
                    ]}
                  >
                    {transaction.type === 'receive' ? '+' : '-'}
                    {transaction.amount.toLocaleString()} SYP
                  </Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>
                      {transaction.status === 'completed'
                        ? language === 'ar' ? 'مكتملة' : 'Completed'
                        : language === 'ar' ? 'معلقة' : 'Pending'}
                    </Text>
                  </View>
                </View>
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
    backgroundColor: '#1E40AF',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagContainer: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  flag: {
    fontSize: 20,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  balanceCard: {
    borderRadius: 24,
    padding: 24,
    marginTop: 20,
    marginBottom: 20,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
  },
  balanceAmount: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
  },
  balanceSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 4,
  },
  eyeButton: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceFooterLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  balanceFooterValue: {
    color: '#10B981',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  balanceFooterRight: {
    alignItems: 'flex-end',
  },
  walletId: {
    color: 'white',
    fontSize: 12,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryContent: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 2,
  },
  summarySubtext: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  quickActionIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  serviceCard: {
    width: (width - 56) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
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
    marginRight: 12,
  },
  serviceLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    flex: 1,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
  },
  transactionsContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  transactionRecipient: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    color: '#065F46',
    fontWeight: '500',
  },
});

export default DashboardScreen;