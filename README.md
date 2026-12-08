# Backbone Labs

Welcome to my backend development learning repository. This repo tracks my journey from low-level native modules to building full-scale applications.

## 📂 Repository Structure

*   [backend-1](./backend-1/) — Native Node.js Server & Core HTTP Module
*   [backend-2](./backend-2/) — Intro to Express.js, API, REST-api, Basic Routing, and Env Management
*   [backend-3](./backend-3/) — Intro to MVC (Model-View-Controller) and MongoDB Integration 
*   [backend-4](./backend-4/) — Complete Product CRUD Operations
*   [backend-5](./backend-5/) — Input Validation & Custom Error Handling
*   [backend-6](./backend-6/) — Asynchronous Error Handling Wrapper
*   [backend-7](./backend-7/) — Custom API Error Class (`apiError`)
*   [backend-8](./backend-8/) — Global Error Handling Middleware (`errorHandler`)
*   [backend-9](./backend-9/) — Production-Ready `src` Architecture & Complete Error Pipeline







---

## Lab Breakdown

### 1. Backend-1: Native Node.js Server
An exploration of how web servers were built using native **Node.js** before frameworks like Express.js became the standard.

#### What I Did:
*   **Explored Native Node.js Modules:** Used the built-in `http` module to handle networking without external dependencies.
*   **Created a Core Server:** Initialized a server using `http.createServer()` to listen for incoming network requests.
*   **Handled Requests & Responses:** Logged incoming connections to the terminal and returned a basic text response (`"Hello from Server"`).

#### How to Run:
```bash
cd backend-1
node index.js
```

---

### 2. Backend-2: Introduction to Express.js & Environment Variables
Migrated from native modules to the Express.js framework to build a structured, routing-capable environment.

#### Core Concepts Learned:
*   **Express.js:** A minimal, flexible Node.js web application framework that provides a robust set of features for web and mobile applications.
*   **API (Application Programming Interface):** A software intermediary that allows two applications to talk to each other.
*   **REST API:** An API architectural style that uses HTTP requests (GET, POST, PUT, DELETE) to access and manipulate data using standard, stateless operations.

#### What I Did:
*   **Framework Setup:** Initialized the project layout using `express-generator` alongside manual configuration (`npm init -y`).
*   **Basic Routing:** Created clean GET routes (`/home`, `/about`, `/service`, `/project`) to serve HTML content dynamically using standard HTTP methods.
*   **Environment Configuration:** Integrated the `dotenv` package inside a central configuration file (`config/env.js`) to securely load variables (like `PORT`) from a hidden `.env` file.
*   **Development Tooling:** Installed `nodemon` as a development dependency to automatically restart the application server on file changes.

#### How to Run:
```bash
cd backend-2
npm install
npm run dev
```
---

### 3. Backend-3: MVC Architecture & MongoDB Integration
Implemented an industry-standard MVC (Model-View-Controller) folder structure to connect an Express application to MongoDB and handle resource creation.

#### Core Concepts Learned:
*   **MVC Architecture:** A design pattern that separates an application into three main components: Models (data structure), Views (user interface/responses), and Controllers (business logic).
*   **Mongoose ODM:** An Object Data Modeling library for MongoDB and Node.js that manages data relationships, provides schema validation, and translates between code objects and database documents.

#### What I Did:
*   **Database Connectivity (`config/db.js`):** Set up a secure, asynchronous connection utility to link the application with a MongoDB instance using environmental URI variables.
*   **Data Modeling (`model/account.model.js`):** Structured an `accountSchema` defining data rules for system users (`name`, `email`, `phone`, `password`) and compiled it into a usable Mongoose model.
*   **Business Logic Layer (`controller/account.controller.js`):** Developed an asynchronous `createAccount` handler implementing robust `try/catch` blocks to parse, store, and return JSON responses for new user requests.
*   **Routing System (`routes/account.route.js`):** Configured modular Express routing using an explicit HTTP `POST` method mapped to the creation controller logic.
*   **Server Bootstrapping (`app.js`):** Structured the primary entry point using global JSON parsing middleware (`express.json()`), initialized version-controlled API prefixes (`/api/v1/accounts`), and triggered the database handshake alongside port bindings.

#### How to Run:
```bash
cd backend-3
npm install
npm run dev
```
---
### 4. Backend-4: Complete Product CRUD Operations
Expanded the MVC backend structure to perform full Create, Read, Update, and Delete (CRUD) operations for a product inventory using MongoDB.

#### Core Concepts Learned:
*   **CRUD Operations:** The four basic functions of persistent storage: Create, Read, Update, and Delete.
*   **Dynamic Route Parameters (`req.params`):** Extracting unique identifiers (like a product ID) directly from the URL to look up or modify a specific database item.
*   **Mongoose Query Methods:** Built-in helper functions (`find()`, `findById()`, `findByIdAndUpdate()`, `findByIdAndDelete()`) used to simplify database interactions.

#### What I Did:
*   **Created Product Schema (`model/product.model.js`):** Defined the structure for product entries including name, price, details, and category.
*   **Fetched All Products (`handleGetAllProducts`):** Used `Product.find()` to pull every item from the database and return them in a single JSON response.
*   **Fetched Single Product (`handleGetProductById`):** Extracted the ID from the URL (`req.params.id`) to look up and return one specific product.
*   **Updated Product Details (`handleUpdateById`):** Combined URL IDs with incoming body data to find a product, overwrite its fields, and save the changes.
*   **Deleted Products (`handleDeleteById`):** Removed specific items permanently from the database using their unique ID.

