# task-manager-mern
# 📝 MERN Task Manager

A full-stack Task Manager application built using the MERN stack (MongoDB, Express, React, Node.js) with authentication and protected routes.


## 🚀 Features

- 🔐 User Authentication (Register & Login using JWT)
- 📋 Create, View, Delete Tasks
- 🔒 Protected Routes (only logged-in users can access tasks)
- 👤 User-specific tasks
- ⚡ Fast frontend with Vite + React


## 🛠 Tech Stack

### Frontend
- React (Vite)
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB (Mongoose)

### Authentication
- JSON Web Token (JWT)
- bcrypt (password hashing)

## Backend Setup
- cd backend
- npm install

## Frontend setup
- cd frontend
- npm install
- npm run dev

## Backend Run
- node server.js

🌐 API Endpoints
- Auth
POST /api/auth/register
POST /api/auth/login

- Tasks (Protected)
GET /api/tasks
POST /api/tasks
DELETE /api/tasks/:id

### LIVE demo
https://task-manager-mern-l1lz.onrender.com

https://task-manager-mern.vercel.app/