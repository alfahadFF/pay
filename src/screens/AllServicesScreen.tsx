import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useLanguage } from '../context/LanguageContext';
import { useCountry } from '../context/CountryContext';

const { width } = Dimensions.get('window');

const AllServicesScreen = ({ navigation }: any) => {
  const { language } = useLanguage();
  const { getCurrentCountryInfo } = useCountry();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const countryInfo = getCurrentCountryInfo();

  const serviceCategories = [
    {
      id: 'utilities',
      title: language === 'ar' ? 'الخدمات الأساسية' : 'Basic Utilities',
      icon: 'flash',
      color: '#3B82F6',
      services: [
        { id: 'water', title: language === 'ar' ? 'المياه' : 'Water Services', icon: 'water', color: '#3B82F6' },
        { id: 'electricity', title: language === 'ar' ? 'الكهرباء' : 'Electricity', icon: 'flash', color: '#EAB308' },
        { id: 'gas_energy', title: language === 'ar' ? 'الغاز والطاقة' : 'Gas & Energy', icon: 'flame', color: '#F97316' },
        { id: 'telecom', title: language === 'ar' ? 'الاتصالات' : 'Telecommunications', icon: 'phone-portrait', color: '#8B5CF6' },
      ]
    },
    {
      id: 'government',
      title: language === 'ar' ? 'الخدمات الحكومية والمجتمعية' : 'Government & Community Services',
      icon: 'business',
      color: '#EF4444',
      services: [
        { id: 'government', title: language === 'ar' ? 'الرسوم الحكومية' : 'Government Fees', icon: 'business', color: '#EF4444' },
        { id: 'unions_organizations', title: language === 'ar' ? 'النقابات والمنظمات' : 'Unions & Organizations', icon: 'people', color: '#14B8A6' },
        { id: 'education', title: language === 'ar' ? 'التعليم' : 'Education', icon: 'school', color: '#10B981' },
        { id: 'health', title: language === 'ar' ? 'الطب والصحة' : 'Health & Medical', icon: 'medical', color: '#EC4899' },
      ]
    },
    {
      id: 'financial',
      title: language === 'ar' ? 'التمويل والخدمات المالية' : 'Financial Services',
      icon: 'card',
      color: '#3B82F6',
      services: [
        { id: 'banking', title: language === 'ar' ? 'البنوك' : 'Banking Services', icon: 'card', color: '#3B82F6' },
        { id: 'financing', title: language === 'ar' ? 'التمويل' : 'Financing Services', icon: 'cash', color: '#059669' },
        { id: 'insurance', title: language === 'ar' ? 'التأمين' : 'Insurance Services', icon: 'shield-checkmark', color: '#0891B2' }
      ]
    },
    {
      id: 'commercial',
      title: language === 'ar' ? 'التجارة والخدمات التجارية' : 'Commercial Services',
      icon: 'storefront',
      color: '#8B5CF6',
      services: [
        { id: 'ecommerce', title: language === 'ar' ? 'التجارة الإلكترونية' : 'E-Commerce', icon: 'storefront', color: '#8B5CF6' },
        { id: 'media', title: language === 'ar' ? 'الإعلام' : 'Media Services', icon: 'tv', color: '#F43F5E' }
      ]
    },
    {
      id: 'transport_entertainment',
      title: language === 'ar' ? 'النقل والسفر والترفيه' : 'Transport & Entertainment',
      icon: 'car',
      color: '#F59E0B',
      services: [
        { id: 'transport_travel', title: language === 'ar' ? 'النقل والسفر' : 'Transport & Travel', icon: 'car', color: '#F59E0B' },
        { id: 'entertainment', title: language === 'ar' ? 'الترفيه' : 'Entertainment', icon: 'game-controller', color: '#8B5CF6' }
      ]
    },
    {
      id: 'extended',
      title: language === 'ar' ? 'إضافات موسعة' : 'Extended Services',
      icon: 'home',
      color: '#78716C',
      services: [
        { id: 'real_estate', title: language === 'ar' ? 'العقارات والإسكان' : 'Real Estate & Housing', icon: 'home', color: '#78716C' },
        { id: 'agriculture', title: language === 'ar' ? 'الزراعة' : 'Agriculture', icon: 'leaf', color: '#84CC16' },
        { id: 'industry', title: language === 'ar' ? 'الصناعة' : 'Industry', icon: 'construct', color: '#64748B' }
      ]
    }
  ];

  const allServices = serviceCategories.flatMap(category => category.services);

  const filteredServices = allServices.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
      serviceCategories.find(cat => cat.services.some(s => s.id === service.id))?.id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryFilters = [
    { id: 'all', title: language === 'ar' ? 'الكل' : 'All' },
    ...serviceCategories.map(cat => ({ id: cat.id, title: cat.title }))
  ];

  const handlePress = (serviceId?: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (serviceId) {
      navigation.navigate('Bills', { category: serviceId });
    }
  };

  const getServiceCount = (categoryId: string) => {
    // Mock service counts based on country
    switch (categoryId) {
      case 'utilities': return 8;
      case 'government': return 12;
      case 'financial': return 6;
      case 'transport_entertainment': return 5;
      default: return 3;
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
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>
            {language === 'ar' ? 'جميع الخدمات' : 'All Services'}
          </Text>
          <Text style={styles.headerSubtitle}>
            {language === 'ar' ? countryInfo.nameAr : countryInfo.name}
          </Text>
        </View>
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
              placeholder={language === 'ar' ? 'البحث في الخدمات...' : 'Search services...'}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </Animated.View>

        {/* Category Filters */}
        <Animated.View entering={FadeInDown.delay(300)} style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categoryFilters.map((filter) => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterTab,
                  selectedCategory === filter.id && styles.activeFilterTab,
                ]}
                onPress={() => {
                  handlePress();
                  setSelectedCategory(filter.id);
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    selectedCategory === filter.id && styles.activeFilterTabText,
                  ]}
                >
                  {filter.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Services */}
        <Animated.View entering={FadeInDown.delay(400)}>
          {selectedCategory === 'all' ? (
            // Show by categories
            serviceCategories.map((category, categoryIndex) => (
              <View key={category.id} style={styles.categorySection}>
                <View style={styles.categoryHeader}>
                  <View style={styles.categoryHeaderLeft}>
                    <View style={[styles.categoryHeaderIcon, { backgroundColor: category.color }]}>
                      <Ionicons name={category.icon as any} size={16} color="white" />
                    </View>
                    <View>
                      <Text style={styles.categoryTitle}>{category.title}</Text>
                      <Text style={styles.categorySubtitle}>
                        {getServiceCount(category.id)} {language === 'ar' ? 'خدمة متاحة' : 'services available'}
                      </Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.servicesGrid}>
                  {category.services
                    .filter(service => service.title.toLowerCase().includes(searchTerm.toLowerCase()))
                    .map((service, serviceIndex) => (
                      <TouchableOpacity
                        key={service.id}
                        style={styles.serviceCard}
                        onPress={() => handlePress(service.id)}
                        activeOpacity={0.8}
                      >
                        <View style={[styles.serviceIcon, { backgroundColor: service.color }]}>
                          <Ionicons name={service.icon as any} size={20} color="white" />
                        </View>
                        <Text style={styles.serviceTitle}>{service.title}</Text>
                      </TouchableOpacity>
                    ))}
                </View>
              </View>
            ))
          ) : (
            // Show filtered services
            <View style={styles.servicesGrid}>
              {filteredServices.map((service, index) => (
                <TouchableOpacity
                  key={service.id}
                  style={styles.serviceCard}
                  onPress={() => handlePress(service.id)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.serviceIcon, { backgroundColor: service.color }]}>
                    <Ionicons name={service.icon as any} size={20} color="white" />
                  </View>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {filteredServices.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="search" size={64} color="#9CA3AF" />
              <Text style={styles.emptyStateText}>
                {language === 'ar' ? 'لا توجد خدمات مطابقة' : 'No matching services'}
              </Text>
            </View>
          )}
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
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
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
    marginBottom: 24,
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
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeFilterTabText: {
    color: 'white',
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryHeaderIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  categorySubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: (width - 56) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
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
    marginBottom: 12,
  },
  serviceTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
    lineHeight: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 16,
  },
});

export default AllServicesScreen;