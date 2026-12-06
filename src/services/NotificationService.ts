import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const initializeNotifications = async () => {
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return;
    }
    
    const token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log('Push token:', token);
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#1E40AF',
    });
  }
};

export const scheduleBillReminder = async (billName: string, dueDate: Date) => {
  const reminderDate = new Date(dueDate);
  reminderDate.setDate(reminderDate.getDate() - 1); // Remind 1 day before

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Bill Reminder',
      body: `Your ${billName} bill is due tomorrow`,
      data: { type: 'bill_reminder', billName },
    },
    trigger: reminderDate,
  });
};

export const sendTransactionNotification = async (type: 'sent' | 'received', amount: string) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: type === 'sent' ? 'Money Sent' : 'Money Received',
      body: `${amount} has been ${type} successfully`,
      data: { type: 'transaction', transactionType: type },
    },
    trigger: null,
  });
};