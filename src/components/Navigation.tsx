import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  CreditCard, 
  Clock, 
  User,
  Settings
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Navigation: React.FC = () => {
  const { t, language } = useLanguage();

  const navItems = [
    { 
      to: '/', 
      icon: Home, 
      label: t('dashboard'),
      activeColor: '#3B82F6'
    },
    { 
      to: '/bills', 
      icon: CreditCard, 
      label: t('bills'),
      activeColor: '#8B5CF6'
    },
    { 
      to: '/history', 
      icon: Clock, 
      label: t('history'),
      activeColor: '#F59E0B'
    },
    { 
      to: '/profile', 
      icon: User, 
      label: language === 'ar' ? 'الملف' : 'Profile',
      activeColor: '#EC4899'
    },
    { 
      to: '/settings', 
      icon: Settings, 
      label: language === 'ar' ? 'الإعدادات' : 'Settings',
      activeColor: '#6B7280'
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-md mx-auto">
        {/* Background with advanced blur and border */}
        <div className="bg-white/95 backdrop-blur-2xl border-t border-gray-200/50 shadow-2xl" style={{ height: '65px' }}>
          {/* Top accent line */}
          <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
          
          <div className="flex justify-around items-center py-2 px-4">
            {navItems.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="group relative flex-1 flex flex-col items-center py-0"
              >
                {({ isActive }) => (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative flex flex-col items-center"
                  >
                    {/* Active background indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -inset-1 rounded-lg shadow-sm"
                        style={{ 
                          backgroundColor: `${item.activeColor}15`,
                          border: `1px solid ${item.activeColor}30`
                        }}
                      />
                    )}
                    
                    {/* Icon container with enhanced styling */}
                    <div className={`relative w-7 h-7 rounded-md flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? 'shadow-md transform -translate-y-0.5' 
                        : 'hover:bg-gray-100 hover:shadow-sm'
                    }`}
                    style={{
                      backgroundColor: isActive ? item.activeColor : 'transparent'
                    }}>
                      <item.icon className={`w-5 h-5 transition-all duration-300 ${
                        isActive 
                          ? 'text-white' 
                          : 'text-gray-500 group-hover:text-gray-700'
                      }`} />
                      
                      {/* Pulse effect for active state */}
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1.2, opacity: 0 }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="absolute inset-0 rounded-md"
                          style={{ backgroundColor: item.activeColor }}
                        />
                      )}
                    </div>
                    
                    {/* Label with enhanced typography */}
                    <span className={`text-xs font-medium mt-1 transition-all duration-300 ${
                      isActive 
                        ? 'text-gray-900' 
                        : 'text-gray-500 group-hover:text-gray-700'
                    }`}>
                      {item.label}
                    </span>
                    
                    {/* Active dot indicator */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full mt-0.5"
                        style={{ backgroundColor: item.activeColor }}
                      />
                    )}
                  </motion.div>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navigation;