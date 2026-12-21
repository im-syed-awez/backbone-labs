# Backbone Labs

Backbone Labs is a chronological set of Node.js and Express learning labs. Each folder adds one backend concept, moving from a basic HTTP server to an Express API with MongoDB, reusable error handling, a structured `src/` layout, JWT cookies, and protected routes.

## Learning order

```mermaid
flowchart LR
    B1[1. HTTP server] --> B2[2. Express routes]
    B2 --> B3[3. MVC and MongoDB]
    B3 --> B4[4. Product CRUD]
    B4 --> B5[5. Input checks]
    B5 --> B6[6. Async error wrapper]
    B6 --> B7[7. API error type]
    B7 --> B8[8. Global error handler]
    B8 --> B9[9. src layout]
    B9 --> B10[10. Authentication]
```

### 1. Native HTTP server — `backend-1`

**What it introduced:** Node's built-in `http` module and the request/response cycle.

**Why:** Before frameworks, a server must still listen on a port and manually create responses. This lab shows the underlying work Express later simplifies.

**Problem solved:** It demonstrates how a process receives a client request and sends a response without an external web framework.

```text
Browser/API client -> Node http server -> "Hello from Server"
```

**Run locally:**

```bash
cd backend-1
npm install
npm start
```

Open `http://localhost:8000`. The server listens on port 8000.

### 2. Express and environment variables — `backend-2`

**What it introduced:** Express routing and loading configuration with `dotenv`.

**Why:** Writing raw `http` handlers becomes repetitive as routes and applications grow. Express provides a simpler routing API, while environment variables keep configuration out of source code.

**Problem solved:** Adds organized named routes and configurable ports instead of a single manually handled server.

**Run locally:**

```bash
cd backend-2
npm install
npm run dev
# or: npm start
```

Check [backend-2/.env](./backend-2/.env) for the port and start value. Routes include `/home`, `/about`, `/service`, and `/project`.

### 3. MVC structure and MongoDB — `backend-3`

**What it introduced:** Express JSON middleware, routes, controllers, Mongoose models, and database connection code.

**Why:** Application logic should not all live in `app.js`; separating request handling, data rules, and routes makes growth manageable.

**Problem solved:** Turns an in-memory-style server into an application that receives JSON and persists an account through MongoDB/Mongoose.

```mermaid
flowchart LR
    C[Client JSON] --> R[Account route]
    R --> CT[Account controller]
    CT --> M[Account Mongoose model]
    M --> DB[(MongoDB)]
```

**Run locally:** Configure [backend-3/.env](./backend-3/.env) with a valid `DB_URI`, then:

```bash
cd backend-3
npm install
npm run dev
# or: npm start
```

The account API is mounted at `/api/v1/accounts`.

### 4. Product CRUD — `backend-4`

**What it introduced:** Create, read, update, and delete operations for products.

**Why:** Persistent data is useful only when applications can perform the standard operations needed by clients.

**Problem solved:** Demonstrates all CRUD operations and route parameters for selecting a product.

```text
POST   /api/v1/products/create  -> create
GET    /api/v1/products         -> read all
GET    /api/v1/products/product/:id -> read one
PUT    /api/v1/products/update/:id  -> update
DELETE /api/v1/products/delete/:id  -> delete
```

**Run locally:** Configure [backend-4/.env](./backend-4/.env), then:

```bash
cd backend-4
npm install
npm run dev
# or: npm start
```

Note: the current `backend-4/app.js` uses `app.listten(...)`, a typo that prevents startup. It should be `app.listen(...)` before running this lab.

### 5. Input validation — `backend-5`

**What it introduced:** Controller-level checks for required fields and IDs.

**Why:** Clients may omit fields or send invalid identifiers. Checking inputs early produces clear 400 responses instead of confusing database or server failures.

**Problem solved:** Stops incomplete create/update requests and missing route IDs before main database work.

**How to use:** This folder is a focused controller example rather than a complete runnable application. It builds on the `backend-4` product structure; copy or wire this controller into a matching product app when studying it.

### 6. Async error wrapper — `backend-6`

**What it introduced:** `catchAsyncError`, a higher-order function that forwards rejected async controller promises to Express's `next()`.

**Why:** Repeated `try/catch` blocks make controllers noisy. In Express 4, an asynchronous rejection that is not forwarded may also leave the request without a proper response.

**Problem solved:** Converts:

```text
async controller throws/rejects -> Promise catch -> next(error)
```

into reusable, centralized error flow.

**How to use:** This folder contains a utility example, not a standalone server. Import and wrap async controllers in an application that already has routes and error middleware.

### 7. Custom API errors — `backend-7`

**What it introduced:** An `apiError` class carrying both a message and HTTP status.

