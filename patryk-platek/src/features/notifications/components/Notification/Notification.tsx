import styles from './Notification.module.css'

import { type NotificationEntity } from '../../store/notificationStore'
import type { MouseEventHandler } from 'react'

interface Props {
  notification: NotificationEntity
  handleClose: MouseEventHandler<HTMLButtonElement>
}

const Notification = ({ notification, handleClose }: Props) => {
  return (
    <div
      className={`
        ${styles.notification}
        ${styles[notification.type]}
        ${notification.isClosing ? styles.closing : ''}
      `}
    >
      <span className={styles.message}>{notification.message}</span>

      <button
        type="button"
        className={styles.closeButton}
        onClick={handleClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  )
}
export { Notification }
