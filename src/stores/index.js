import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  isAuthenticated: !!localStorage.getItem('token'),
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  login: (userData, token) => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
    }
    set({ isAuthenticated: true, user: userData, token });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ isAuthenticated: false, user: null, token: null });
  },
  setIsAuthenticated: (status) => set({ isAuthenticated: status }),
}));

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  addNotification: (notification) => {
    const id = Date.now() + Math.random();
    const newNotification = { id, ...notification, duration: notification.duration || 4000 };
    set((state) => ({ notifications: [...state.notifications, newNotification] }));
    if (newNotification.duration > 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, newNotification.duration);
    }
  },
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter((n) => n.id !== id)
  })),
  clearNotifications: () => set({ notifications: [] }),
}));