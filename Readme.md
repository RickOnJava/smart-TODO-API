
# Smart Todo Backend

A robust RESTful API backend for a smart todo application built with Node.js and Express. This project demonstrates modern backend development practices including authentication, task management, activity logging, and API documentation.

- **Swagger Documentation** - https://smart-todo-api-0c2v.onrender.com/api-docs

## Features

- **User Authentication** - Secure user registration and login with JWT tokens
- **Task Management** - Create, read, update, and delete tasks
- **Activity Logging** - Track all user activities and changes
- **API Documentation** - Interactive Swagger/OpenAPI documentation
- **Database Integration** - MongoDB integration with Mongoose ODM
- **Middleware Protection** - Authentication middleware for secure routes

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **API Docs**: Swagger/OpenAPI
- **Environment**: dotenv

## Project Structure

```
├── config/           # Configuration files (DB, Swagger)
├── controller/       # Route controllers (auth, task)
├── middleware/       # Custom middleware (authentication)
├── models/          # Mongoose schemas (User, Task, ActivityLog)
├── routes/          # API routes (auth, task, activity)
├── server.js        # Application entry point
├── package.json     # Dependencies
└── .env             # Environment variables
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Installation & Setup

1. **Clone the repository**
    ```bash
    git clone https://github.com/RickOnJava/smart-TODO-API.git
    cd smart-todo-backend
    ```

2. **Install dependencies**
    ```bash
    npm install
    ```

3. **Configure environment variables**
    - Create a `.env` file in the root directory
    - Add the following variables:
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/smart-todo
    JWT_SECRET=your_secret_key_here
    BACKEND_URL = http://localhost:5000
    ```

4. **Start the server**
    ```bash
    npm start
    ```
    The server runs on `http://localhost:5000`

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Task Routes
- `GET /api/tasks` - Fetch all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Activity Routes
- `GET /api/activity` - Fetch activity logs

## API Documentation Locally

Swagger documentation is available at `http://localhost:5000/api-docs` after starting the server.

## Development

For development with auto-reload (nodemon must be installed):
```bash
npm run dev
```

## Author

Created for job assignment submission.
