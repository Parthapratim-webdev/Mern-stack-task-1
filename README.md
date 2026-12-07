# EduPulse — Student Management System (MERN Stack Internship Task 1)

A full-stack **Student Management System** built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) featuring a modern SaaS administrative dashboard, live database statistics, full CRUD operations, search & department filtering, pagination, and responsive layouts.

---

## 1. Project Overview

**EduPulse (Student Management System)** enables academic administrators to manage student records stored in a MongoDB database through an intuitive React dashboard connected to an Express REST API.

Every statistic, student table entry, search query, filter, and detail view is dynamically fetched from MongoDB—with zero static arrays or `localStorage` fallbacks.

---

## 2. Internship Task Objective

The primary objective of **MERN Stack Internship – Task 1** is to design, architect, and implement an end-to-end full-stack web application demonstrating seamless integration across:
- **React + Vite** client application with **Axios** service integration
- **Node.js + Express.js** RESTful API with validation and centralized error handling
- **MongoDB + Mongoose** schema modeling, indexing, and aggregation queries

---

## 3. Features

- **Live Dashboard Analytics**: Displays dynamic KPIs calculated directly from MongoDB (`Total Students`, `Computer Science Students`, `Active Students`, `Total Departments`) plus a live Department Distribution breakdown.
- **Complete Student CRUD**:
  - **Create**: Register new students with client-side & server-side validation and duplicate email/Student ID protection.
  - **Read**: View paginated student directory and dedicated detailed student profile pages.
  - **Update**: Edit existing student records with pre-filled forms and validation.
  - **Delete**: Remove student records with confirmation modal protection.
- **Search & Multi-Criteria Filtering**: Real-time debounced search across name, Student ID, email, phone, and department, paired with Department and Enrollment Status filters.
- **Pagination, Loading & Empty States**: Clean server-side pagination, animated spinners, friendly empty states, and toast notifications.
- **System Diagnostics (`Settings`)**: Live `/api/health` check displaying MongoDB and Express API status plus configurable pagination page size.
- **Responsive Design**: Collapsible navigation drawer on mobile/tablet, adaptive card grids, and mobile-friendly student cards.

---

## 4. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, JavaScript (ES6+), HTML5, CSS3, React Router DOM, Axios, Lucide React |
| **Backend** | Node.js, Express.js, Mongoose, dotenv, cors |
| **Database** | MongoDB (Local MongoDB or MongoDB Atlas) |
| **Tools** | Visual Studio Code, Postman, MongoDB Compass / `mongosh`, Git & GitHub |

---

## 5. Application Screenshots

> Add screenshots of your running application here after capturing them locally (e.g., inside a `docs/screenshots/` folder):
>
> - **Dashboard View**: `![Dashboard](docs/screenshots/dashboard.png)`
> - **All Students & Filters**: `![Students Directory](docs/screenshots/students.png)`
> - **Add Student Form**: `![Add Student](docs/screenshots/add-student.png)`
> - **Student Details Profile**: `![Student Details](docs/screenshots/student-details.png)`

---

## 6. Project Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|Axios HTTP Requests| B[Express REST API]
    B --> C[Node.js Backend]
    C -->|Mongoose ODM| D[MongoDB Database]
```

**Request Flow:**
1. **React Frontend** triggers an Axios call via `frontend/src/services/api.js` using `VITE_API_URL`.
2. **Express REST API** routes the request (`backend/routes/studentRoutes.js`) to the appropriate controller (`backend/controllers/studentController.js`).
3. **Node.js + Mongoose** validates data against `backend/models/Student.js` and queries or mutates the `students` collection in `student_management`.
4. **JSON Response / Error Middleware** returns structured HTTP status codes (`200`, `201`, `400`, `404`, `409`, `503`) back to the React UI.

---

## 7. Folder Structure

```text
student-management-system/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   ├── StudentTable.jsx
│   │   │   └── Toast.jsx
│   │   ├── constants/
│   │   │   └── studentOptions.js
│   │   ├── hooks/
│   │   │   └── useStudentList.js
│   │   ├── pages/
│   │   │   ├── AddStudent.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditStudent.jsx
│   │   │   ├── Settings.jsx
│   │   │   ├── StudentDetails.jsx
│   │   │   └── Students.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── studentController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## 8. API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Check Express & MongoDB connection health | `200 OK` |
| `GET` | `/api/students/stats` | Fetch live KPI counts & department breakdown | `200 OK` |
| `GET` | `/api/students` | Fetch students (supports `search`, `department`, `status`, `page`, `limit`) | `200 OK` |
| `GET` | `/api/students/:id` | Fetch a single student by MongoDB `_id` | `200 OK` |
| `POST` | `/api/students` | Create a new student record | `201 Created` |
| `PUT` | `/api/students/:id` | Update an existing student record | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student record | `200 OK` |

### Sample `POST /api/students` Request Body

```json
{
  "name": "Neha Kapoor",
  "email": "neha.kapoor@university.edu",
  "phone": "+91 98765 11223",
  "studentId": "STU2026011",
  "department": "Computer Science",
  "academicYear": "2nd Year",
  "gender": "Female",
  "address": "24 Residency Road, Bengaluru, Karnataka 560025",
  "status": "Active"
}
```

### Error Status Codes
- `400 Bad Request`: Validation error or malformed MongoDB ObjectId.
- `404 Not Found`: Student ID does not exist or unknown route.
- `409 Conflict`: Duplicate `email` or `studentId`.
- `503 Service Unavailable`: MongoDB is disconnected or unreachable.

---

## 9. MongoDB Setup

### Option A: Local MongoDB
1. Install **MongoDB Community Server** and ensure the MongoDB service is running on port `27017`.
2. Use the connection URI in `backend/.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/student_management
   ```

### Option B: MongoDB Atlas
1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist your IP address (`0.0.0.0/0` for development).
3. Copy your connection string into `backend/.env` (never commit `.env` to Git):
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/student_management?retryWrites=true&w=majority
   ```

Database Name: `student_management`  
Collection Name: `students`

---

## 10. Installation Instructions

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd "d:\mern task-1"
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**:
   ```bash
   cd ../frontend
   npm install
   ```

---

## 11. Environment Variables

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 12. How to Run Frontend and Backend

### Step 1: Seed Sample Data (10 realistic student records)
Make sure MongoDB is running, then run:
```bash
cd backend
npm run seed
```

### Step 2: Start the Backend Server
```bash
cd backend
npm run dev
```
The Express API runs on `http://localhost:5000`.

### Step 3: Start the Frontend Application
Open a second terminal:
```bash
cd frontend
npm run dev
```
The React app runs on `http://localhost:5173`.

---

## 13. Future Improvements

- JWT-based role authentication (Admin, Faculty, Student portals).
- Bulk CSV/Excel student import and export functionality.
- Student profile photo upload via cloud storage (e.g., Cloudinary / S3).
- Attendance tracking, GPA calculation, and course enrollment modules.
- Automated unit and integration tests with Jest, Supertest, and React Testing Library.
