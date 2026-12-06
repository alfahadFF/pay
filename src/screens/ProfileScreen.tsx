import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as LocalAuthentication from 'expo-local-authentication';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';

const ProfileScreen = ({ navigation }: any) => {
  const { language, toggleLanguage } = useLanguage();
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const userInfo = {
    name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed',
    email: 'ahmed.mohammed@example.com',
    phone: '+963 912 345 678',
    joinDate: '2023-05-15',
    verificationLevel: 'verified',
    balance: 48520,
  };

  const menuItems = [
    {
      id: 'payment-methods',
      icon: 'card',
      title: language === 'ar' ? 'طرق الدفع' : 'Payment Methods',
      subtitle: language === 'ar' ? 'إدارة البطاقات والحسابات' : 'Manage cards and accounts',
      screen: 'PaymentMethods',
    },
    {
      id: 'security',
      icon: 'shield-checkmark',
      title: language === 'ar' ? 'الأمان' : 'Security',
      subtitle: language === 'ar' ? 'كلمة المرور والمصادقة' : 'Password and authentication',
    },
    {
      id: 'notifications',
      icon: 'notifications',
      title: language === 'ar' ? 'الإشعارات' : 'Notifications',
      subtitle: language === 'ar' ? 'إعدادات التنبيهات' : 'Alert settings',
    },
    {
      id: 'language',
      icon: 'globe',
      title: language === 'ar' ? 'اللغة' : 'Language',
      subtitle: language === 'ar' ? 'العربية' : 'English',
      action: 'toggle',
    },
    {
      id: 'help',
      icon: 'help-circle',
      title: language === 'ar' ? 'المساعدة' : 'Help & Support',
      subtitle: language === 'ar' ? 'الأسئلة الشائعة والدعم' : 'FAQ and support',
    },
    {
      id: 'about',
      icon: 'information-circle',
      title: language === 'ar' ? 'حول التطبيق' : 'About App',
      subtitle: language === 'ar' ? 'الإصدار والمعلومات' : 'Version and info',
    },
  ];

  const handlePress = async (item: any) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (item.action === 'toggle') {
      toggleLanguage();
    } else if (item.screen) {
      navigation.navigate(item.screen);
    } else if (item.id === 'security') {
      handleSecuritySettings();
    } else {
      // Handle other menu items
      Alert.alert(
        item.title,
        language === 'ar' ? 'هذه الميزة قيد التطوير' : 'This feature is under development'
      );
    }
  };

  const handleSecuritySettings = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    
    if (hasHardware && isEnrolled) {
      Alert.alert(
        language === 'ar' ? 'إعدادات الأمان' : 'Security Settings',
        language === 'ar' ? 'تفعيل المصادقة البيومترية؟' : 'Enable biometric authentication?',
        [
          {
            text: language === 'ar' ? 'إلغاء' : 'Cancel',
            style: 'cancel',
          },
          {
            text: language === 'ar' ? 'تفعيل' : 'Enable',
            onPress: async () => {
              const result = await LocalAuthentication.authenticateAsync({
                promptMessage: language === 'ar' ? 'تأكيد الهوية' : 'Authenticate',
                fallbackLabel: language === 'ar' ? 'استخدام كلمة المرور' : 'Use Password',
              });
              
              if (result.success) {
                setBiometricEnabled(true);
                Alert.alert(
                  language === 'ar' ? 'تم التفعيل' : 'Enabled',
                  language === 'ar' ? 'تم تفعيل المصادقة البيومترية' : 'Biometric authentication enabled'
                );
              }
            },
          },
        ]
      );
    } else {
      Alert.alert(
        language === 'ar' ? 'غير متاح' : 'Not Available',
        language === 'ar' ? 'المصادقة البيومترية غير متاحة على هذا الجهاز' : 'Biometric authentication not available on this device'
      );
    }
  };

  const handleLogout = () => {
    Alert.alert(
      language === 'ar' ? 'تسجيل الخروج' : 'Sign Out',
      language === 'ar' ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to sign out?',
      [
        {
          text: language === 'ar' ? 'إلغاء' : 'Cancel',
          style: 'cancel',
        },
        {
          text: language === 'ar' ? 'تسجيل الخروج' : 'Sign Out',
          style: 'destructive',
          onPress: () => {
            // Handle logout logic
            Alert.alert(
              language === 'ar' ? 'تم تسجيل الخروج' : 'Signed Out',
              language === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Successfully signed out'
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
        <Text style={styles.headerTitle}>
          {language === 'ar' ? 'الملف الشخصي' : 'Profile'}
        </Text>
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AM</Text>
              <TouchableOpacity style={styles.cameraButton} onPress={() => handlePress({})}>
                <Ionicons name="camera" size={16} color="white" />
              </TouchableOpacity>
            </View>
            <View style={styles.profileInfo}>
              <View style={styles.nameContainer}>
                <Text style={styles.userName}>{userInfo.name}</Text>
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              </View>
              <Text style={styles.userEmail}>{userInfo.email}</Text>
              <Text style={styles.userJoinDate}>
                {language === 'ar' ? 'عضو منذ' : 'Member since'} {userInfo.joinDate}
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton} onPress={() => handlePress({})}>
              <Ionicons name="create" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.verificationBadge}>
            <Ionicons name="shield-checkmark" size={20} color="#10B981" />
            <View style={styles.verificationText}>
              <Text style={styles.verificationTitle}>
                {language === 'ar' ? 'حساب موثق' : 'Verified Account'}
              </Text>
              <Text style={styles.verificationSubtitle}>
                {language === 'ar' ? 'تم التحقق من هويتك بنجاح' : 'Your identity has been successfully verified'}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Account Statistics */}
        <Animated.View entering={FadeInDown.delay(300)} style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>156</Text>
            <Text style={styles.statLabel}>
              {language === 'ar' ? 'المعاملات' : 'Transactions'}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>
              {language === 'ar' ? 'الفواتير المدفوعة' : 'Bills Paid'}
            </Text>
          </View>
        </Animated.View>

        {/* Menu Items */}
        <Animated.View entering={FadeInDown.delay(400)} style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handlePress(item)}
              activeOpacity={0.8}
            >
              <View style={styles.menuLeft}>
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon as any} size={20} color="#6B7280" />
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Logout Button */}
        <Animated.View entering={FadeInDown.delay(500)} style={styles.logoutContainer}>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Ionicons name="log-out" size={20} color="#EF4444" />
            <Text style={styles.logoutText}>
              {language === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    position: 'relative',
  },
  avatarText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  cameraButton: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  profileInfo: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginRight: 8,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  userJoinDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  verificationText: {
    marginLeft: 12,
    flex: 1,
  },
  verificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#065F46',
    marginBottom: 2,
  },
  verificationSubtitle: {
    fontSize: 12,
    color: '#047857',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  menuContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  logoutContainer: {
    marginBottom: 20,
  },
  logoutButton: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
    marginLeft: 8,
  },
});

export default ProfileScreen;