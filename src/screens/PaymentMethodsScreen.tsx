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

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank' | 'app_card';
  name: string;
  details: string;
  isDefault: boolean;
  balance?: number;
  expiryDate?: string;
  lastFour?: string;
}

const PaymentMethodsScreen = ({ navigation }: any) => {
  const { language } = useLanguage();
  const { formatAmount } = useCurrency();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedType, setSelectedType] = useState<'card' | 'paypal' | 'bank' | 'app_card'>('card');
  const [showBalance, setShowBalance] = useState<{ [key: string]: boolean }>({});
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      name: language === 'ar' ? 'بطاقة فيزا الرئيسية' : 'Main Visa Card',
      details: '**** **** **** 1234',
      isDefault: true,
      expiryDate: '12/26',
      lastFour: '1234'
    },
    {
      id: '2',
      type: 'paypal',
      name: 'PayPal',
      details: 'ahmed@example.com',
      isDefault: false,
      balance: 150.50
    },
    {
      id: '3',
      type: 'bank',
      name: language === 'ar' ? 'البنك التجاري السوري' : 'Commercial Bank of Syria',
      details: 'Account: ****5678',
      isDefault: false,
      balance: 2500.00
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    email: '',
    accountNumber: '',
    bankName: '',
  });

  const paymentTypeOptions = [
    {
      type: 'card' as const,
      icon: 'card',
      title: language === 'ar' ? 'بطاقة ائتمان/خصم' : 'Credit/Debit Card',
      desc: language === 'ar' ? 'فيزا، ماستركارد، أمريكان إكسبريس' : 'Visa, Mastercard, American Express',
      color: '#3B82F6'
    },
    {
      type: 'paypal' as const,
      icon: 'logo-paypal',
      title: 'PayPal',
      desc: language === 'ar' ? 'حساب باي بال' : 'PayPal Account',
      color: '#EAB308'
    },
    {
      type: 'bank' as const,
      icon: 'business',
      title: language === 'ar' ? 'حساب بنكي' : 'Bank Account',
      desc: language === 'ar' ? 'حساب بنكي محلي' : 'Local Bank Account',
      color: '#10B981'
    },
  ];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card': return 'card';
      case 'paypal': return 'logo-paypal';
      case 'bank': return 'business';
      case 'app_card': return 'add-circle';
      default: return 'card';
    }
  };

  const getPaymentColor = (type: string) => {
    switch (type) {
      case 'card': return '#3B82F6';
      case 'paypal': return '#EAB308';
      case 'bank': return '#10B981';
      case 'app_card': return '#8B5CF6';
      default: return '#6B7280';
    }
  };

  const toggleBalanceVisibility = (id: string) => {
    setShowBalance(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAddPaymentMethod = () => {
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: selectedType,
      name: formData.name,
      details: selectedType === 'card' ? `**** **** **** ${formData.cardNumber.slice(-4)}` :
               selectedType === 'paypal' ? formData.email :
               `Account: ****${formData.accountNumber.slice(-4)}`,
      isDefault: paymentMethods.length === 0,
      ...(selectedType === 'card' && { 
        expiryDate: formData.expiryDate,
        lastFour: formData.cardNumber.slice(-4)
      }),
      ...(selectedType !== 'card' && { balance: 0 })
    };

    setPaymentMethods([...paymentMethods, newMethod]);
    setShowAddForm(false);
    setFormData({
      name: '', cardNumber: '', expiryDate: '', cvv: '', email: '', 
      accountNumber: '', bankName: ''
    });

    Alert.alert(
      language === 'ar' ? 'تمت الإضافة بنجاح' : 'Added Successfully',
      language === 'ar' ? 'تم إضافة طريقة الدفع الجديدة' : 'New payment method added'
    );
  };

  const setAsDefault = (id: string) => {
    setPaymentMethods(methods =>
      methods.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
  };

  const removePaymentMethod = (id: string) => {
    Alert.alert(
      language === 'ar' ? 'حذف طريقة الدفع' : 'Remove Payment Method',
      language === 'ar' ? 'هل أنت متأكد من حذف هذه الطريقة؟' : 'Are you sure you want to remove this method?',
      [
        {
          text: language === 'ar' ? 'إلغاء' : 'Cancel',
          style: 'cancel',
        },
        {
          text: language === 'ar' ? 'حذف' : 'Remove',
          style: 'destructive',
          onPress: () => {
            setPaymentMethods(methods => methods.filter(method => method.id !== id));
          },
        },
      ]
    );
  };

  const renderAddForm = () => (
    <Animated.View entering={FadeInDown.delay(300)} style={styles.formCard}>
      <View style={styles.formHeader}>
        <Text style={styles.formTitle}>
          {language === 'ar' ? 'إضافة طريقة دفع جديدة' : 'Add New Payment Method'}
        </Text>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => {
            handlePress();
            setShowAddForm(false);
          }}
        >
          <Ionicons name="close" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Payment Type Selection */}
      <View style={styles.typeSelection}>
        <Text style={styles.sectionTitle}>
          {language === 'ar' ? 'نوع طريقة الدفع' : 'Payment Method Type'}
        </Text>
        {paymentTypeOptions.map((option) => (
          <TouchableOpacity
            key={option.type}
            style={[
              styles.typeOption,
              selectedType === option.type && styles.selectedType
            ]}
            onPress={() => {
              handlePress();
              setSelectedType(option.type);
            }}
            activeOpacity={0.8}
          >
            <View style={[styles.typeIcon, { backgroundColor: option.color }]}>
              <Ionicons name={option.icon as any} size={20} color="white" />
            </View>
            <View style={styles.typeContent}>
              <Text style={styles.typeTitle}>{option.title}</Text>
              <Text style={styles.typeDesc}>{option.desc}</Text>
            </View>
            {selectedType === option.type && (
              <Ionicons name="checkmark-circle" size={24} color="#3B82F6" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Form Fields */}
      <View style={styles.formFields}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>
            {language === 'ar' ? 'اسم طريقة الدفع' : 'Payment Method Name'}
          </Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder={language === 'ar' ? 'مثال: بطاقتي الرئيسية' : 'e.g., My Main Card'}
          />
        </View>

        {selectedType === 'card' && (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                {language === 'ar' ? 'رقم البطاقة' : 'Card Number'}
              </Text>
              <TextInput
                style={styles.input}
                value={formData.cardNumber}
                onChangeText={(text) => setFormData({ ...formData, cardNumber: text })}
                placeholder="1234 5678 9012 3456"
                keyboardType="numeric"
                maxLength={19}
              />
            </View>
            <View style={styles.rowInputs}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>
                  {language === 'ar' ? 'تاريخ الانتهاء' : 'Expiry Date'}
                </Text>
                <TextInput
                  style={styles.input}
                  value={formData.expiryDate}
                  onChangeText={(text) => setFormData({ ...formData, expiryDate: text })}
                  placeholder="MM/YY"
                  keyboardType="numeric"
                  maxLength={5}
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>CVV</Text>
                <TextInput
                  style={styles.input}
                  value={formData.cvv}
                  onChangeText={(text) => setFormData({ ...formData, cvv: text })}
                  placeholder="123"
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                />
              </View>
            </View>
          </>
        )}

        {selectedType === 'paypal' && (
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
            </Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              placeholder="example@email.com"
              keyboardType="email-address"
            />
          </View>
        )}

        {selectedType === 'bank' && (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                {language === 'ar' ? 'اسم البنك' : 'Bank Name'}
              </Text>
              <TextInput
                style={styles.input}
                value={formData.bankName}
                onChangeText={(text) => setFormData({ ...formData, bankName: text })}
                placeholder={language === 'ar' ? 'البنك التجاري السوري' : 'Commercial Bank of Syria'}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                {language === 'ar' ? 'رقم الحساب' : 'Account Number'}
              </Text>
              <TextInput
                style={styles.input}
                value={formData.accountNumber}
                onChangeText={(text) => setFormData({ ...formData, accountNumber: text })}
                placeholder="1234567890"
                keyboardType="numeric"
              />
            </View>
          </>
        )}
      </View>

      <View style={styles.formButtons}>
        <TouchableOpacity
          style={[styles.addButton, !formData.name && styles.disabledButton]}
          onPress={() => {
            handlePress();
            handleAddPaymentMethod();
          }}
          disabled={!formData.name}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>
            {language === 'ar' ? 'إضافة' : 'Add'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => {
            handlePress();
            setShowAddForm(false);
          }}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>
            {language === 'ar' ? 'إلغاء' : 'Cancel'}
          </Text>
        </TouchableOpacity>
      </View>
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
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {language === 'ar' ? 'طرق الدفع' : 'Payment Methods'}
        </Text>
        <View style={styles.placeholder} />
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Add Payment Method Button */}
        {!showAddForm && (
          <Animated.View entering={FadeInDown.delay(200)}>
            <TouchableOpacity
              style={styles.addMethodButton}
              onPress={() => {
                handlePress();
                setShowAddForm(true);
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={24} color="white" />
              <Text style={styles.addMethodButtonText}>
                {language === 'ar' ? 'إضافة طريقة دفع جديدة' : 'Add New Payment Method'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Add Form */}
        {showAddForm && renderAddForm()}

        {/* Payment Methods List */}
        <Animated.View entering={FadeInDown.delay(showAddForm ? 400 : 300)}>
          {paymentMethods.map((method, index) => (
            <View
              key={method.id}
              style={[
                styles.methodCard,
                method.isDefault && styles.defaultMethodCard
              ]}
            >
              <View style={styles.methodHeader}>
                <View style={styles.methodLeft}>
                  <View style={[styles.methodIcon, { backgroundColor: getPaymentColor(method.type) }]}>
                    <Ionicons name={getPaymentIcon(method.type) as any} size={24} color="white" />
                  </View>
                  <View style={styles.methodInfo}>
                    <Text style={styles.methodName}>{method.name}</Text>
                    <Text style={styles.methodDetails}>{method.details}</Text>
                    {method.expiryDate && (
                      <Text style={styles.methodExpiry}>
                        {language === 'ar' ? 'ينتهي في' : 'Expires'} {method.expiryDate}
                      </Text>
                    )}
                  </View>
                </View>
                
                <View style={styles.methodActions}>
                  {method.balance !== undefined && (
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => {
                        handlePress();
                        toggleBalanceVisibility(method.id);
                      }}
                    >
                      <Ionicons
                        name={showBalance[method.id] ? 'eye-off' : 'eye'}
                        size={20}
                        color="#6B7280"
                      />
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => {
                      handlePress();
                      removePaymentMethod(method.id);
                    }}
                  >
                    <Ionicons name="trash" size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>

              {method.balance !== undefined && (
                <View style={styles.balanceContainer}>
                  <View style={styles.balanceRow}>
                    <Text style={styles.balanceLabel}>
                      {language === 'ar' ? 'الرصيد المتاح' : 'Available Balance'}:
                    </Text>
                    <Text style={styles.balanceAmount}>
                      {showBalance[method.id] ? formatAmount(method.balance) : '••••••'}
                    </Text>
                  </View>
                </View>
              )}

              <View style={styles.methodFooter}>
                {method.isDefault ? (
                  <View style={styles.defaultBadge}>
                    <Ionicons name="checkmark-circle" size={16} color="#3B82F6" />
                    <Text style={styles.defaultText}>
                      {language === 'ar' ? 'الطريقة الافتراضية' : 'Default Method'}
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.setDefaultButton}
                    onPress={() => {
                      handlePress();
                      setAsDefault(method.id);
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.setDefaultText}>
                      {language === 'ar' ? 'جعلها افتراضية' : 'Set as Default'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </Animated.View>

        {paymentMethods.length === 0 && !showAddForm && (
          <View style={styles.emptyState}>
            <Ionicons name="card" size={64} color="#9CA3AF" />
            <Text style={styles.emptyStateTitle}>
              {language === 'ar' ? 'لا توجد طرق دفع' : 'No Payment Methods'}
            </Text>
            <Text style={styles.emptyStateDesc}>
              {language === 'ar' ? 'أضف طريقة دفع للبدء' : 'Add a payment method to get started'}
            </Text>
          </View>
        )}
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
  addMethodButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  addMethodButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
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
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeSelection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  typeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginBottom: 8,
  },
  selectedType: {
    borderColor: '#3B82F6',
    backgroundColor: '#EBF4FF',
  },
  typeIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  typeContent: {
    flex: 1,
  },
  typeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  typeDesc: {
    fontSize: 12,
    color: '#6B7280',
  },
  formFields: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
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
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  methodCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  defaultMethodCard: {
    borderColor: '#3B82F6',
    backgroundColor: '#EBF4FF',
  },
  methodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  methodDetails: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  methodExpiry: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  methodActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  balanceContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  balanceAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  methodFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  defaultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  defaultText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#3B82F6',
    marginLeft: 4,
  },
  setDefaultButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  setDefaultText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#3B82F6',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateDesc: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default PaymentMethodsScreen;