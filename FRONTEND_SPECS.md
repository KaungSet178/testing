# FRONTEND_SPEC.md

# Habit Tracker Frontend Specification

## 1. Tech Stack

- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios

Recommended libraries:
- React Hook Form
- Zustand (or Context API)
- Recharts
- React Icons

---

## 2. Frontend Folder Structure

```bash
src/
 ├── assets/
 ├── components/
 ├── pages/
 ├── layouts/
 ├── hooks/
 ├── services/
 ├── store/
 ├── utils/
 ├── types/
 ├── App.jsx
 └── main.jsx
```

---

## 3. Routes

### Public Routes

```bash
/
```
Homepage

```bash
/login
```
Login page

```bash
/signup
```
Signup page

---

### Protected Routes

```bash
/dashboard
```
Main habit management page

```bash
/analysis
```
Analytics page

---

## 4. Layouts

### PublicLayout

Used for:

- Homepage
- Login
- Signup

---

### DashboardLayout

Includes:

- Navbar
- Sidebar (optional)
- Main content area

Used for:

- Dashboard
- Analysis

---

## 5. Pages

---

### Homepage

Purpose:
Landing page introducing app.

Sections:

- Hero section
- App description
- Feature highlights
- CTA buttons:
  - Login
  - Sign Up

---

### Login Page

Fields:

- Email
- Password

Actions:

- Validate inputs
- Submit login request
- Save auth token
- Redirect to dashboard

Error handling:

- Invalid credentials
- Empty fields

---

### Signup Page

Fields:

- Name
- Email
- Password
- Confirm Password

Actions:

- Validate inputs
- Submit signup request
- Redirect to dashboard

Validation:

- Required fields
- Valid email
- Password match

---

### Dashboard Page

Main habit tracking page.

Features:

### Add Habit

Input:

- Habit title

Action:

- Create new habit

---

### Habit List

Display each habit as a card.

Habit Card should show:

- Habit title
- Done / Not done badge
- Current streak
- Mark as done button
- Edit button
- Delete button

---

### Edit Habit

Modal or inline edit.

Allows:

- Update habit title

---

### Delete Habit

Confirmation required.

---

### Mark Habit as Done

Toggle today's completion.

Updates:

- UI immediately
- Streak value

---

### Empty State

If no habits:

- Show friendly message
- Encourage adding first habit

---

### Analysis Page

Visual analytics.

Components:

### Current Week Consistency

Show:

- Days completed
- Percentage
- Chart

---

### Previous Week Consistency

Show:

- Days completed
- Percentage
- Chart

---

### Comparison Summary

Examples:

- +20% better than last week
- Same as last week

---

## 6. Components

---

### Navbar

Contains:

- App logo
- Dashboard link
- Analysis link
- Logout button

---

### HabitForm

Reusable for:

- Add habit
- Edit habit

Fields:

- Habit title

---

### HabitCard

Props:

- title
- completed
- streak

Actions:

- toggleComplete
- edit
- delete

---

### StreakBadge

Displays:

- current streak
- icon/fire symbol

---

### WeeklyChart

Displays:

- current week data
- previous week data

Use Recharts.

---

### ProtectedRoute

Checks:

- auth token exists

Redirects:

- /login if unauthorized

---

## 7. State Management

Store:

### Auth State

- user
- token
- login()
- logout()

---

### Habit State

- habits[]
- addHabit()
- updateHabit()
- deleteHabit()
- toggleCompletion()

---

### Analysis State

- currentWeekStats
- previousWeekStats

---

## 8. API Service Layer

Create:

```bash
src/services/api.js
```

Functions:

```javascript
login()
signup()
getHabits()
createHabit()
updateHabit()
deleteHabit()
toggleHabitCompletion()
getAnalytics()
```

---

## 9. Validation Rules

Habit title:

- required
- minimum 2 characters

Email:

- valid email

Password:

- minimum 6 characters

---

## 10. UI Requirements

Design principles:

- clean
- minimal
- responsive
- mobile friendly

Use:

- card-based layout
- consistent spacing
- rounded corners
- soft shadows
- accessible buttons

---

## 11. Error Handling

Show clear messages for:

- network errors
- authentication failure
- invalid input
- server failure

---

## 12. Loading States

Show loading indicators for:

- login/signup
- fetching habits
- saving habit
- deleting habit
- loading analysis
