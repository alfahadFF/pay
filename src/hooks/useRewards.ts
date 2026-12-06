import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export interface Reward {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  points: number;
  category: 'transaction' | 'bill' | 'referral' | 'milestone';
  icon: string;
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
}

export interface RewardTier {
  name: string;
  nameAr: string;
  minPoints: number;
  benefits: string[];
  benefitsAr: string[];
  color: string;
  icon: string;
}

export function useRewards() {
  const { language } = useLanguage();
  const [userPoints, setUserPoints] = useState(2450);
  const [currentTier, setCurrentTier] = useState(0);

  const tiers: RewardTier[] = [
    {
      name: 'Bronze',
      nameAr: 'برونزي',
      minPoints: 0,
      benefits: ['Basic rewards', 'Standard support'],
      benefitsAr: ['مكافآت أساسية', 'دعم عادي'],
      color: '#CD7F32',
      icon: '🥉'
    },
    {
      name: 'Silver',
      nameAr: 'فضي',
      minPoints: 1000,
      benefits: ['2x points on bills', 'Priority support', 'Monthly bonus'],
      benefitsAr: ['نقاط مضاعفة للفواتير', 'دعم أولوية', 'مكافأة شهرية'],
      color: '#C0C0C0',
      icon: '🥈'
    },
    {
      name: 'Gold',
      nameAr: 'ذهبي',
      minPoints: 5000,
      benefits: ['3x points', 'VIP support', 'Exclusive offers', 'Free transfers'],
      benefitsAr: ['نقاط ثلاثية', 'دعم VIP', 'عروض حصرية', 'تحويلات مجانية'],
      color: '#FFD700',
      icon: '🥇'
    },
    {
      name: 'Platinum',
      nameAr: 'بلاتيني',
      minPoints: 15000,
      benefits: ['5x points', 'Personal manager', 'Premium features', 'Zero fees'],
      benefitsAr: ['نقاط خماسية', 'مدير شخصي', 'ميزات متميزة', 'بدون رسوم'],
      color: '#E5E4E2',
      icon: '💎'
    }
  ];

  const rewards: Reward[] = [
    {
      id: 'first_transfer',
      title: 'First Transfer',
      titleAr: 'أول تحويل',
      description: 'Complete your first money transfer',
      descriptionAr: 'أكمل أول تحويل مالي',
      points: 100,
      category: 'transaction',
      icon: '🎯',
      unlocked: true
    },
    {
      id: 'bill_master',
      title: 'Bill Master',
      titleAr: 'خبير الفواتير',
      description: 'Pay 10 different bills',
      descriptionAr: 'ادفع 10 فواتير مختلفة',
      points: 250,
      category: 'bill',
      icon: '📋',
      unlocked: false,
      progress: 7,
      maxProgress: 10
    },
    {
      id: 'referral_champion',
      title: 'Referral Champion',
      titleAr: 'بطل الإحالات',
      description: 'Refer 5 friends to the app',
      descriptionAr: 'أحل 5 أصدقاء للتطبيق',
      points: 500,
      category: 'referral',
      icon: '👥',
      unlocked: false,
      progress: 2,
      maxProgress: 5
    },
    {
      id: 'transaction_streak',
      title: '30-Day Streak',
      titleAr: 'سلسلة 30 يوم',
      description: 'Make transactions for 30 consecutive days',
      descriptionAr: 'قم بمعاملات لمدة 30 يوم متتالي',
      points: 1000,
      category: 'milestone',
      icon: '🔥',
      unlocked: false,
      progress: 18,
      maxProgress: 30
    }
  ];

  useEffect(() => {
    // Calculate current tier based on points
    const tier = tiers.findIndex((tier, index) => {
      const nextTier = tiers[index + 1];
      return userPoints >= tier.minPoints && (!nextTier || userPoints < nextTier.minPoints);
    });
    setCurrentTier(Math.max(0, tier));
  }, [userPoints]);

  const addPoints = (points: number, reason: string) => {
    setUserPoints(prev => prev + points);
    
    // Show notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(
        language === 'ar' ? 'نقاط جديدة!' : 'New Points!',
        {
          body: language === 'ar' 
            ? `حصلت على ${points} نقطة - ${reason}`
            : `You earned ${points} points - ${reason}`,
          icon: '/favicon.ico'
        }
      );
    }
  };

  const getNextTier = () => {
    return tiers[currentTier + 1];
  };

  const getProgressToNextTier = () => {
    const nextTier = getNextTier();
    if (!nextTier) return 100;
    
    const currentTierPoints = tiers[currentTier].minPoints;
    const nextTierPoints = nextTier.minPoints;
    const progress = ((userPoints - currentTierPoints) / (nextTierPoints - currentTierPoints)) * 100;
    
    return Math.min(100, Math.max(0, progress));
  };

  const redeemReward = (rewardId: string) => {
    // Implement reward redemption logic
    console.log('Redeeming reward:', rewardId);
  };

  return {
    userPoints,
    currentTier: tiers[currentTier],
    nextTier: getNextTier(),
    progressToNextTier: getProgressToNextTier(),
    rewards,
    tiers,
    addPoints,
    redeemReward
  };
}