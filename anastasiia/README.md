# Task 8: Mentor Dashboard — Memoization and Optimization

## What did I build and how does it work?

I built a Mentor Dashboard that shows a list of mentees and their latest feedback.
The user can search mentees by name and click a card to see the feedback panel below the list.

The app has 5 components: `App`, `SearchBar`, `MenteesList`, `MenteeCard`, `FeedbackPanel`.

State lives in `App`:
- `searchTerm` — controls the search input and filters the mentee list
- `selectedId` — controls which mentee's feedback is shown

Clicking the same card again deselects it and hides the feedback panel.

## Why did I make this design choice?

**Hardcoded data in `data.js` instead of an API** — this kept the re-render logs clean and easy to read, which is the main goal of this task.

**`selectedId` instead of the full mentee object in state** — `selectedMentee` is always derived from it with `MENTEES.find()`. Storing two pieces of state for the same thing causes sync bugs.

**All state and logic in `App`, props passed down** — components are simple and only responsible for rendering. This made it easy to add `useCallback` and `useMemo` in one place.

## What was the hardest part and how did I solve it?

The hardest part was understanding why `React.memo` alone was not enough.

Wrapping `MenteeCard` in `memo` did not stop re-renders until I also wrapped `handleSelect` in `useCallback`. The reason is that every render creates a new function reference — so `memo` sees a changed prop and re-renders anyway.

Adding `useCallback` gave `handleSelect` a stable reference and `memo` started working correctly.

**Before optimization** — typing one letter re-rendered everything:
SearchBar rendered
MenteesList rendered
MenteeCard rendered: Anna Nowak
MenteeCard rendered: Kamil Wróbel
MenteeCard rendered: Marta Kowalska
MenteeCard rendered: Piotr Zawadzki
FeedbackPanel rendered: Anna Nowak

**After optimization** — only the components that actually changed re-render:
SearchBar rendered
MenteesList rendered

`MenteeCard` and `FeedbackPanel` are silent — they skip the re-render because their props did not change.