**Why:** A single `Error` message cannot reliably tell middleware whether an expected client problem is 400, 404, or 401. Status and message need to travel together.

**Problem solved:** Controllers can pass meaningful, typed failures to centralized handling:

```text
new apiError("User not found", 404) -> error middleware -> 404 JSON response
```

**How to use:** This folder is a focused utility example rather than a complete runnable app.

### 8. Global error middleware — `backend-8`

**What it introduced:** A final Express error middleware that formats errors consistently.

**Why:** Returning errors separately from every controller leads to inconsistent status codes and response shapes.

**Problem solved:** One error path supplies the response, with 500 used as a fallback:

```mermaid
flowchart LR
    CT[Controller] -->|next(error)| AE[Async wrapper]
    AE --> GE[Global error middleware]
    GE --> J[Consistent JSON response]
```

**How to use:** This folder contains middleware rather than a complete application. Mount it after routes in an Express app.

### 9. Structured `src/` application — `backend-9`

**What it introduced:** A production-like `src/` layout: configs, routes, controllers, models, middleware, and utilities.

**Why:** As a project grows, colocated or flat files become difficult to navigate. A predictable folder structure separates responsibilities and makes features easier to find.

**Problem solved:** Provides a complete user CRUD example using the reusable async and API error concepts learned in earlier labs.

**Run locally:** Configure [backend-9/.env](./backend-9/.env) with MongoDB settings, then:

```bash
cd backend-9
npm install
npm run dev
# or: npm start
```

The user API is mounted at `/api/v1/users`. Its routes provide create, list, get, update, and delete operations.

### 10. Authentication — `backend-10`

**What it introduced:** Registration, password hashing, login, JWT cookies, logout, and protected profile access.

**Why:** CRUD alone does not establish who is making a request or protect private operations. Authentication identifies the user; authorization controls what that identity may access.

**Problem solved:** Converts a user's password credentials into a signed, expiring token stored in an HTTP-only cookie, then verifies that token for protected routes.

```mermaid
sequenceDiagram
    actor Client
    participant Auth as Auth routes/controllers
    participant DB as MongoDB
    participant MW as authHandler

    Client->>Auth: Register or login
    Auth->>DB: Create/find user
    Auth-->>Client: HTTP-only JWT cookie
    Client->>MW: GET profile with cookie
    MW->>MW: Verify JWT
    MW->>DB: Find user by decoded id
    DB-->>MW: User
    MW-->>Client: Profile response
```

**Endpoints:**

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/auths/` | Welcome response |
| `POST` | `/api/v1/auths/register` | Create user and set token cookie |
| `GET` | `/api/v1/auths/login` | Validate credentials and set token cookie |
| `GET` | `/api/v1/auths/profile` | Protected profile route |
| `POST` | `/api/v1/auths/logout` | Clear token cookie |

**Run locally:**

1. Edit [backend-10/.env](./backend-10/.env). Replace placeholders and set a strong `JWT_SECRET`.
2. Install and start:

```bash
cd backend-10
npm install
npm run dev
# or: npm start
```

The protected middleware reads `req.cookies.token`. The current [backend-10/app.js](./backend-10/app.js) does not mount `cookie-parser`; add `cookieParser()` middleware to it before auth routes for the profile/logout cookie flow to work:

```js
import cookieParser from "cookie-parser";

app.use(express.json());
app.use(cookieParser());
app.use("/api/v1/auths", authRouter);
```

The login route is currently `GET` although login normally uses `POST`.

## Clone the repository

```bash
git clone https://github.com/im-syed-awez/backbone-labs.git
cd backbone-labs
```

For a fork, replace the URL with your fork's HTTPS or SSH URL.

## Run any standalone lab

Folders `backend-1` through `backend-4`, `backend-9`, and `backend-10` have package scripts and can be used as standalone or near-standalone labs. `backend-5` through `backend-8` are focused code samples and may need to be wired into the surrounding app.

General pattern:

```bash
cd <lab-folder>
npm install
npm run dev
```

Use `npm start` when you prefer to run the entry file directly. For MongoDB labs, provide a reachable `DB_URI` in the folder's `.env`. MongoDB-backed folders typically require MongoDB or MongoDB Atlas before startup.

## Repository folder map

```text
backbone-labs/
├── backend-1/   Native HTTP server
├── backend-2/   Express routes and environment variables
├── backend-3/   MVC, Mongoose, and MongoDB
├── backend-4/   Product CRUD
├── backend-5/   Controller input checks
├── backend-6/   Async error wrapper
├── backend-7/   Custom API error
├── backend-8/   Global error middleware
├── backend-9/   Structured src/ user CRUD app
└── backend-10/  Registration and JWT-cookie authentication
```
