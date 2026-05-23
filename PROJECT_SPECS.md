# PROJECT_SPEC.md

# Habit Tracker App (MVP)

## 1. Project Overview

### Project Name
Habit Tracker

### Goal
Build a web application that helps users create and maintain daily habits by tracking completion, viewing consistency trends, and monitoring streaks.

The app should encourage users to stay consistent through simple habit management and visual analytics.

---

## 2. Problem Statement

People often struggle to maintain habits because they lack:
- A simple way to record daily progress
- Motivation through visible streaks
- Clear visualization of consistency over time

This app solves these problems by allowing users to manage habits and analyze their weekly consistency.

---

## 3. MVP Features

### Authentication
Users must be able to:

- Sign up
- Log in
- Log out
- Stay authenticated via token/session

---

### Habit Management

Users can:

- Add a new habit
- Edit/update existing habit
- Delete a habit
- Mark habit as completed for today
- Unmark completion if marked accidentally

---

### Habit Tracking

For each habit, the app should show:

- Habit name
- Completion status for today
- Current streak
- Total completions

---

### Weekly Consistency Analysis

Users should be able to view:

- Current week consistency
- Previous week consistency
- Daily completion breakdown
- Completion percentage

Examples:
- 5/7 days completed
- 71% consistency

---

### Streak Tracking

Show:

- Current streak
- Longest streak (optional for MVP if easy)

Rules:
- Consecutive completed days increase streak
- Missing one day resets streak

---

## 4. Pages

---

### 4.1 Homepage (`/`)

Purpose:
Landing page introducing the app.

Sections:

- Hero section
- Short app description
- Features overview
- Login button
- Signup button

---

### 4.2 Signup Page (`/signup`)

Fields:

- Name
- Email
- Password
- Confirm password

Actions:

- Register account
- Redirect to dashboard after success

---

### 4.3 Login Page (`/login`)

Fields:

- Email
- Password

Actions:

- Authenticate user
- Redirect to dashboard

---

### 4.4 Dashboard Page (`/dashboard`)

Main habit management page.

Features:

- Add new habit
- Habit list
- Edit habit
- Delete habit
- Mark habit as done
- View current streak

Each habit card should display:

- Habit title
- Done / Not done status
- Current streak
- Edit button
- Delete button

---

### 4.5 Analysis Page (`/analysis`)

Visual analytics page.

Features:

- Current week consistency chart
- Previous week consistency chart
- Completion percentages
- Weekly comparison

Suggested visualizations:

- Bar chart
- Progress bars
- Weekly calendar grid

---

## 5. Core User Flow

### New User

1. Visit homepage
2. Create account
3. Log in
4. Add habits
5. Mark habits daily
6. Check streaks
7. View analysis page

---

### Returning User

1. Log in
2. Mark today's habits
3. Check streak updates
4. Review consistency analytics

---

## 6. Functional Requirements

### Authentication

Must support:

- Secure signup
- Secure login
- Protected routes
- Logout

---

### Habit CRUD

Must support:

- Create habit
- Read habit list
- Update habit
- Delete habit

---

### Completion Tracking

Must support:

- Toggle completion for current date
- Save completion history

---

### Streak Calculation

System must:

- Calculate consecutive completed days
- Reset streak after missed day

---

### Weekly Analysis

System must:

- Calculate current week completion
- Calculate previous week completion
- Compare both weeks

---

## 7. Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios

Suggested libraries:

- Recharts (for charts)
- React Hook Form
- Zustand or Context API

---

### Backend

- FastAPI
- Python

Suggested libraries:

- SQLAlchemy
- Pydantic
- JWT Authentication
- Passlib (password hashing)

---

### Database

Recommended:

- PostgreSQL

Alternative:

- SQLite (for MVP simplicity)

---

## 8. Data Models

---

### User

```json
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "password_hash": "string",
  "created_at": "datetime"
}
```

---

### Habit

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "title": "string",
  "created_at": "datetime"
}
```

---

### Habit Completion

```json
{
  "id": "uuid",
  "habit_id": "uuid",
  "date": "YYYY-MM-DD",
  "completed": true
}
```

---

## 9. Non-Functional Requirements

App should be:

- Responsive
- Fast
- Easy to use
- Mobile friendly
- Secure
- Clean UI

---

## 10. Success Criteria

The MVP is successful if users can:

- Create an account
- Log in
- Add habits
- Edit habits
- Delete habits
- Mark habits completed
- See streaks
- View weekly consistency analytics

---

## 11. Future Enhancements (Post-MVP)

Possible future features:

- Habit categories
- Reminder notifications
- Longest streak tracking
- Monthly analytics
- AI habit recommendations
- Social accountability
- Dark mode
- Habit notes
- Calendar heatmap
- Export progress data