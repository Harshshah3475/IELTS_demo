## IELTS

### Quick Start

1) Prerequisites
- Node.js 18+ and npm 9+

2) Install dependencies
```bash
npm install
```

3) Run the dev server
```bash
npm run dev
```


### Tech Stack
- React + Vite
- Tailwind CSS
- Lucide React (icons)
- Motion (Framer Motion-compatible) for small animations

### Dark Mode Design
- Tailwind is configured with class-based dark mode (`darkMode: 'class'` in `tailwind.config.js`).
- An early, inline script in `index.html` applies the `dark` class to `<html>` before the app paints. It uses `localStorage` (key: `theme`) when set, otherwise follows the OS preference via `prefers-color-scheme`.

### Conventions and Choices
- Kept dark mode class solely on `<html>` to avoid cascading conflicts; all styling relies on Tailwind `dark:` utilities.
- Used `system` mode to respect OS settings when the user prefers. The icon for system is `Laptop` from Lucide for clarity.
- Minimal JS for theming: no context providers required; this keeps the surface small and works across routes/components.
.