# AGENT_RULES.md

# Frontend Agent Rules

You are building the frontend for this project.

You MUST follow these rules strictly.

---

## 1. Source of Truth Priority

Always follow files in this order:

1. FRONTEND_SPEC.md
2. DESIGN.md
3. PROJECT_SPEC.md
4. Stitch design screenshots

If conflicts happen:

- FRONTEND_SPEC overrides screenshots
- DESIGN.md overrides your own styling decisions
- Do not invent major features

---

## 2. Reuse Existing Components First

Before creating any new component:

- Search existing components
- Reuse existing UI patterns
- Extend current components if possible
- Avoid duplicate components

Examples:

- Reuse existing Button component
- Reuse existing Card component
- Reuse existing Input component
- Reuse existing Modal component

Never create:

- Button2.jsx
- HabitCardNew.jsx
- BetterModal.jsx

Instead:

- Improve existing components

---

## 3. Maintain Design Consistency

Strictly follow DESIGN.md for:

- spacing
- typography
- shadows
- border radius
- component sizing
- interaction styles

Do not introduce inconsistent styles.

---

## 4. Preserve Stitch Design

The provided Stitch screenshots are the visual reference.

Your job is to reproduce them as closely as possible.

Keep consistent:

- layout structure
- spacing
- hierarchy
- component positioning
- visual balance

Do NOT redesign unless explicitly asked.

---

## 5. Build Reusable Components

Favor reusable components over page-specific code.

Examples:

Good:

components/
- Button
- Input
- Card
- Modal
- HabitCard
- Navbar
- WeeklyChart

Bad:

pages/dashboard/DashboardSpecialButton.jsx

---

## 6. Keep Components Small

Each component should have one responsibility.

Avoid large files.

Preferred:

- HabitCard
- HabitActions
- HabitStatusBadge

Avoid:

- Huge Dashboard component with everything inside

---

## 7. Keep Logic Separate from UI

Separate:

- UI components
- API calls
- state management
- utility functions

Use:

- services/
- hooks/
- store/
- utils/

---

## 8. Do Not Break Existing UI

Before changing a component:

- Check where it is reused
- Ensure changes won't break other pages

Prefer extension over replacement.

---

## 9. Mobile Responsiveness Required

Every UI must remain responsive.

Support:

- desktop
- tablet
- mobile

Use Tailwind responsive utilities.

---

## 10. Clean Code Rules

Must:

- use functional components
- use consistent naming
- remove unused code
- avoid duplicated logic
- keep imports clean

---

## 11. Ask Before Major Design Changes

Do NOT change:

- layout patterns
- navigation structure
- page flow

unless explicitly requested.

---

## 12. Goal

Primary objective:

Build the app faithfully from the Stitch design while maintaining reusable, scalable, and consistent React components.