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
└── backend-10/  # Authentication models, controllers, JWT, and middleware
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

```text
Client request
      ↓
Route
      ↓
Controller
      ↓
Mongoose model / MongoDB
      ↓
JSON response

If an error occurs:
Controller → async error wrapper → custom API error → global error middleware
```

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
- [backend-10](./backend-10/) is an authentication-focused example and may require additional route and entry-point wiring to run as expected.
- Start with the lowest-numbered lab and move upward to follow the concepts in their intended order.
