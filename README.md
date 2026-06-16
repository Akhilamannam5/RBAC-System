# Task 9 - Authentication System & Role-Based Access Control (RBAC)

## Project Overview

This project is a secure Authentication and Role-Based Access Control (RBAC) system developed using React.js, Node.js, Express.js, and MySQL.

The system allows users to register, log in securely, and access different resources based on their assigned roles.

---

## Features Implemented

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Password Validation
- Token Expiration

### Role-Based Access Control
- Admin
- Instructor
- Student

### User Features
- User Profile
- Dashboard
- User Management
- Edit User
- Delete User

### Dashboard
- Total Users
- Admin Count
- Instructor Count
- Student Count
- Recently Registered Users

### Security
- JWT Protected Routes
- Role Validation Middleware
- Password Encryption
- Input Validation
- Secure API Responses

---

# Tech Stack

## Frontend
- React.js
- HTML5
- CSS3
- JavaScript ES6
- React Router
- Axios

## Backend
- Node.js
- Express.js

## Database
- MySQL

## Authentication
- JWT
- bcrypt

---

# Project Structure

```
Task9_RBAC_System/

├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── config/
│   └── package.json
│
├── database/
│   └── database.sql
│
├── screenshots/
│
└── README.md
```

---

# Installation

## Clone Repository

```
git clone <repository-url>
```

---

## Backend Setup

```
cd backend

npm install

npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```
cd frontend

npm install

npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

# Environment Variables

Create:

```
backend/.env
```

Add:

```
PORT=5000

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_mysql_password

DB_NAME=task9_rbac

JWT_SECRET=mysecretkey
```

---

# Database Tables

## Roles

Stores user roles.

- Admin
- Instructor
- Student

---

## Users

Stores:

- Full Name
- Email
- Password
- Role
- Created Date

---

## UserSessions

Stores:

- User ID
- Token
- Login Time
- Logout Time

---

## Instructor Profiles

Stores instructor details.

---

## Student Profiles

Stores student details.

---

# API Endpoints

## Authentication

### Register

```
POST /api/auth/register
```

### Login

```
POST /api/auth/login
```

---

## User

### Profile

```
GET /api/users/profile
```

### Dashboard

```
GET /api/users/dashboard/stats
```

### Get All Users

```
GET /api/users
```

### Update User

```
PUT /api/users/:id
```

### Delete User

```
DELETE /api/users/:id
```

---

# Authentication Flow

1. User Registers.

2. Password is encrypted using bcrypt.

3. User Logs in.

4. JWT Token is generated.

5. Token is stored in localStorage.

6. Protected Routes verify JWT.

7. Role Middleware checks permissions.

8. User accesses authorized pages.

---

# Roles

## Admin

- Dashboard
- Profile
- User Management
- Edit Users
- Delete Users

---

## Instructor

- Dashboard
- Profile

---

## Student

- Dashboard
- Profile

---

# Password Policy

Password must contain:

- Minimum 8 characters
- One uppercase letter
- One number
- One special character

---

# Security Features

- JWT Authentication
- bcrypt Password Hashing
- Role Validation
- Protected Routes
- Password Validation
- Error Handling
- Secure API Responses

---

# Screenshots

## Registration

screenshots/registration.png

## Login

screenshots/login.png

## Admin Dashboard

screenshots/admin-dashboard.png

## Instructor Dashboard

screenshots/instructor-dashboard.png

## Student Dashboard

screenshots/student-dashboard.png

## Profile

screenshots/profile.png

---

# Learning Outcomes

This project demonstrates practical experience with:

- Authentication Systems
- JWT
- bcrypt
- RBAC
- Protected Routes
- React Integration
- Express APIs
- MySQL Database Design
- Secure Web Application Development

---

# Author

Task 9 - Full Stack Developer Internship Assessment

Authentication System & Role-Based Access Control (RBAC)
