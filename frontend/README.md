# Role-Based Access Control (RBAC) System

## Project Overview

The Role-Based Access Control (RBAC) System is a full-stack web application developed using React.js, Node.js, Express.js, MySQL, JWT, and BCrypt.

The system provides secure authentication and authorization based on user roles. Different users such as Admin, Instructor, and Student have different access permissions within the application.

This project demonstrates modern web development practices including authentication, authorization, protected routes, user management, and dashboard analytics.

---

## Features

### Authentication

* User Registration
* User Login
* Password Hashing using BCrypt
* JWT Token Authentication
* Secure Logout

### Role-Based Access Control

* Admin Access
* Instructor Access
* Student Access
* Protected Routes
* Role-Based Route Protection

### Dashboard

* Dynamic Dashboard
* Dashboard Statistics
* Total Users Count
* Admin Count
* Instructor Count
* Student Count

### Profile Management

* View User Profile
* Role Information
* Email Information
* Account Details

### User Management

* View All Users
* Update User Details
* Delete Users
* Admin Only Access

---

## Technology Stack

### Frontend

* React.js
* React Router DOM
* Axios
* CSS3

### Backend

* Node.js
* Express.js

### Database

* MySQL

### Security

* JWT (JSON Web Token)
* BCrypt Password Hashing

---

## Database Schema

### Roles Table

| Column    | Type        |
| --------- | ----------- |
| id        | INT         |
| role_name | VARCHAR(50) |

Sample Data:

| id | role_name  |
| -- | ---------- |
| 1  | Admin      |
| 2  | Instructor |
| 3  | Student    |

### Users Table

| Column     | Type         |
| ---------- | ------------ |
| id         | INT          |
| full_name  | VARCHAR(100) |
| email      | VARCHAR(100) |
| password   | VARCHAR(255) |
| role_id    | INT          |
| created_at | TIMESTAMP    |

---

## API Endpoints

### Authentication

#### Register User

POST /api/auth/register

#### Login User

POST /api/auth/login

---

### User APIs

#### Get Profile

GET /api/users/profile

#### Get Dashboard Statistics

GET /api/users/dashboard/stats

#### Get All Users

GET /api/users

#### Update User

PUT /api/users/:id

#### Delete User

DELETE /api/users/:id

---

## Project Structure

backend/

├── config/

├── controllers/

├── middleware/

├── routes/

├── server.js

frontend/

├── src/

│ ├── components/

│ ├── pages/

│ ├── services/

│ ├── App.js

│ ├── index.js

---

## Installation Steps

### Backend Setup

1. Open backend folder

```bash
cd backend
```

2. Install dependencies

```bash
npm install
```

3. Create .env file

```env
PORT=5000

JWT_SECRET=your_secret_key
```

4. Start backend server

```bash
npm start
```

---

### Frontend Setup

1. Open frontend folder

```bash
cd frontend
```

2. Install dependencies

```bash
npm install
```

3. Start React application

```bash
npm start
```

Application runs at:

```text
http://localhost:3000
```

---

## Authentication Flow

User Login

↓

Verify Credentials

↓

Generate JWT Token

↓

Store Token in Local Storage

↓

Access Protected Routes

↓

Role-Based Authorization

---

## Screenshots

Add screenshots here:

* Login Page
* Registration Page
* Dashboard
* Profile Page
* Users Management Page

---

## Future Enhancements

* Forgot Password Feature
* Email Verification
* User Activity Logs
* Active Sessions Tracking
* Dark Mode Support
* Course Management Module

---

## Author

Nagajyothi Kummari

B.Tech Graduate

RBAC System Project using React.js, Node.js, Express.js, MySQL, JWT, and BCrypt.
