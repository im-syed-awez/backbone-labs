# Backbone Labs

Backbone Labs is a learning repository for building Node.js and Express backends step by step. The numbered folders progress from a native HTTP server to Express, MVC, MongoDB CRUD, centralized error handling, and authentication concepts.

## Repository Structure

```text
backbone-labs/
├── backend-1/   # Native Node.js HTTP server
├── backend-2/   # Express routing and environment variables
├── backend-3/   # MVC structure and MongoDB connection
├── backend-4/   # Product CRUD
├── backend-5/   # Product input validation
├── backend-6/   # Async error wrapper
├── backend-7/   # Custom API error class
├── backend-8/   # Global error middleware
├── backend-9/   # src-based application structure and user CRUD
└── backend-10/  # Authentication, JWT cookies, protected routes, and profile access
```

Folders `backend-5` through `backend-8` contain focused examples or utilities for individual concepts; some are not standalone applications. The earlier and later folders contain more complete project layouts.

## Learning Flow

```text
Native HTTP server
      ↓
Express app and routes
      ↓
MVC folders
      ↓
MongoDB and Mongoose models
      ↓
Create, read, update, and delete operations
      ↓
Validation and reusable async error handling
      ↓
Custom API errors and global error middleware
      ↓
Structured src layout
      ↓
Authentication concepts
```

## Simple Request Flow

```mermaid
flowchart LR
    C[Client] --> R[Express route]
    R --> CT[Controller]
    CT --> M[Mongoose model]
    M --> DB[(MongoDB)]
    DB --> M
    M --> CT
    CT --> J[JSON response]

    CT -. error .-> AE[Async error wrapper]
    AE -. custom API error .-> GE[Global error middleware]
    GE -. response .-> C
```

## Backend 10 Authentication Flow

[backend-10](./backend-10/) demonstrates registration, login, logout, JWT cookies, and a protected user-profile route.

```mermaid
sequenceDiagram
    actor Client
    participant Route as Auth route
    participant Controller as Auth controller
    participant DB as MongoDB
    participant Auth as authHandler middleware

    Client->>Route: POST /api/v1/auths/register
    Route->>Controller: handleCreateUser
    Controller->>DB: Create user with hashed password
    DB-->>Controller: Created user
    Controller-->>Client: 201 + HTTP-only token cookie

    Client->>Route: GET /api/v1/auths/login
    Route->>Controller: handleUserLogin
    Controller->>DB: Find user and compare password
    DB-->>Controller: User
    Controller-->>Client: 200 + HTTP-only token cookie

    Client->>Route: GET /api/v1/auths/profile with token cookie
    Route->>Auth: Verify JWT
    Auth-->>Route: Authorized request with decoded user id
    Route->>Controller: handleGetUserProfile
    Controller->>DB: Find user by decoded id
    DB-->>Controller: User
    Controller-->>Client: 200 + user profile

    Client->>Route: POST /api/v1/auths/logout
    Route-->>Client: 200 + cleared token cookie
```

### Backend 10 Endpoints

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| `GET` | `/api/v1/auths/` | Welcome message | No |
| `POST` | `/api/v1/auths/register` | Create a user | No |
| `GET` | `/api/v1/auths/login` | Log in a user and set a JWT cookie | No |
| `GET` | `/api/v1/auths/profile` | Fetch the authenticated user's profile | JWT cookie |
| `POST` | `/api/v1/auths/logout` | Clear the JWT cookie | No |

The registration and login payloads are JSON bodies containing the fields expected by the controllers:

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "phone": 1234567890,
  "password": "password123"
}
```

Login requires `email` and `password`.

### Backend 10 Setup

Create or update `backend-10/.env`:

```env
PORT=5000
DB_URI=mongodb://localhost:27017/backbone_labs
JWT_SECRET=your-long-random-secret
```

Then run:

```bash
cd backend-10
npm install
npm run dev
```

The authentication middleware reads `req.cookies.token`. Because that middleware uses the `cookie-parser` API, mount `cookieParser()` in `app.js` before the auth routes, for example:

```js
import cookieParser from "cookie-parser";

app.use(cookieParser());
app.use("/api/v1/auths", authRouter);
```

The login route is currently implemented as `GET`; for REST conventions, a login route would normally be `POST`, subject to the route/controller implementation.

## Run a Lab

For a folder with a `package.json`:

```bash
cd backend-<number>
npm install
npm run dev
```

For `backend-1`, which is a native Node.js example:

```bash
cd backend-1
npm install
npm start
```

Some labs require environment variables. Check the lab's `.env` or configuration files before starting it. MongoDB-backed labs need a working MongoDB connection.

## Notes

- Use [backend-9](./backend-9/) for the most complete src-style application example in the repository.
- [backend-10](./backend-10/) is an authentication-focused example with JWT cookie and profile middleware concepts.
- Start with the lowest-numbered lab and move upward to follow the concepts in their intended order.
