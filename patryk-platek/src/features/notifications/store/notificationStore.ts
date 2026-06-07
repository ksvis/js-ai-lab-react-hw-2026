import { create } from 'zustand'

type NotificationType = 'success' | 'warning' | 'error'

interface NotificationEntity {
  id: string
  message: string
  type: NotificationType

  isClosing: boolean
}

interface NotificationStore {
  notifications: NotificationEntity[]

  addNotification: (notification: NotificationEntity) => void

  closeNotification: (id: string) => void

  removeNotification: (id: string) => void
}

const useNotificationStore = create<NotificationStore>(set => ({
  notifications: [],

  addNotification: notification => {
    set(state => ({
      notifications: [...state.notifications, notification],
    }))
  },

  removeNotification: id => {
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== id),
    }))
  },

  closeNotification: id =>
    set(state => ({
      notifications: state.notifications.map(notification =>
        notification.id === id ?
          {
            ...notification,
            isClosing: true,
          }
        : notification
      ),
    })),
}))

export { useNotificationStore }
export type { NotificationType, NotificationEntity, NotificationStore }
