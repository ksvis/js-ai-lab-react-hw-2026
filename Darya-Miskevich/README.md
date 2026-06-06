Markdown

# Feedback Manager Solution (Task 7)

This is my solution for Task 7, focusing on state management using `useReducer` and a custom hook.

---

## 1. What did I build and how does it work?

I built a feedback application that allows users to submit and manage reviews.

- **Core Features:** \* Add feedback with a name and text message.
  - Edit feedback entries using an inline editor.
  - Delete feedback entries.
- **Logic:** The state logic is in a custom hook `useFeedbackManager`, which holds the `useReducer` logic to handle CRUD operations. The UI is split into a form and a dynamic list that renders view and edit modes based on the application state.

---

## 2. Why did I make this design choice?

- **`useReducer` for State Management:** The application involves complex state transitions (switching between view and edit modes, managing list updates)
- **Custom Hook Pattern:** By moving all logic into `useFeedbackManager`, the UI components remain "dumb" (declarative). This separation of concerns makes the code significantly easier to test and maintain.
- **Component Composition:** I split the feedback items into `FeedbackView` and `FeedbackEdit` to ensure the logic for "displaying" vs "editing" an item is clearly separated and doesn't pollute the main list component.

---

## 3. What was the hardest part and how did I solve it?

### Refactoring for Clarity

Initially, the `Feedback` component was too large and difficult to maintain. It handled the layout, the display mode, and the editing mode all in one file. During the refactoring, I encountered bugs where data was lost

- **My Solution:** I refactored the code by separating concerns. I created a dedicated `Card` component for consistent styling and split the `Feedback` logic into `FeedbackView` and `FeedbackEdit`. This improved readability. And for debugging I used **React DevTools** to trace the state flow wich helps me to understand and catch problems. 
