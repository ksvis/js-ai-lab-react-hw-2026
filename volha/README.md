# Feedback Manager (useReducer + Custom Hook)

## What did I build and how does it work?

I built a Feedback Manager application that allows users to add, edit, and delete feedback entries.

All application state is managed using `useReducer`, and the business logic is extracted into a custom hook called `useFeedbackManager`.

The app works as follows:
- The user adds feedback through a controlled input form
- Feedback items are stored in a single state managed by a reducer
- Each action (add, edit, delete) is handled through dispatching actions
- The UI updates automatically based on the reducer state

---

## Why did I make this design choice?

I used `useReducer` because all state changes in this app are related (feedback list updates). Instead of using multiple `useState` hooks, I centralized all logic in one reducer to make state transitions predictable and easier to manage.

This approach makes the logic:
- More structured (all actions in one place)
- Easier to debug
- Easier to scale if more features are added

I also extracted the logic into a custom hook (`useFeedbackManager`) to separate business logic from UI components. This keeps components clean and focused only on rendering.

The UI components only call functions like `addFeedback`, `editFeedback`, and `deleteFeedback` without knowing how state is managed internally.

---

## What was the hardest part and how did I solve it?

The hardest part was understanding how `useReducer` replaces multiple `useState` hooks and how `dispatch` controls state changes.

At first, it was unclear how state updates happen without directly modifying state.

I solved this by focusing on the flow:
1. User triggers an action in the UI
2. `dispatch` sends an action object to the reducer
3. The reducer receives the current state and action
4. It returns a new updated state
5. React re-renders the UI automatically

After understanding this pattern, it became clear that `useReducer` is a better fit for managing structured state logic like this feedback system.

---

## Key takeaway

This project helped me understand how to:
- Manage complex state using `useReducer`
- Structure state changes using actions and a reducer
- Separate logic from UI using a custom hook