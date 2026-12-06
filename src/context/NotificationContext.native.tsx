import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as Notifications from 'expo-notifications';
import { useLanguage } from './LanguageContext';

export interface Notification {
  id: string;
  type: 'bill_due' | 'transaction_complete' | 'security' | 'reminder' | 'promotion';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  data?: any;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { language } = useLanguage();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    initializeNotifications();
  }, [language]);

  const initializeNotifications = () => {
    const sampleNotifications: Notification[] = [
      {
        id: '1',
        type: 'bill_due',
        title: language === 'ar' ? 'فاتورة مستحقة' : 'Bill Due',
        message: language === 'ar' ? 'فاتورة الكهرباء مستحقة خلال 3 أيام' : 'Electricity bill due in 3 days',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        read: false,
        priority: 'high'
      },
      {
        id: '2',
        type: 'transaction_complete',
        title: language === 'ar' ? 'تم التحويل' : 'Transfer Complete',
        message: language === 'ar' ? 'تم تحويل 2,500 ل.س بنجاح' : '2,500 SYP transferred successfully',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        read: false,
        priority: 'medium'
      },
      {
        id: '3',
        type: 'security',
        title: language === 'ar' ? 'تسجيل دخول جديد' : 'New Login',
        message: language === 'ar' ? 'تم تسجيل الدخول من جهاز جديد' : 'Login from new device detected',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        read: true,
        priority: 'high'
      }
    ];
    setNotifications(sampleNotifications);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = async (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);

    // Send push notification
    await Notifications.scheduleNotificationAsync({
      content: {
        title: notification.title,
        body: notification.message,
        priority: notification.priority === 'high' ? 'high' : 'normal',
      },
      trigger: null,
    });
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification,
      clearAll
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};