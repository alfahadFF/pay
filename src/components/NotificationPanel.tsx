import React from 'react';
import { X, Bell, Clock, AlertTriangle, CheckCircle, Shield, Gift, Trash2 } from 'lucide-react';
import { useNotifications, type Notification } from '../context/NotificationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  const { notifications, markAsRead, markAllAsRead, removeNotification, clearAll } = useNotifications();
  const { language } = useLanguage();

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'bill_due': return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'transaction_complete': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'security': return <Shield className="w-5 h-5 text-red-500" />;
      case 'reminder': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'promotion': return <Gift className="w-5 h-5 text-purple-500" />;
      default: return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-blue-500';
      default: return 'border-l-gray-300';
    }
  };

  const formatTime = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return language === 'ar' ? `منذ ${minutes} دقيقة` : `${minutes}m ago`;
    } else if (hours < 24) {
      return language === 'ar' ? `منذ ${hours} ساعة` : `${hours}h ago`;
    } else {
      return language === 'ar' ? `منذ ${days} يوم` : `${days}d ago`;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 500 }}
          className="w-full bg-white rounded-t-3xl max-h-[85vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {language === 'ar' ? 'الإشعارات' : 'Notifications'}
              </h2>
              <p className="text-sm text-gray-600">
                {notifications.length} {language === 'ar' ? 'إشعار' : 'notifications'}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {notifications.length > 0 && (
                <>
                  <button
                    onClick={markAllAsRead}
                    className="text-blue-600 text-sm font-medium hover:text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-50"
                  >
                    {language === 'ar' ? 'قراءة الكل' : 'Mark All Read'}
                  </button>
                  <button
                    onClick={clearAll}
                    className="text-red-600 text-sm font-medium hover:text-red-700 px-3 py-1 rounded-lg hover:bg-red-50"
                  >
                    {language === 'ar' ? 'مسح الكل' : 'Clear All'}
                  </button>
                </>
              )}
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Bell className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-center">
                  {language === 'ar' ? 'لا توجد إشعارات' : 'No notifications'}
                </p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`bg-white rounded-xl border-l-4 ${getPriorityColor(notification.priority)} shadow-sm border border-gray-100 p-4 ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="flex-shrink-0 mt-1">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-semibold text-sm ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                              {notification.title}
                            </h3>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">
                              {formatTime(notification.timestamp)}
                            </span>
                            <div className="flex items-center space-x-2">
                              {notification.actionUrl && (
                                <Link
                                  to={notification.actionUrl}
                                  onClick={() => {
                                    markAsRead(notification.id);
                                    onClose();
                                  }}
                                  className="text-blue-600 text-xs font-medium hover:text-blue-700"
                                >
                                  {language === 'ar' ? 'عرض' : 'View'}
                                </Link>
                              )}
                              {!notification.read && (
                                <button
                                  onClick={() => markAsRead(notification.id)}
                                  className="text-gray-500 text-xs hover:text-gray-700"
                                >
                                  {language === 'ar' ? 'قراءة' : 'Mark Read'}
                                </button>
                              )}
                              <button
                                onClick={() => removeNotification(notification.id)}
                                className="text-red-500 hover:text-red-700 p-1"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NotificationPanel;