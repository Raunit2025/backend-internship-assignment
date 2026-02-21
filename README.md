# Backend Developer Internship Assignment

This project is a full-stack REST API application built as part of a Backend Developer internship assignment.

The application demonstrates secure authentication using JWT, role-based access control, protected CRUD operations, API documentation using Swagger, and a simple React frontend to interact with the APIs.

The primary goal of this project was to design a secure, modular, and scalable backend system while also providing a minimal yet functional UI for testing and demonstration.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT (JSON Web Token) for authentication
- bcrypt for password hashing
- Swagger (swagger-jsdoc + swagger-ui-express) for API documentation

### Frontend
- React (Vite)
- Axios for API communication
- React Router for routing
- Custom Dark UI using CSS

### Database
- PostgreSQL (Relational schema with foreign key relationships)

---

## Features

### Authentication
- User registration with secure password hashing
- User login with JWT token generation
- Token-based protected routes
- Token expiration handling

### Role-Based Access Control
- Two roles: USER and ADMIN
- Middleware-based role verification
- Admin-only endpoint to fetch all users

### Task Management (Protected CRUD)
- Create new tasks
- Retrieve tasks belonging to the logged-in user
- Update existing tasks
- Delete tasks
- User-specific task isolation using foreign key relationship

### API Versioning
- All endpoints are versioned using `/api/v1/`

### API Documentation
- Interactive API documentation available via Swagger
- Endpoints grouped and testable from the browser

### Frontend Integration
- Register and Login forms
- Protected Dashboard
- Task creation and deletion
- JWT stored in localStorage and automatically attached to requests

---

## Project Structure

The project is divided into two main parts: backend and frontend.

```
Backend_Assignment/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

### Backend Structure Overview
- `config/` – Database and Swagger configuration
- `controllers/` – Business logic for authentication and tasks
- `middleware/` – JWT authentication, role verification, error handling
- `routes/` – API route definitions
- `app.js` – Express app configuration
- `server.js` – Server bootstrap and database connection

### Frontend Structure Overview
- `pages/` – Login, Register, Dashboard pages
- `services/` – Axios configuration with JWT interceptor
- `App.jsx` – Routing configuration

---

## Setup Instructions

### Prerequisites

- Node.js (v16 or later recommended)
- PostgreSQL installed and running
- npm package manager

---

### 1. Clone the Repository

```bash
git clone <your-repository-link>
cd Backend_Assignment
```

---

### 2. Backend Setup

Navigate to the backend folder and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory with the following content:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/assignment_db
JWT_SECRET=your_jwt_secret
```

If your PostgreSQL password contains special characters (such as `@`), ensure it is URL-encoded.

Create the database in PostgreSQL:

```sql
CREATE DATABASE assignment_db;
```

Start the backend server:

```bash
npm run dev
```

The backend server will run at:

```
http://localhost:5000
```

Swagger API documentation will be available at:

```
http://localhost:5000/api-docs
```

---

### 3. Frontend Setup

Open a new terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend application will run at:

```
http://localhost:5173
```

---

## API Endpoints

### Authentication
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### Tasks (Protected)
- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `PUT /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`

### Admin
- `GET /api/v1/admin/users`

---

## Security Practices

- Password hashing using bcrypt
- JWT-based authentication with expiration
- Role-based access control middleware
- Input validation and error handling
- Environment variables for sensitive configuration

---

## Scalability Considerations

- JWT-based stateless authentication enables horizontal scaling.
- The backend can be deployed behind a load balancer.
- Database indexing on `email` and `user_id` improves performance.
- Redis can be introduced for caching frequently accessed data.
- The system can be refactored into microservices:
  - Auth Service
  - Task Service
  - API Gateway

---

## Future Improvements

- Docker containerization
- Refresh token mechanism
- Rate limiting
- Pagination for task listing
- Centralized logging system
- Deployment on cloud infrastructure

---

## Author

Raunit Raj  
Computer Science Engineering Student  
Full Stack Developer