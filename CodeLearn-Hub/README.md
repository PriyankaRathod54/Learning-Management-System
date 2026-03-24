# CodeLearn Hub - Full Stack LMS

CodeLearn Hub is a complete Full Stack Learning Management System built with the MERN stack (React, Node.js, Express, MongoDB) tailored for computer science and programming education. It includes full authentication, a course catalog, embedded YouTube lesson players, user dashboard tracking, an admin panel, and an AI Chatbot simulator.

## Technologies Used

*   **Frontend**: React.js (Vite), Tailwind CSS, React Router DOM, Axios, Lucide React (icons)
*   **Backend**: Node.js, Express.js
*   **Database**: MongoDB with Mongoose
*   **Authentication**: JWT, bcryptjs

## Prerequisites

*   Node.js installed (v16+)
*   MongoDB installed and running locally on `127.0.0.1:27017`

## Project Structure

```
CodeLearn-Hub/
├── backend/          # Node.js/Express API, Models, Routes, Controllers
│   ├── .env          # Environment variables required for the backend
│   └── seeder.js     # Script to seed the database with initial courses and admin
└── frontend/         # React Application with Vite and Tailwind
    ├── src/
    │   ├── components/ # Reusable UI pieces (Navbar, Footer, CourseCard, Chatbot)
    │   ├── context/    # React Context (AuthContext)
    │   ├── pages/      # View components (Home, Courses, Dashboard, etc.)
    │   └── services/   # Axios API instance
```

## Setup & Run Instructions

### 1. Database Setup
The backend is pre-configured to point to your local MongoDB instance (`mongodb://127.0.0.1:27017/codelearn-hub`).

To hydrate the database with sample courses and users, navigate to the `backend` folder and run:
```bash
cd backend
npm run seed
```

This command provisions sample courses (e.g. Python Programming, Web Development) and an Admin user:
*   **Email**: admin@example.com
*   **Password**: password123
*   There is also a standard user seeded (`john@example.com` / `password123`)

### 2. Run the Backend API
In the `backend` directory, install dependencies and run the server:
```bash
npm install
npm run dev
```
The server will run at `http://localhost:5000`. 

*(Environment variables are already defined in `backend/.env` for this demonstration)*

### 3. Run the Frontend App
Open a new terminal, navigate to the `frontend` folder, install dependencies, and run:
```bash
cd frontend
npm install
npm run dev
```
The application will launch on `http://localhost:5173`. 

Access the platform in your browser. All pages (Home, Catalog, Course Details, Lesson Player, Dashboard, Profile, and Admin Panel) are thoroughly styled with Tailwind CSS and fully functional.

## Features

*   **Public Catalog**: Search, filter, and browse free and paid courses.
*   **Enrollment System**: Emulated payments for paid courses and immediate access to free courses.
*   **Immersive Player**: Smooth YouTube integration with progress tracking across lessons. 
*   **AI Chatbot Assistant**: A rule-based simulated widget helper floating on every page. Use it to ask for course suggestions or help.
*   **User Dashboard**: View enrolled courses, track completed lessons seamlessly in the browser.
*   **Admin Panel**: Specialized dashboard for 'admin' users allowing viewing of aggregate statistics, managing courses, users, and monitoring platform transactions.
