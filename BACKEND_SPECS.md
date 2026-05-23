# BACKEND_SPEC.md

# Habit Tracker Backend Specification

## 1. Tech Stack

- FastAPI
- Python
- SQLAlchemy
- Pydantic
- JWT Authentication
- Passlib (password hashing)

Recommended DB:

- PostgreSQL

For MVP:

- SQLite acceptable

---

## 2. Backend Folder Structure

```bash
backend/
 ├── app/
 │   ├── main.py
 │   ├── database.py
 │   ├── models/
 │   ├── schemas/
 │   ├── routes/
 │   ├── services/
 │   ├── auth/
 │   └── utils/
```

---

## 3. Core Modules

---

### Authentication Module

Responsibilities:

- signup
- login
- JWT creation
- token validation
- password hashing

---

### Habit Module

Responsibilities:

- create habit
- update habit
- delete habit
- list habits

---

### Completion Module

Responsibilities:

- mark habit done
- unmark habit
- store daily completion history

---

### Analytics Module

Responsibilities:

- streak calculation
- weekly consistency
- previous week comparison

---

## 4. Database Models

---

### User

Fields:

```python
id
name
email
password_hash
created_at
```

---

### Habit

Fields:

```python
id
user_id
title
created_at
```

---

### HabitCompletion

Fields:

```python
id
habit_id
date
completed
```

---

## 5. API Endpoints

---

## Auth Endpoints

### POST /auth/signup

Request:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "secret"
}
```

Response:

```json
{
  "token": "jwt_token"
}
```

---

### POST /auth/login

Request:

```json
{
  "email": "john@example.com",
  "password": "secret"
}
```

Response:

```json
{
  "token": "jwt_token"
}
```

---

## Habit Endpoints

---

### GET /habits

Returns all user habits.

---

### POST /habits

Request:

```json
{
  "title": "Drink Water"
}
```

---

### PUT /habits/{habit_id}

Update habit title.

---

### DELETE /habits/{habit_id}

Delete habit.

---

## Completion Endpoints

---

### POST /habits/{habit_id}/toggle

Toggle completion for today.

Response:

```json
{
  "completed": true,
  "current_streak": 5
}
```

---

## Analytics Endpoints

---

### GET /analytics

Response:

```json
{
  "current_week": {
    "completed_days": 5,
    "percentage": 71
  },
  "previous_week": {
    "completed_days": 4,
    "percentage": 57
  }
}
```

---

## 6. Authentication Flow

1. User signs up or logs in
2. Server validates credentials
3. Server returns JWT
4. Frontend stores token
5. Protected requests send:

```bash
Authorization: Bearer <token>
```

---

## 7. Business Logic

---

### Streak Calculation

Rules:

- consecutive completed days increase streak
- missing a day resets streak

---

### Weekly Consistency

Calculate:

Current week:

- total completed days
- completion percentage

Previous week:

- total completed days
- completion percentage

---

## 8. Validation Rules

---

### Signup

- valid email
- unique email
- password min 6 chars

---

### Habit

- title required
- title min 2 chars

---

## 9. Error Handling

Return consistent errors:

```json
{
  "detail": "Habit not found"
}
```

HTTP codes:

- 200 OK
- 201 Created
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Server Error

---

## 10. Security Requirements

- hash passwords
- never store plain passwords
- JWT expiration
- protected routes
- CORS configuration

---

## 11. Future Enhancements

- reminder notifications
- longest streak
- monthly analytics
- habit categories
- notes
- AI habit suggestions