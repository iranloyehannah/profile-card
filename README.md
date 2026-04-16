# Frontend Wizards Stage 1B: Testable Profile Card

A responsive profile card built with React 19, Vite, and Tailwind CSS 4. The page uses semantic HTML, accessible interactions, and the exact `data-testid` hooks required for automated grading.

## Stack

- React `19.1.1`
- React DOM `19.1.1`
- Tailwind CSS `4.1.13`
- Vite
- Vitest + Testing Library

## Features

- Semantic structure with `article`, `header`, `figure`, `nav`, and `section`
- Required grading hooks:
  - `test-profile-card`
  - `test-user-name`
  - `test-user-bio`
  - `test-user-time`
  - `test-user-avatar`
  - `test-user-social-links`
  - `test-user-hobbies`
  - `test-user-dislikes`
- Live epoch time in milliseconds with `aria-live="polite"`
- Keyboard-focusable social links with visible focus styles
- Avatar support for both direct image URLs and uploaded files
- Responsive layout that stacks on small screens and switches to a two-column layout on wider screens
- Long text handling with `break-words` to avoid layout breakage on narrow screens
- Accessible labels for the avatar URL and upload controls

## Local Run

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Create a production build:

```bash
npm run build
```

## Testing

Run the test suite with:

```bash
npm test
```

## Submission Links

- Live URL: add your deployed Netlify, Vercel, or GitHub Pages URL here
- GitHub Repo: add your repository URL here

## Compliance Notes

- The implemented card satisfies the required grading hooks and semantic structure for the Stage 1B profile-card brief.
- The project uses React and Tailwind because that was the explicit build instruction for this workspace. If you need strict `HTML/CSS/vanilla JS only`, this implementation would need to be rewritten without React.

## Notes

- The current implementation uses a local SVG-based avatar by default, then swaps to a user-provided URL or uploaded image when changed.
- All visible rendered elements in the UI include a `data-testid` attribute to support automated checks.
