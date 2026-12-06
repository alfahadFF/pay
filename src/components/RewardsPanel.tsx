import React from 'react';
import { Star, Gift, Trophy, Target, ChevronRight, Lock } from 'lucide-react';
import { useRewards } from '../hooks/useRewards';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const RewardsPanel: React.FC = () => {
  const { language } = useLanguage();
  const { 
    userPoints, 
    currentTier, 
    nextTier, 
    progressToNextTier, 
    rewards 
  } = useRewards();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center mr-3">
            <Star className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {language === 'ar' ? 'نقاط المكافآت' : 'Rewards Points'}
            </h3>
            <p className="text-sm text-gray-600">
              {userPoints.toLocaleString()} {language === 'ar' ? 'نقطة' : 'points'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-1">
            <span className="text-2xl">{currentTier.icon}</span>
            <span className="font-bold text-gray-900">
              {language === 'ar' ? currentTier.nameAr : currentTier.name}
            </span>
          </div>
        </div>
      </div>

      {/* Tier Progress */}
      {nextTier && (
        <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              {language === 'ar' ? 'التقدم للمستوى التالي' : 'Progress to Next Tier'}
            </span>
            <span className="text-sm text-gray-600">
              {nextTier.minPoints - userPoints} {language === 'ar' ? 'نقطة متبقية' : 'points to go'}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressToNextTier}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600">
              {language === 'ar' ? currentTier.nameAr : currentTier.name}
            </span>
            <span className="text-xs font-medium text-orange-600">
              {nextTier.icon} {language === 'ar' ? nextTier.nameAr : nextTier.name}
            </span>
          </div>
        </div>
      )}

      {/* Available Rewards */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 flex items-center">
          <Gift className="w-4 h-4 mr-2 text-purple-600" />
          {language === 'ar' ? 'المكافآت المتاحة' : 'Available Rewards'}
        </h4>
        
        {rewards.slice(0, 3).map((reward, index) => (
          <motion.div
            key={reward.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-3 rounded-lg border-2 transition-all ${
              reward.unlocked 
                ? 'border-green-200 bg-green-50' 
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center flex-1">
                <div className="text-2xl mr-3">{reward.icon}</div>
                <div className="flex-1">
                  <h5 className="font-medium text-gray-900 text-sm">
                    {language === 'ar' ? reward.titleAr : reward.title}
                  </h5>
                  <p className="text-xs text-gray-600">
                    {language === 'ar' ? reward.descriptionAr : reward.description}
                  </p>
                  {reward.progress !== undefined && reward.maxProgress && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${(reward.progress / reward.maxProgress) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {reward.progress}/{reward.maxProgress}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <span className="text-sm font-bold text-yellow-600">
                    +{reward.points}
                  </span>
                  <p className="text-xs text-gray-500">
                    {language === 'ar' ? 'نقطة' : 'pts'}
                  </p>
                </div>
                {reward.unlocked ? (
                  <Trophy className="w-5 h-5 text-green-500" />
                ) : (
                  <Lock className="w-4 h-4 text-gray-400" />
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex space-x-3">
          <button className="flex-1 bg-yellow-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-yellow-600 transition-colors flex items-center justify-center">
            <Gift className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'استبدال النقاط' : 'Redeem Points'}
          </button>
          <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
            <Target className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'عرض الكل' : 'View All'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RewardsPanel;