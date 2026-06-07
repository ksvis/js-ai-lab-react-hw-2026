import { createPortal } from 'react-dom'

import { Notification } from '../Notification'
import { useNotificationStore } from '../../store/notificationStore'

import styles from './NotificationPortal.module.css'
import { notificationService } from '../../services/notificationService'

export const NotificationPortal = () => {
  const notifications = useNotificationStore(state => state.notifications)

  return createPortal(
    <div className={styles.container}>
      {notifications.map(notification => (
        <Notification
          key={notification.id}
          notification={notification}
          handleClose={() => notificationService.dismiss(notification.id)}
        />
      ))}
    </div>,
    document.body
  )
}
