# Online Quiz System

Full-stack Online Quiz System built with React.js, Node.js, Express.js, and MongoDB.

## Features

- User registration and login with JWT authentication
- Admin role for quiz management
- Quiz list, quiz attempt with countdown timer, and result summary
- User profile and quiz history
- REST API with validation, error handling, and in-memory storage (Demo Mode)

## Demo Mode

This project runs in **Demo Mode** with in-memory storage (no database required). All data is stored in memory and resets when the server restarts.

**Pre-loaded Demo Data:**
- **Admin User**: admin@example.com / admin123
- **Student User**: student@example.com / student123
- **2 Sample Quizzes** with questions
- **In-memory Results** storage

## Folder Structure

- `client/` - React frontend application
- `server/` - Express backend API

## Requirements

- Node.js 18+
- No database required (Demo Mode)

## Setup

### Backend

1. Open a terminal and navigate to `server/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend:
   ```bash
   npm run dev
   ```

### Frontend

1. Open another terminal and navigate to `client/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

### Usage

- Register as a normal user or use demo accounts
- Use admin@example.com to access admin features
- Take quizzes, view results, and manage content
- All data is stored in memory (resets on server restart)

## Notes

- **Backend**: http://localhost:5000 (Demo Mode - No Database)
- **Frontend**: http://localhost:5173
- **Demo accounts** are pre-loaded and ready to use
- **Data persists** only during server runtime
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

### Usage

- Register as a normal user
- Register using the email set in `ADMIN_EMAIL` to create an admin account
- Use the admin panel for quizzes, questions, users, and results management

## Notes

- The backend runs on `http://localhost:5000`
- The frontend runs on `http://localhost:5173`
