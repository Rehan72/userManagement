import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"
import { useNotificationStore } from "../stores/index";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const toast = {
  success: (message, options = {}) => {
    useNotificationStore.getState().addNotification({ type: 'success', message, ...options });
  },
  error: (message, options = {}) => {
    useNotificationStore.getState().addNotification({ type: 'error', message, ...options });
  },
  warning: (message, options = {}) => {
    useNotificationStore.getState().addNotification({ type: 'warning', message, ...options });
  },
  info: (message, options = {}) => {
    useNotificationStore.getState().addNotification({ type: 'info', message, ...options });
  },
};