#### How to Run:
```bash
cd backend-4
npm install
npm run dev
```
---
### 5. Backend-5: Input Validation & Custom Error Handling
Upgraded the existing product CRUD operations to validate user input and return clear custom error messages when required information is missing.

#### Core Concepts Learned:
*   **Input Validation:** Checking incoming request data (`req.body` and `req.params`) before interacting with the database to prevent incomplete or invalid records.
*   **HTTP `400 Bad Request` Status:** Sending the standard client-side error status code alongside a descriptive JSON message (`success: false`) to tell the user exactly what went wrong.

#### What I Did:
*   **Validated Product Creation (`handleCreateProduct`):** Checked that `name`, `price`, `details`, and `category` are all provided before saving a new product.
*   **Checked Single Product Lookups (`handleGetProductById`):** Verified that a product ID is present in the URL parameters before querying the database.
*   **Guarded Product Updates (`handleUpdateById`):** Added checks to ensure both the target product ID and all updated field values are supplied before modifying data.
*   **Protected Delete Requests (`handleDeleteById`):** Added an ID presence check before allowing a product deletion request to proceed.

#### How to Run:
*  Now you know the commands to run.
---

### 6. Backend-6: Asynchronous Error Handling Wrapper
Created a reusable utility function to automatically catch errors in asynchronous route handlers without writing repetitive `try/catch` blocks everywhere.

#### Core Concepts Learned:
*   **Higher-Order Functions:** A function that accepts another function as an argument and returns a new wrapped function.
*   **`Promise.resolve().catch(next)`:** Executing async controller functions inside a promise so any unexpected runtime error is automatically caught and forwarded to Express's error-handling middleware via `next(err)`.

#### What I Did:
*   **Created Utils Folder (`utils/catchAsyncError.js`):** Built a reusable wrapper function that takes any async controller (`func`) and safely executes it with automatic error forwarding.
*   **Eliminated Repetitive Code:** Replaced manual `try/catch` boilerplate inside controllers by wrapping route functions cleanly.
---

### 7. Backend-7: Custom API Error Class
Created a custom error class to standardize how API errors and HTTP status codes are structured across the backend.

#### Core Concepts Learned:
*   **Class Inheritance (`extends Error`):** Extending JavaScript's built-in `Error` class so custom errors keep standard error behaviors (like stack traces) while adding extra properties.
*   **Standardized Error Responses:** Attaching custom HTTP status codes (like `400` or `404`) directly onto error objects so global error middleware can handle them consistently.

#### What I Did:
*   **Created Custom Error Utility (`utils/apiError.js`):** Built the `apiError` class accepting a custom `message` and HTTP `status` code.
*   **Simplified Error Throwing:** Enabled controllers to throw clean, consistent error objects instead of manually writing `res.status().json()` responses repeatedly.

#### How to Run:
```bash
cd backend-7
npm install
npm run dev
```
---
### 8. Backend-8: Global Error Handling Middleware
Built a centralized Express middleware to catch all forwarded errors and send consistent JSON error responses to the client.

#### Core Concepts Learned:
*   **Express Error-Handling Middleware:** A special middleware function with four parameters `(err, req, res, next)` that Express automatically runs whenever an error is passed to `next(err)`.
*   **Default Fallback Values:** Assigning default values (`status = 500`, `message = "Internal Server Error"`) when destructuring error objects so unexpected server crashes still return a clean JSON response.

#### What I Did:
*   **Created Error Middleware (`middlewares/errorHandler.js`):** Built the `errorHandler` function to extract the status code and message from incoming errors and send a uniform `{ success: false, message }` response.
*   **Centralized Error Responses:** Connected the final piece of the error-handling pipeline alongside `catchAsyncError` and `apiError`.

#### How to Run:
```bash
cd backend-8
npm install
npm run dev
```
---
### 9. Backend-9: Production-Ready `src` Architecture & Complete Error Pipeline
Combined everything learned so far into a clean, scalable `src/` folder structure with full User CRUD operations and an end-to-end error handling pipeline.

#### Core Concepts Learned:
*   **`src` Folder Architecture:** Grouping all core application folders (`configs`, `controllers`, `middlewares`, `models`, `routes`, `utils`) inside a single `src/` directory to separate source code from root configuration files.
*   **Middleware Execution Order:** Placing the global `errorHandler` middleware *after* all API routes in `app.js` so any error thrown inside a route gets caught properly.

#### What I Did:
*   **Organized Project Structure (`src/`):** Moved configs, models, controllers, routes, middlewares, and utilities into a clean, modular `src/` layout.
*   **Built Complete User CRUD (`src/controllers/user.controller.js`):** Implemented create, read all, read details, update, and delete handlers for users.
*   **Connected Full Error Pipeline:** Wrapped every async controller with `catchAsyncError`, threw custom errors using `apiError`, and handled all responses centrally through `app.use(errorHandler)`.
*   **Configured Server Entry (`app.js`):** Connected JSON parsing, versioned user routes (`/api/v1/users`), database connection, and global error handling in one clean entry point.

#### How to Run:
```bash
cd backend-9
npm install
npm run dev
```










