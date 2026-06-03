# Task 5 — Styling: Multiple Approaches

This folder contains my solution for **Task 5**: a single `MenteeCard` component styled three different ways:

- **CSS Modules**
- **styled-components**
- **Tailwind CSS**

The component structure (markup + props) is shared. Only the styling approach changes.

## What I built

The shared, “unstyled” component lives in:

- `src/components/MenteeCardBase/MenteeCardBase.jsx`

Each styling approach wraps the same base component by passing a `classNames` map:

- CSS Modules: `src/components/MenteeCardCssModule/`
	- `MenteeCardCssModule.jsx`
	- `MenteeCardCssModule.module.css`
- styled-components: `src/components/MenteeCardStyledComponents/MenteeCardStyledComponents.jsx`
	- Uses `createGlobalStyle` to define scoped styles for the card classes
- Tailwind: `src/components/MenteeCardTailwind/MenteeCardTailwind.jsx`
	- Uses Tailwind utility classes (including a few arbitrary values to reuse existing CSS variables)

The page renders all three variants side-by-side:

- `src/App.jsx`

## Tailwind setup

Tailwind is configured for **Tailwind v4** with Vite:

- `@tailwindcss/vite` is enabled in `vite.config.js`
- Tailwind is imported globally via `@import "tailwindcss";` in `src/index.css`

## How to run

From the repository root:

```bash
cd mateusz
npm install
npm run dev
```

### Windows / PowerShell note

If your PowerShell blocks `npm` because scripts are disabled, use the Windows executable shim:

```bash
cd mateusz
npm.cmd install
npm.cmd run dev
```
