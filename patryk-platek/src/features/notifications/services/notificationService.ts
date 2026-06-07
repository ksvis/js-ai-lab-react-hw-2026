import { NOTIFICATION_TIMING } from '../CONSTANTS/NOTIFICATION'
import {
  useNotificationStore,
  type NotificationType,
} from '../store/notificationStore'

const timers = new Map<
  string,
  {
    autoClose?: ReturnType<typeof setTimeout>
    remove?: ReturnType<typeof setTimeout>
  }
>()

export const notificationService = {
  show(message: string, type: NotificationType) {
    const id = crypto.randomUUID()

    useNotificationStore.getState().addNotification({
      id,
      message,
      type,
      isClosing: false,
    })

    // auto-dismiss timer
    const autoClose = setTimeout(() => {
      this.dismiss(id)
    }, NOTIFICATION_TIMING.visible)

    timers.set(id, { autoClose })
  },

  dismiss(id: string) {
    const store = useNotificationStore.getState()

    const notification = store.notifications.find(n => n.id === id)

    if (!notification || notification.isClosing) return

    // start exit animation
    store.closeNotification(id)

    // cancel auto-close timer
    const t = timers.get(id)

    if (t?.autoClose) clearTimeout(t.autoClose)
    if (t?.remove) clearTimeout(t.remove)

    timers.delete(id)

    // remove after animation finishes
    const removeTimer = setTimeout(() => {
      useNotificationStore.getState().removeNotification(id)
    }, NOTIFICATION_TIMING.exitAnimation)

    timers.set(id, {
      remove: removeTimer,
    })
  },
}
