# React Practice Tasks: JS AI Lab

This is a shared repository for the React practical assignments.
Read this file carefully before you start.

---

## How it works

1. Pick 🔴🔴🔴 **only one task** from the list below.
2. Clone this repository (if you haven't already), switch to `master`, and pull the latest changes:
   ```bash
   git clone <repository-url>
   git checkout master
   git pull origin master
   ```
   Then create your branch from `master`:
   ```bash
   🔴🔴🔴 git checkout -b your-name/task-N
   ```
3. Create a folder with your name inside this repository and put your solution in it.
4. Open a Pull Request.
5. Get 🔴🔴🔴 **2 approvals** from your teammates.
6. Review 🔴🔴🔴 **2 other tasks** from your teammates (if you want to do more, go for it, no limit).

You can only consider your task done when all four conditions are met: solution is complete (3), Pull Request is open (4), you have 2 approvals (5), and you have reviewed 2 others (6).

---

## Repository structure

```
/
├── README.md
├── your-name/
│   ├── README.md        <- required: explain your solution (see below)
│   └── src/
│       └── ...
├── teammate-name/
│   └── ...
```

Each person works in their own folder. Do not touch other people's folders.

---

## Setup

Each student creates their own independent Vite project inside their own folder. All projects live side by side in the same repository — this is intentional. Each folder has its own `package.json` and can be run completely independently.

Once you are  on your branch, run this from the root of the repository. It will create a folder with your name automatically:

```bash
npm create vite@latest your-name -- --template react
cd your-name
npm install
npm run dev
```

No TypeScript required. For styling, your choice: CSS Modules, Tailwind, styled-components, or plain CSS.

Commit and push only your `your-name` folder. Do not commit `node_modules` or `dist`.

To run someone else's project during review:
```bash
cd their-name
npm install
npm run dev
```

---

## Tasks

Pick only one. If two people want the same task, that is fine. Solutions will differ.

🔴🔴🔴 IMPORTANT! If a task does not specify a detail (the data source, the exact UI, the number of items), that is intentional. Make a decision and go with it. The goal of these tasks is hands-on practice writing components and logic. Everything else is secondary. If you made a choice that is not obvious, leave a short comment in your code so the reviewer knows what you had in mind.

---

### 🟢 Task 1: Forms: Controlled and Uncontrolled Components

Create two forms:
- A mentor form, filled out after a mock interview (questions asked, comments, recommendations).
- A mentee form, a short feedback or question form after a session.

Requirements:
- One form must be a **controlled component** (state via `useState`).
- The other must be an **uncontrolled component** (refs via `useRef`).
- Decide yourself which form is which and explain your choice in a comment or README.
- Add a submit button and a success notification (alert or Portal).

---

### 🟢 Task 2: Portals: Notifications

Create a `Notification` component that renders on top of the entire UI using React Portals.

Examples of notifications:
- Successful form submission
- New meeting reminder
- Warning about an unfilled field

Requirements:
- The component must render outside the main DOM tree using `ReactDOM.createPortal`.
- The notification must disappear automatically after 3 seconds.
- Add a smooth fade in / fade out animation via CSS (optional but encouraged).

---

### 🟢 Task 3: Pagination or Virtualization

Create a component with a list (for example, a list of mentee feedback) and implement either:
- **Pagination** with Next and Previous buttons, showing N items per page.
- **Virtualization** to render only the visible items using `react-window` or a manual implementation.

Choose one approach and explain why in your README.

---

### 🟢 Task 4: Error Boundary

Create an Error Boundary that catches errors in child components.

Examples of errors to catch:
- A component that fails to load data
- A component that throws during render

Requirements:
- Error Boundary must be a **class component**.
- Show a clear message to the user and a "Try again" button.
- Include an example where an error actually happens, for example a component with `throw new Error(...)`.

---

### 🟢 Task 5: Styling: Multiple Approaches

Take any component (for example, a mentee card or a feedback form) and style it three different ways:
- CSS Modules
- Styled Components
- Tailwind CSS

The component itself should be the same in all three versions. Only the styling approach changes.
Goal: get comfortable switching between different styling tools.

---

### 🟢 Task 6: Shared Notes: Context API

Create a `NotesContext` that stores mentor notes for multiple mentees.

Add:
- `NotesList` to display all notes.
- `AddNoteForm` as a form to add a new note.
- The context must be accessible from any component without prop drilling.

Goal: practice passing data through the component tree using Context API.

---

### 🟢 Task 7: Feedback Manager: useReducer and Custom Hook

Build a feedback manager with the ability to:
- Add, edit, and delete feedback entries.
- Manage all state logic via `useReducer`.
- Extract the business logic into a custom hook `useFeedbackManager`.

Goal: get comfortable with `useReducer` and writing your own hooks.

---

### 🟢 Task 8: Mentor Dashboard: Memoization and Optimization

Create a `MentorDashboard` component that shows a list of mentees and their latest feedback.

Optimize performance:
- Use `React.memo`, `useMemo`, and `useCallback`.
- Add `console.log` statements to track when re-renders happen.
- Show clearly in the README how the optimization reduced the number of re-renders.

Goal: learn how to prevent unnecessary re-renders.

---

### 🟢 Task 9: Mentee Pages: Lazy Loading and Suspense

Create an app with multiple routes:
- `/mentor` for a list of mentees
- `/mentee` for a personal profile page
- `/feedbacks` for a full feedback history

Load page components lazily using `React.lazy` and `Suspense`.
Add a "Loading..." fallback screen and error handling.

Goal: apply lazy loading and Suspense in a real routing context.

---

### 🟢 Task 10: HOC Practice: Higher Order Components

Create a Higher Order Component `withLoading`:
- Wraps any component and shows "Loading..." until data is ready.
- Apply it to at least one component, for example `MentorDashboard` or `FeedbackList`.

Goal: understand the HOC pattern and how to use it in practice.

---

## Your folder README

Every submission must include a `README.md` inside your folder.
Answer these three questions:

**What did I build and how does it work?**
A short description of your solution.

**Why did I make this design choice?**
For example: why controlled vs uncontrolled, why Context and not prop drilling, why this component structure.

**What was the hardest part and how did I solve it?**
Be honest. This is the most useful part for your own learning.

---

## Submission checklist

Before opening a Pull Request, check that:

- [ ] Your code runs without errors (`npm run dev` works)
- [ ] Your folder is named after you and contains only your files
- [ ] Your README answers all three questions
- [ ] You have not modified anyone else's folder
- [ ] The task requirements listed above are all met

Do not open a PR until your checklist is complete.

---

## How to submit

1. 🔴🔴🔴 Create a branch with your name and task number: `git checkout -b your-name/task-N`
2. Add your folder with the solution and README.
3. Push and open a Pull Request to `master`.
4. In the PR description, fill in the review template (see below).
5. Ask your teammates to review.

---

## Pull Request description template

When you open your PR, include this in the description:

```
Task: [number and name]

What I built:
[Short description]

My key decision:
[One design choice you made and why]

I would like feedback on:
[Something specific you are unsure about]
```

---

## How to review

When reviewing a teammate's PR, leave a comment with these three points.
"Looks good" on its own is not a valid review.

---

**1. What I liked**

Something specific, not just a general compliment.

Examples:
- "Nice use of `useCallback` here. It prevents unnecessary re-renders of the child component."
- "Clean separation between UI and logic, easy to follow."
- "Good naming. The function name makes it clear what it does without reading the body."
- "The loading state is handled in all three cases: loading, error, and success. Solid."
- "Smart choice to use `useRef` here instead of state. It avoids a re-render for something that doesn't affect the UI."

---

**2. What I would change and why**

One concrete suggestion with a reason. Not a demand, just a thought.

Examples:
- "I would extract this logic into a custom hook. Right now the component is doing too many things at once."
- "This `useEffect` has no cleanup function. It could cause a memory leak if the component unmounts before the fetch resolves."
- "The form validation runs on every keystroke. Using `debounce` would improve performance here."
- "I would move this hardcoded string into a constant. It is easier to update later and avoids typos."
- "This condition is hard to read at a glance. Extracting it into a variable with a clear name would help."

---

**3. One question for the author**

Something you genuinely didn't understand or are curious about.
The author is expected to reply to every question left in the review.

Examples:
- "Why did you choose an uncontrolled form here instead of controlled?"
- "What happens if the API returns an empty array? Did you handle that case?"
- "Could this component work without Context, or was it necessary here?"
- "Why `useReducer` instead of multiple `useState` calls? What was the reason?"
- "What does this prop do? I couldn't tell from the name alone."

---

## 🔴🔴🔴 Timeline

- **June 8**: Pull Request open with your solution
- **June 15**: 2 approvals received and 2 other tasks reviewed
- **June 22**: Lecturer's review completed

Starting **June 16**, Lecturer will begin reviewing all submissions, which means by that date your PR must be open, your solution complete, and you must already have 2 approvals.

Please note: getting 2 approvals is **your responsibility**, not your teammates'. It is not enough to wait for others to notice your PR. Reach out, ask for a review, follow up. Making sure your task is reviewed is part of the task.

---

## Questions?

If something is unclear, message me directly, but no later than **June 5**.