---
name: GoalBite theme system
description: Dark mode architecture, patterns used per-file, and gotchas for dynamic Tailwind class names.
---

## How dark mode works
- `ThemeContext` adds/removes `.dark` class on the `<html>` element.
- Tailwind v4 uses `@custom-variant dark (&:is(.dark *))` — standard `dark:` prefix works.
- CSS custom properties (`--background`, `--foreground`, `--card`, `--border`, etc.) switch values between `:root` and `.dark` in `index.css`.

## Patterns used per area
- **Authenticated app pages** (Dashboard, DietPlanner, Profile, Progress, Admin): `isDark` ternary from `useTheme()`.
- **Auth pages** (Login, Signup, ForgotPassword): static `dark:` Tailwind classes only.
- **Components** (Layout, OtpModal, IngredientsSelector): mix of `dark:` variants and `isDark` from `useTheme()`.
- **Public marketing pages** (Landing, Features, HowItWorks, About, Blog, etc.) via `PublicLayout`: intentionally light-only — no theme toggle on public pages by design.

## Dynamic class name gotcha
Tailwind cannot scan dynamic template literals like `` `dark:bg-${color}-900/20` ``. When a component takes a `color` prop and needs dark variants, use an explicit lookup object with complete class strings:
```ts
const COLOR_CLASSES = {
  emerald: { container: "bg-emerald-50 dark:bg-emerald-900/20 ..." },
  amber: { container: "bg-amber-50 dark:bg-amber-900/20 ..." },
};
```
This was applied in `IngredientsSelector.tsx`'s `Toggle` component and `CATEGORIES`/`DIETARY_OPTIONS` arrays.

**Why:** Tailwind's JIT scanner only generates CSS for complete class strings it finds in source files. Template literal interpolations that produce class names at runtime are invisible to the scanner and won't appear in the compiled CSS.

## Intentionally dark panels (do not "fix" these)
- Profile sidebar: subscription panel + targets panel use `bg-slate-900` on both themes — deliberate design.
- Progress "Log Today" panel: intentionally dark `bg-slate-900` on both themes.
- Dashboard "Generate Plan" CTA: dark gradient by design.
