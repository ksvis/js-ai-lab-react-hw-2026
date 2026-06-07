import { useState } from 'react'
import {
  NotificationPortal,
  notificationService,
  type NotificationType,
} from './features/notifications'

function App() {
  const [message, setMessage] = useState('')
  const [type, setType] = useState<NotificationType>('success')

  const handleSubmit = () => {
    if (!message.trim()) return

    notificationService.show(message, type)
  }

  return (
    <>
      <NotificationPortal />

      <div style={{ padding: 24, display: 'grid', gap: 12, maxWidth: 400 }}>
        <h2>Notification system demo</h2>

        {/* MESSAGE INPUT */}
        <input
          type="text"
          placeholder="Enter notification message..."
          value={message}
          onChange={e => setMessage(e.target.value)}
        />

        {/* TYPE SELECT */}
        <select
          value={type}
          onChange={e =>
            setType(e.target.value as 'success' | 'warning' | 'error')
          }
        >
          <option value="success">Success</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
        </select>

        {/* SUBMIT */}
        <button onClick={handleSubmit}>Show notification</button>
      </div>
    </>
  )
}

export default App
