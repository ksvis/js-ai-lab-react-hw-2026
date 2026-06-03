# Task 5 — Styling: Multiple Approaches

This folder contains my solution for **Task 5**: a single `MenteeCard` component styled three different ways:

- **CSS Modules**
- **styled-components**
- **Tailwind CSS**

The component structure (markup + props) is shared. Only the styling approach changes.

## What did I build and how does it work?

I built a single presentational component called `MenteeCard` and rendered it in three styling implementations:

- CSS Modules
- styled-components
- Tailwind CSS

To guarantee the component is the same in all versions, the markup is defined once in `MenteeCardBase` and each styling approach is just a thin wrapper that passes a `classNames` map into the base component.

At runtime:

- `MenteeCardBase` renders the same HTML structure every time (avatar, name/headline/status, bio, skills, actions).
- Each variant provides the `classNames` object (either from a `.module.css` file, from styled-components global styles + class names, or from Tailwind utility strings).
- `App.jsx` renders the 3 variants side-by-side so the only difference you see is the styling approach.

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

## Why did I make this design choice?

- **Single source of truth for markup**: putting the JSX in `MenteeCardBase` prevents accidental drift between the three variants. If I change the structure once, all three versions stay identical.
- **Swappable styling layer**: the `classNames` map is a simple “adapter” interface that works for CSS Modules, styled-components, and Tailwind without changing the base component.
- **No new design system**: the styles reuse the existing CSS variables from `src/index.css` (light/dark values) so all three approaches match the app’s theme.
- **styled-components choice**: I used `createGlobalStyle` with unique class names (e.g. `mc-sc-*`) to keep the base component unchanged while still demonstrating styled-components.

## What was the hardest part and how did I solve it?

The hardest part was getting **Tailwind v4** working reliably in this Vite setup.

What went wrong initially:

- Some Tailwind class strings used invalid arbitrary value syntax (e.g. `text-[color:var(--text)]`), which meant Tailwind didn’t generate the expected utilities.
- Tailwind processing was easy to “half-configure” (loaded, but missing utilities), which made the Tailwind card look like it had no box styling.

How I solved it:

- Switched to the official Tailwind v4 Vite plugin (`@tailwindcss/vite`) in `vite.config.js`.
- Fixed the arbitrary value syntax in the Tailwind variant (using forms like `text-[var(--text)]`, `bg-[var(--bg)]`, etc.).
- Avoided double-processing Tailwind by not running Tailwind through PostCSS once the Vite plugin is enabled.

One extra real-world snag I hit on Windows: PowerShell blocked `npm.ps1` due to execution policy, so the reliable workaround was using `npm.cmd`.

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
