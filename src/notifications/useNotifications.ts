import { useSyncExternalStore } from 'react';
import {
  getNotifications,
  subscribeToNotifications,
} from './notificationStore';

/** The notifications on screen. The component renders again when they change. */
export const useNotifications = () =>
  useSyncExternalStore(subscribeToNotifications, getNotifications);
