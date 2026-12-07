# COMP3123 Assignment 2

## Employee Management System

This is a full-stack web application for managing employees. Users can create an account, log in, and manage their own employees.

## Technologies

- Frontend: React, Axios, React Router, CSS
- Backend: Node.js, Express
- Database: MongoDB
- Authentication: JWT and bcrypt
- Deployment: Docker Compose

## Features

- User signup and login
- Add, view, update, and delete employees
- Search by department and position
- Upload employee profile pictures
- User authentication and access control
- Form validation and error messages
- Logout

## How to Run

1. Clone the GitHub repository.
2. Copy `.env.example` to `.env` and set the required values.
3. Run the following command:

   `docker compose up --build`

4. Open the application in a browser.

## Application URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Mongo Express: http://localhost:8081
- Health Check: http://localhost:5000/health

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/user/signup | Create an account |
| POST | /api/v1/user/login | Log in |
| GET | /api/v1/emp/employees | Get employees |
| POST | /api/v1/emp/employees | Add an employee |
| GET | /api/v1/emp/employees/:eid | View an employee |
| PUT | /api/v1/emp/employees/:eid | Update an employee |
| DELETE | /api/v1/emp/employees?eid=ID | Delete an employee |
| GET | /api/v1/emp/employees/search | Search employees |

## Security

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Users can only access their own employees.
- Rate limiting helps prevent too many requests.
- Helmet and CORS help protect the application.
- Environment variables are used for secret values.

## Docker Services

- Frontend
- Backend
- MongoDB
- Mongo Express

## Screenshots

Application and testing screenshots are included in the screenshots folder.

## References

- React Documentation: https://react.dev/
- Express Documentation: https://expressjs.com/
- MongoDB Documentation: https://www.mongodb.com/docs/
- Docker Documentation: https://docs.docker.com/
- ChatGPT: Used to help with code development, debugging, and documentation.