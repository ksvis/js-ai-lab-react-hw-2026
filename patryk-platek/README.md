# Notifications System (React + Portals + Zustand)

## 1. What did I build and how does it work?

I built a reusable notification (toast) system in React using React Portals,
Zustand for state management, and a small service layer to control notification
lifecycle.

Notifications are rendered outside the main DOM tree using
`ReactDOM.createPortal`, which allows them to overlay the entire UI.

### How it works:

- A `notificationService.show(message, type)` function is used to create
  notifications.
- Each notification is stored in a Zustand store with an `id`, `message`,
  `type`, and `isClosing` state.
- The `NotificationPortal` subscribes to the store and renders all active
  notifications.
- Notifications automatically disappear after a set time.
- They can also be manually closed using a close button.
- Closing triggers a fade-out animation before the notification is removed from
  the DOM.

---

## 2. Why did I make this design choice?

I chose this architecture to keep the system scalable, predictable, and easy to
extend.

### Zustand instead of Context

I used Zustand instead of React Context because:

- It avoids unnecessary re-renders
- It is simpler for global UI state
- It allows accessing state outside React components (important for the service
  layer)

### Service layer instead of logic in components

I moved logic (timers, dismiss behavior) into `notificationService` because:

- Components stay purely presentational
- Business logic is centralized
- Both auto-dismiss and manual dismiss share the same logic

### React Portal

I used a portal to ensure notifications:

- Render above the entire application
- Are not affected by parent layout or overflow rules

### Feature-based structure

I grouped everything under a `notifications` feature to keep all related logic
in one place:

- store
- service
- components
- constants

This improves scalability and maintainability.

---

## 3. What was the hardest part and how did I solve it?

The hardest part was handling notification lifecycle with timers in
`notificationService`.

### The problem:

Initially, I had multiple `setTimeout` calls:

- one for auto-dismiss
- one for triggering close animation
- one for removing the notification

This caused issues like:

- duplicate dismiss calls
- race conditions between manual and auto close
- difficulty syncing animation timing with DOM removal

### The solution:

I refactored the system to:

- Use a single source of truth for dismissal (`dismiss()` method)
- Store all timers in a `Map` using notification IDs
- Cancel pending timers when a notification is manually dismissed
- Separate concerns:
  - `show()` only schedules auto-close
  - `dismiss()` handles animation + cleanup
  - store only manages state

This made the lifecycle predictable and removed duplicate or conflicting timer
executions.
