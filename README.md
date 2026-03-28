# College Course Registration System

A Node.js + Express + MongoDB project for managing colleges, departments, courses, students, and enrollments.

This project provides:
- A web interface built with Handlebars
- REST APIs for CRUD operations
- MongoDB data models with relationships

## Tech Stack

- Node.js
- Express 5
- MongoDB + Mongoose
- Express Handlebars
- Nodemon (development)

## Project Structure

- app.js: Express app setup, middleware, view engine, and route mounting
- index.js: App bootstrap and server start
- database/db.js: MongoDB connection
- models/: Mongoose models
- router/: REST and web routes
- views/: Handlebars templates
- public/: Static assets

## Prerequisites

- Node.js 18+ (recommended)
- MongoDB running locally on default port

The app connects to:

mongodb://localhost:27017/college

If your MongoDB runs elsewhere, update the connection string in database/db.js.

## Installation

1. Install dependencies

npm install

2. Start development server

npm run dev

3. Open in browser

http://localhost:3000

## Available Scripts

- npm run dev: Starts server with nodemon using index.js

## Health Check

- GET /health

Example response:

{
  "message": "server is running"
}

## Web UI Routes

All UI routes are mounted from the root router.

- GET /: Dashboard/home page
- GET /ui/colleges: Colleges list + create form
- GET /ui/colleges/:id/edit: College edit page
- GET /ui/departments: Departments list + create form
- GET /ui/departments/:id/edit: Department edit page
- GET /ui/courses: Courses list + create form
- GET /ui/courses/:id/edit: Course edit page
- GET /ui/students: Students list + create form
- GET /ui/students/:id/edit: Student edit page
- GET /ui/enrollments: Enrollments list + create form
- GET /ui/enrollments/:id/edit: Enrollment edit page

## REST API Routes

### Colleges

Base path: /colleges

- GET /colleges
- GET /colleges/:id
- POST /colleges
- PUT /colleges/:id
- DELETE /colleges/:id

Sample POST body:

{
  "name": "ABC College",
  "place": "Chennai"
}

### Departments

Base path: /departments

- GET /departments
- GET /departments/:id
- POST /departments
- PUT /departments/:id
- DELETE /departments/:id

Sample POST body:

{
  "name": "Computer Science",
  "faculty": "Engineering",
  "college": "<collegeObjectId>"
}

### Courses

Base path: /courses

- GET /courses
- GET /courses/:id
- POST /courses
- PUT /courses/:id
- DELETE /courses/:id

Sample POST body:

{
  "name": "Data Structures",
  "description": "Core CS course",
  "credit": 4,
  "dept": "<deptObjectId>",
  "faculty": "Engineering",
  "duration": "2026-03-28"
}

### Students

Base path: /students

- GET /students
- GET /students/:id
- POST /students
- PUT /students/:id
- DELETE /students/:id

Sample POST body:

{
  "name": "John",
  "rollno": 101,
  "dept": "<deptObjectId>",
  "courses": ["<courseObjectId>", "<courseObjectId>"],
  "faculty": "<deptObjectId>"
}

### Enrollments

Base path: /enrollments

- GET /enrollments
- GET /enrollments/:id
- POST /enrollments
- PUT /enrollments/:id
- DELETE /enrollments/:id

Sample POST body:

{
  "student": "<studentObjectId>",
  "course": "<courseObjectId>",
  "semester": "Semester 1",
  "status": "active",
  "grade": "A"
}

## Data Model Summary

- College
  - name (String, required)
  - place (String, required)

- Dept
  - name (String, required)
  - faculty (String)
  - college (ObjectId -> College, required)

- Course
  - name (String, required)
  - description (String)
  - credit (Number, required)
  - dept (ObjectId -> Dept, required)
  - faculty (String)
  - duration (Date)

- Student
  - name (String, required)
  - rollno (Number, required, unique)
  - dept (ObjectId -> Dept, required)
  - courses (ObjectId[] -> Course)
  - faculty (ObjectId -> Dept)

- Enrollment
  - student (ObjectId -> Student, required)
  - course (ObjectId -> Course, required)
  - semester (String, required)
  - status (active | completed | dropped)
  - grade (String)
  - Unique index on (student, course, semester)

## Notes

- No .env configuration is used currently.
- Database URI and server port are hardcoded:
  - DB: mongodb://localhost:27017/college
  - Port: 3000

## Future Improvements

- Add environment variable support (.env)
- Add validation/error middleware
- Add authentication/authorization
- Add API docs (OpenAPI/Swagger)
- Add tests (unit + integration)
