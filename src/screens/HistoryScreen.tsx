import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';

const HistoryScreen = ({ navigation }: any) => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const transactions = [
    {
      id: '1',
      type: 'send',
      amount: 25,
      recipient: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed',
      date: '2025-01-15',
      time: '14:30',
      status: 'completed',
    },
    {
      id: '2',
      type: 'bill',
      amount: 12,
      recipient: language === 'ar' ? 'فاتورة الكهرباء' : 'Electricity Bill',
      date: '2025-01-14',
      time: '10:15',
      status: 'completed',
    },
    {
      id: '3',
      type: 'receive',
      amount: 50,
      recipient: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed',
      date: '2025-01-13',
      time: '16:45',
      status: 'completed',
    },
    {
      id: '4',
      type: 'withdraw',
      amount: 8,
      recipient: language === 'ar' ? 'سحب نقدي' : 'Cash Withdrawal',
      date: '2025-01-12',
      time: '09:20',
      status: 'pending',
    },
  ];

  const filterOptions = [
    { id: 'all', label: language === 'ar' ? 'الكل' : 'All' },
    { id: 'send', label: language === 'ar' ? 'إرسال' : 'Send' },
    { id: 'receive', label: language === 'ar' ? 'استقبال' : 'Receive' },
    { id: 'bill', label: language === 'ar' ? 'فواتير' : 'Bills' },
    { id: 'withdraw', label: language === 'ar' ? 'سحب' : 'Withdraw' },
  ];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'send': return 'arrow-up-circle';
      case 'receive': return 'arrow-down-circle';
      case 'bill': return 'card';
      case 'withdraw': return 'arrow-up-circle';
      default: return 'swap-horizontal';
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'send': return '#EF4444';
      case 'receive': return '#10B981';
      case 'bill': return '#3B82F6';
      case 'withdraw': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return { bg: '#D1FAE5', text: '#065F46' };
      case 'pending': return { bg: '#FEF3C7', text: '#92400E' };
      case 'failed': return { bg: '#FEE2E2', text: '#991B1B' };
      default: return { bg: '#F3F4F6', text: '#374151' };
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return language === 'ar' ? 'مكتملة' : 'Completed';
      case 'pending': return language === 'ar' ? 'معلقة' : 'Pending';
      case 'failed': return language === 'ar' ? 'فاشلة' : 'Failed';
      default: return status;
    }
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesFilter = selectedFilter === 'all' || transaction.type === selectedFilter;
    const matchesSearch = transaction.recipient.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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
        <Text style={styles.headerTitle}>
          {language === 'ar' ? 'سجل المعاملات' : 'Transaction History'}
        </Text>
        <View style={styles.placeholder} />
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              value={searchTerm}
              onChangeText={setSearchTerm}
              placeholder={language === 'ar' ? 'البحث في المعاملات...' : 'Search transactions...'}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </Animated.View>

        {/* Filter Tabs */}
        <Animated.View entering={FadeInDown.delay(300)} style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filterOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.filterTab,
                  selectedFilter === option.id && styles.activeFilterTab,
                ]}
                onPress={() => {
                  handlePress();
                  setSelectedFilter(option.id);
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    selectedFilter === option.id && styles.activeFilterTabText,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Summary Cards */}
        <Animated.View entering={FadeInDown.delay(400)} style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>
                {language === 'ar' ? 'إجمالي الإرسال' : 'Total Sent'}
              </Text>
              <Text style={styles.sentAmount}>{formatAmount(57.5)}</Text>
            </View>
            <View style={styles.sentIcon}>
              <Ionicons name="arrow-up" size={20} color="#EF4444" />
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>
                {language === 'ar' ? 'إجمالي الاستقبال' : 'Total Received'}
              </Text>
              <Text style={styles.receivedAmount}>{formatAmount(82)}</Text>
            </View>
            <View style={styles.receivedIcon}>
              <Ionicons name="arrow-down" size={20} color="#10B981" />
            </View>
          </View>
        </Animated.View>

        {/* Transactions List */}
        <Animated.View entering={FadeInDown.delay(500)} style={styles.transactionsContainer}>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction, index) => {
              const statusColors = getStatusColor(transaction.status);
              return (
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
                      <View style={styles.transactionMeta}>
                        <Text style={styles.transactionDate}>{transaction.date}</Text>
                        <Text style={styles.transactionTime}>• {transaction.time}</Text>
                      </View>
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
                      {formatAmount(transaction.amount)}
                    </Text>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: statusColors.bg },
                      ]}
                    >
                      <Text style={[styles.statusText, { color: statusColors.text }]}>
                        {getStatusText(transaction.status)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search" size={48} color="#9CA3AF" />
              <Text style={styles.emptyStateText}>
                {language === 'ar' ? 'لا توجد معاملات مطابقة' : 'No matching transactions'}
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Export Button */}
        <Animated.View entering={FadeInDown.delay(600)} style={styles.exportContainer}>
          <TouchableOpacity
            style={styles.exportButton}
            onPress={() => handlePress()}
            activeOpacity={0.8}
          >
            <Ionicons name="download" size={20} color="white" style={styles.exportIcon} />
            <Text style={styles.exportButtonText}>
              {language === 'ar' ? 'تصدير كشف حساب' : 'Export Statement'}
            </Text>
          </TouchableOpacity>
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
  searchContainer: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  activeFilterTab: {
    backgroundColor: '#3B82F6',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeFilterTabText: {
    color: 'white',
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
  sentAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  receivedAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  sentIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  receivedIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: 4,
  },
  transactionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionTime: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 4,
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
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
  },
  exportContainer: {
    marginBottom: 20,
  },
  exportButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exportIcon: {
    marginRight: 8,
  },
  exportButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HistoryScreen;