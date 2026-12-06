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

const TransferScreen = ({ navigation }: any) => {
  const { t, language } = useLanguage();
  const { formatAmount, currentCurrency } = useCurrency();
  const [step, setStep] = useState(1);
  const [transferData, setTransferData] = useState({
    recipient: '',
    amount: '',
    note: '',
  });

  const transferMethods = [
    {
      icon: 'send',
      title: language === 'ar' ? 'تحويل برقم الجوال' : 'Transfer by Phone',
      desc: language === 'ar' ? 'أرسل الأموال باستخدام رقم الجوال' : 'Send money using phone number',
      color: '#3B82F6',
    },
    {
      icon: 'qr-code',
      title: language === 'ar' ? 'تحويل بكود QR' : 'QR Code Transfer',
      desc: language === 'ar' ? 'امسح رمز QR للتحويل السريع' : 'Scan QR code for quick transfer',
      color: '#10B981',
    },
    {
      icon: 'people',
      title: language === 'ar' ? 'تحويل لجهة اتصال' : 'Transfer to Contact',
      desc: language === 'ar' ? 'اختر من جهات الاتصال المحفوظة' : 'Select from saved contacts',
      color: '#F59E0B',
    },
  ];

  const recentRecipients = [
    {
      id: '1',
      name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed',
      phone: '+963912345678',
      avatar: 'AM',
    },
    {
      id: '2',
      name: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed',
      phone: '+963987654321',
      avatar: 'SA',
    },
    {
      id: '3',
      name: language === 'ar' ? 'محمد علي' : 'Mohammed Ali',
      phone: '+963956789012',
      avatar: 'MA',
    },
  ];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleTransfer = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Process transfer
      Alert.alert(
        language === 'ar' ? 'تم التحويل بنجاح!' : 'Transfer Successful!',
        language === 'ar'
          ? 'تم إرسال المبلغ بنجاح وسيصل خلال دقائق'
          : 'Amount sent successfully and will arrive within minutes',
        [
          {
            text: 'OK',
            onPress: () => {
              setStep(1);
              setTransferData({ recipient: '', amount: '', note: '' });
              navigation.goBack();
            },
          },
        ]
      );
    }
  };

  const renderTransferMethods = () => (
    <Animated.View entering={FadeInDown.delay(200)}>
      <Text style={styles.title}>{t('moneyTransfer')}</Text>
      
      {transferMethods.map((method, index) => (
        <TouchableOpacity
          key={index}
          style={styles.methodCard}
          onPress={() => {
            handlePress();
            setStep(2);
          }}
          activeOpacity={0.8}
        >
          <View style={[styles.methodIcon, { backgroundColor: method.color }]}>
            <Ionicons name={method.icon as any} size={24} color="white" />
          </View>
          <View style={styles.methodContent}>
            <Text style={styles.methodTitle}>{method.title}</Text>
            <Text style={styles.methodDesc}>{method.desc}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>
      ))}

      {/* Recent Recipients */}
      <View style={styles.recentSection}>
        <Text style={styles.sectionTitle}>
          {language === 'ar' ? 'المرسل إليهم مؤخراً' : 'Recent Recipients'}
        </Text>
        <View style={styles.recentContainer}>
          {recentRecipients.map((recipient) => (
            <TouchableOpacity
              key={recipient.id}
              style={styles.recentCard}
              onPress={() => {
                handlePress();
                setTransferData({ ...transferData, recipient: recipient.phone });
                setStep(2);
              }}
              activeOpacity={0.8}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{recipient.avatar}</Text>
              </View>
              <Text style={styles.recipientName}>{recipient.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Animated.View>
  );

  const renderTransferForm = () => (
    <Animated.View entering={FadeInDown.delay(200)}>
      <Text style={styles.title}>{t('transferAmount')}</Text>
      
      <View style={styles.formCard}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>{t('recipientPhone')}</Text>
          <TextInput
            style={styles.input}
            value={transferData.recipient}
            onChangeText={(text) => setTransferData({ ...transferData, recipient: text })}
            placeholder="+963 9XX XXX XXX"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>
            {t('amount')} ({currentCurrency.code})
          </Text>
          <TextInput
            style={[styles.input, styles.amountInput]}
            value={transferData.amount}
            onChangeText={(text) => setTransferData({ ...transferData, amount: text })}
            placeholder="0"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>
            {t('transferNote')} ({language === 'ar' ? 'اختياري' : 'Optional'})
          </Text>
          <TextInput
            style={[styles.input, styles.noteInput]}
            value={transferData.note}
            onChangeText={(text) => setTransferData({ ...transferData, note: text })}
            placeholder={language === 'ar' ? 'أضف ملاحظة...' : 'Add a note...'}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.feeCard}>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>
              {language === 'ar' ? 'رسوم التحويل' : 'Transfer Fee'}:
            </Text>
            <Text style={styles.feeAmount}>50 {currentCurrency.symbol}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              {language === 'ar' ? 'إجمالي المبلغ' : 'Total Amount'}:
            </Text>
            <Text style={styles.totalAmount}>
              {transferData.amount
                ? formatAmount(parseInt(transferData.amount) + 50)
                : formatAmount(50)}
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.continueButton,
          (!transferData.recipient || !transferData.amount) && styles.disabledButton,
        ]}
        onPress={() => {
          handlePress();
          handleTransfer();
        }}
        disabled={!transferData.recipient || !transferData.amount}
        activeOpacity={0.8}
      >
        <Text style={styles.continueButtonText}>
          {language === 'ar' ? 'متابعة' : 'Continue'}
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
              setStep(step - 1);
            } else {
              navigation.goBack();
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {step === 1 ? t('transfer') : t('transferAmount')}
        </Text>
        <View style={styles.placeholder} />
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {step === 1 && renderTransferMethods()}
        {step === 2 && renderTransferForm()}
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
  methodCard: {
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
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  methodContent: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  methodDesc: {
    fontSize: 14,
    color: '#6B7280',
  },
  recentSection: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  recentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recentCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  recipientName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#111827',
    textAlign: 'center',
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
  amountInput: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  noteInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  feeCard: {
    backgroundColor: '#EBF4FF',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  feeLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  feeAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#D1D5DB',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  continueButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TransferScreen;