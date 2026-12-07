# COMP3123 Assignment 1

Student ID: 101503234

## About This Project

This project is an employee management backend API.

Users can sign up, log in, and manage employees.
Each user can only see and manage the employees they created.

## Technologies

- Node.js and Express
- MongoDB and Mongoose
- bcryptjs
- JSON Web Token (JWT)
- express-validator
- Helmet
- express-rate-limit
- Winston
- dotenv

## Project Files

| File or Folder | Purpose |
|---|---|
| server.js | Starts the server and connects to MongoDB |
| models | Defines user and employee data |
| routes | Defines API URLs |
| controllers | Handles user and employee operations |
| middleware | Checks tokens, errors, requests, and rate limits |
| validators | Checks user input |
| utils | Contains the logger |
| logs | Stores local log files |

## How to Run

Node.js and a MongoDB connection are required.

### 1. Download the project

```bash
git clone https://github.com/sanYsan0/101503234_COMP3123_Assignment1.git
cd 101503234_COMP3123_Assignment1
npm ci
```

Replace `YOUR_GITHUB_USERNAME` with the repository owner's GitHub username.

### 2. Create the .env file

```bash
cp .env.example .env
```

Add your own settings:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
```

The database name must be:

```text
comp3123_assignment1
```

For MongoDB Atlas, make sure the cluster is running, a database user
exists, and your current IP address is allowed in Network Access.

For local MongoDB, start the MongoDB service and use:

```text
mongodb://127.0.0.1:27017/comp3123_assignment1
```

Generate a JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

The real `.env` file is not included in GitHub.

### 3. Start the server

```bash
node server.js
```

The server connects to MongoDB before it starts.
Keep the terminal open while testing.

## API Endpoints

Base URL: `http://localhost:3000`

| Method | URL | Success Code |
|---|---|---|
| POST | /api/v1/user/signup | 201 |
| POST | /api/v1/user/login | 200 |
| GET | /api/v1/emp/employees | 200 |
| POST | /api/v1/emp/employees | 201 |
| GET | /api/v1/emp/employees/:eid | 200 |
| PUT | /api/v1/emp/employees/:eid | 200 |
| DELETE | /api/v1/emp/employees?eid=:eid | 204 |
| GET | /health | 200 |

`:eid` means the employee's MongoDB ID.
A successful DELETE has no response body.

## Signup and Login

Signup requires a username, email, and password.

Usernames must be 3–30 characters and use letters, numbers, or underscores.
Passwords must have at least 8 characters, an uppercase letter,
a lowercase letter, and a number. The maximum is 72 UTF-8 bytes.
Emails must have a valid format.

Duplicate usernames or emails return 409.

Users can log in with either:

- Username and password
- Email and password

A successful login returns a JWT that expires after one hour.

All employee requests need this header:

```text
Authorization: Bearer <token>
```

The server checks the token and finds the user before allowing access.

## Employee Data

Use these fields when creating or updating an employee:

```json
{
  "first_name": "Taylor",
  "last_name": "Kim",
  "email": "taylor.kim@example.com",
  "position": "Tester",
  "salary": 50000,
  "date_of_joining": "2026-10-18",
  "department": "QA"
}
```

All seven fields are required for PUT updates too.

The API checks required fields, text lengths, email format,
positive salary, valid dates, and employee IDs.
Unexpected employee fields are rejected.

## Employee Ownership

Each employee has a `user` field containing the owner's User ID.

The server gets this ID from the logged-in user.
Clients cannot choose or change the employee owner.

The employee list only shows the current user's employees.
Trying to view, update, or delete another user's employee returns 403.
Changing the employee ID does not bypass this check.

The models also store creation and update times.

## Security

- bcryptjs hashes passwords before saving them.
- Passwords and hashes are not returned in API responses.
- JWT protects employee endpoints.
- Helmet adds security headers to responses.
- Input validation rejects incorrect data.
- JSON request bodies are limited to 10 KB.
- Database credentials and the JWT secret are stored in `.env`.
- Error responses do not show stack traces or private settings.

### Rate Limiting

Rate limiting stops one IP address from sending too many requests.

- General API: 100 requests in 15 minutes.
- Signup and login combined: 10 requests in 15 minutes.
- Requests over the limit return 429.
- Successful and failed requests both count.

During testing, invalid login requests returned 401 first,
then 429 after the limit was reached.

These limits use memory and reset when the server restarts.

## Error Responses

Errors are returned as JSON.

| Code | Meaning |
|---|---|
| 400 | Invalid input, ID, or JSON |
| 401 | Wrong login details or missing, invalid, or expired token |
| 403 | Employee belongs to another user |
| 404 | Employee or route not found |
| 409 | Username or email already exists |
| 413 | Request body is too large |
| 429 | Too many requests |
| 500 | Unexpected server error |

## Logging

Logs are saved locally in:

```text
logs/app.log
```

They include the time, request method, path, status code,
server startup, authentication results, validation failures,
access rejections, and error types.

Passwords, full tokens, request bodies, database connection strings,
and JWT secrets are not logged. Query strings are excluded.

Winston rotates log files at about 5 MB and keeps up to three files.
Generated logs are ignored by Git. A logging screenshot is included
in the submission.

## Health Check

Open:

```text
http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok",
  "message": "Server is running"
}
```

This shows that the HTTP server is responding.
It does not run a new database connection check.

## Postman Testing

Import:

```text
COMP3123_Assignment1.postman_collection.json
```

Run the requests in this order:

1. Login
2. Create Employee
3. Get Employees
4. Get Employee by ID
5. Update Employee
6. Delete Employee
7. Health Check

Login saves the token automatically.
Create Employee saves the employee ID automatically.

Signup is a separate request. On a new database, sign up first
and use that account in the Login request.
Repeated signup with the same account returns 409.

### Test Accounts

These accounts use test credentials only.

| User | Email | Password |
|---|---|---|
| A | sanyoung191324@example.com | TestUser123! |
| B | ownership_userb@example.com | TestUser123! |

Usernames are `sanyoung191324` and `ownership_userb`.
These accounts must be registered first if using a new database.

Testing covered signup, login, employee CRUD, invalid input,
authentication errors, rate limiting, and health checks.

Two-user tests checked that both users have separate employee lists
and cannot view, update, or delete each other's employees.

Screenshots also show MongoDB data, hashed passwords,
employee ownership, security headers, and local logs.