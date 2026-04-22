# 📝 TaskFlow — Full-Stack Task Management App

<div align="center">

![TaskFlow Banner](https://img.shields.io/badge/TaskFlow-Task%20Manager-2563eb?style=for-the-badge&logo=checkmarx&logoColor=white)

[![Angular](https://img.shields.io/badge/Angular-17-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.io/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

**A modern, full-stack Kanban-style task management application with JWT authentication, dark mode, and real-time drag-and-drop.**

</div>

---

## 📚 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Backend Documentation](#-backend-documentation)
  - [API Endpoints](#api-endpoints)
  - [Data Models](#data-models)
  - [Middleware](#middleware)
  - [Environment Variables](#environment-variables)
- [Frontend Documentation](#-frontend-documentation)
  - [Application Routes](#application-routes)
  - [Core Services](#core-services)
  - [Components](#components)
  - [Shared Components](#shared-components)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Running the Application](#-running-the-application)
- [Authentication Flow](#-authentication-flow)
- [Contributing](#-contributing)

---

## 🌟 Overview

**TaskFlow** is a production-ready, full-stack task management application built with an **Angular 17** frontend and a **Node.js + Express** backend, backed by **MongoDB Atlas**. It provides a complete solution for managing personal tasks with a beautiful, responsive UI featuring a Kanban board, dark mode, toast notifications, and smooth drag-and-drop interactions.

Users can **register**, **log in**, and manage their tasks across three status lanes — **To Do**, **In Progress**, and **Done** — with priority levels, due dates, and persistent data storage.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **JWT Authentication** | Secure stateless authentication with 1-day token expiry |
| 📋 **Kanban Board** | Drag-and-drop task management across Todo / In-Progress / Done lanes |
| 🌙 **Dark Mode** | System preference detection + manual toggle, persisted in localStorage |
| 🔔 **Toast Notifications** | Animated success, error, warning, and info toasts with auto-dismiss |
| 👤 **User Profile** | View and update name & email from the Settings page |
| 🔒 **Route Guards** | Protected routes that redirect unauthenticated users to login |
| 🏷️ **Task Priority** | Low, Medium, and High priority labels on tasks |
| 📅 **Due Dates** | Optional due date assignment for each task |
| 📱 **Responsive Design** | Mobile-friendly layout with collapsible sidebar overlay |
| ⚡ **Lazy Loading** | Route-based code splitting for optimal bundle performance |
| 🛡️ **HTTP Interceptor** | Automatically injects Bearer tokens on every outgoing HTTP request |
| 🗄️ **In-Memory Fallback** | Backend gracefully falls back when no MongoDB URI is configured |

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | ≥18.x | Runtime environment |
| **Express** | ^5.2.1 | HTTP server & routing framework |
| **Mongoose** | ^9.3.3 | MongoDB ODM for schema modeling |
| **MongoDB Atlas** | Cloud | Persistent database storage |
| **bcryptjs** | ^3.0.3 | Password hashing (salt rounds: 10) |
| **jsonwebtoken** | ^9.0.3 | JWT generation & verification |
| **cors** | ^2.8.6 | Cross-Origin Resource Sharing |
| **dotenv** | ^17.3.1 | Environment variable management |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **Angular** | ^17.3.0 | SPA framework (standalone components) |
| **Angular CDK** | ^17.3.10 | Drag-and-drop for Kanban board |
| **TypeScript** | ~5.4.2 | Typed JavaScript |
| **TailwindCSS** | ^3.4.19 | Utility-first styling |
| **RxJS** | ~7.8.0 | Reactive state management with BehaviorSubjects |
| **Angular Router** | ^17.3.0 | Client-side navigation & lazy loading |
| **Inter Font** | Google Fonts | Premium typography |

---

## 📁 Project Structure

```
To-Do/
├── backend/                        # Node.js + Express API server
│   ├── controllers/
│   │   ├── authController.js       # Register & Login logic
│   │   ├── taskController.js       # CRUD operations for tasks
│   │   └── userController.js       # Get & update user profile
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT verification middleware
│   ├── models/
│   │   ├── Task.js                 # Mongoose Task schema
│   │   └── User.js                 # Mongoose User schema
│   ├── routes/
│   │   ├── authRoutes.js           # POST /api/auth/*
│   │   ├── taskRoutes.js           # GET/POST/PUT/DELETE /api/tasks/*
│   │   └── userRoutes.js           # GET/PUT /api/user/*
│   ├── .env                        # Environment configuration
│   ├── package.json
│   └── server.js                   # Entry point
│
└── frontend/                       # Angular 17 SPA
    ├── src/
    │   ├── app/
    │   │   ├── core/
    │   │   │   ├── guards/
    │   │   │   │   └── auth.guard.ts         # Route protection
    │   │   │   ├── interceptors/
    │   │   │   │   └── auth.interceptor.ts   # Auto Bearer token injection
    │   │   │   ├── models/
    │   │   │   │   └── task.model.ts         # TypeScript Task interface
    │   │   │   └── services/
    │   │   │       ├── auth.service.ts       # Auth state & API calls
    │   │   │       ├── task.service.ts       # Task CRUD & reactive state
    │   │   │       ├── theme.service.ts      # Dark mode management
    │   │   │       └── toast.service.ts      # Toast notification system
    │   │   ├── features/
    │   │   │   ├── auth/
    │   │   │   │   ├── login/
    │   │   │   │   │   └── login.component.ts
    │   │   │   │   └── register/
    │   │   │   │       └── register.component.ts
    │   │   │   ├── dashboard/
    │   │   │   │   └── dashboard.component.ts
    │   │   │   ├── tasks/
    │   │   │   │   ├── task-board/
    │   │   │   │   │   └── task-board.component.ts
    │   │   │   │   ├── task-card/
    │   │   │   │   └── task-form/
    │   │   │   └── settings/
    │   │   │       └── settings.component.ts
    │   │   ├── shared/
    │   │   │   └── components/
    │   │   │       ├── navbar/
    │   │   │       ├── sidebar/
    │   │   │       │   └── sidebar.component.ts
    │   │   │       └── toast/
    │   │   ├── app.component.ts
    │   │   ├── app.config.ts
    │   │   └── app.routes.ts
    │   ├── environments/
    │   ├── styles.css               # Global Tailwind + custom animations
    │   ├── index.html
    │   └── main.ts
    ├── tailwind.config.js           # Custom theme (colors, shadows, fonts)
    ├── tsconfig.json
    └── package.json
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Angular 17 Frontend                      │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────────┐ │
│  │ Auth Pages  │  │  Dashboard   │  │    Task Board      │ │
│  │ Login /     │  │  (Stats +    │  │  (Kanban + CDK     │ │
│  │ Register    │  │   Overview)  │  │   Drag & Drop)     │ │
│  └──────┬──────┘  └──────┬───────┘  └────────┬───────────┘ │
│         │                │                    │             │
│  ┌──────▼────────────────▼────────────────────▼──────────┐  │
│  │                    Core Services                       │  │
│  │  AuthService | TaskService | ThemeService | Toast      │  │
│  └──────────────────────────┬─────────────────────────── ┘  │
│                             │ HTTP (Bearer Token)            │
└─────────────────────────────┼───────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                    Express.js REST API                       │
│                    (localhost:5000)                          │
│                                                             │
│  /api/auth  ──►  authController  (register, login)          │
│  /api/tasks ──►  taskController  (CRUD, user-scoped)        │
│  /api/user  ──►  userController  (profile get/update)       │
│                         │                                   │
│              authMiddleware (JWT verification)               │
└─────────────────────────┬───────────────────────────────────┘
                          │ Mongoose ODM
┌─────────────────────────▼───────────────────────────────────┐
│                   MongoDB Atlas (Cloud)                      │
│              Collections: users | tasks                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Backend Documentation

### API Endpoints

All protected routes require the `Authorization: Bearer <token>` header.

#### 🔑 Authentication — `/api/auth`

| Method | Endpoint | Auth Required | Description | Request Body |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user | `{ name, email, password }` |
| `POST` | `/api/auth/login` | ❌ | Login & receive JWT token | `{ email, password }` |

**Register Response (`201`):**
```json
{
  "_id": "64abc...",
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Login Response (`200`):**
```json
{
  "token": "eyJhbGci...",
  "user": {
    "_id": "64abc...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

#### ✅ Tasks — `/api/tasks`

All task routes are **protected** and user-scoped (users can only access their own tasks).

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `GET` | `/api/tasks` | Fetch all tasks for the authenticated user | — |
| `POST` | `/api/tasks` | Create a new task | `{ title, description?, status?, priority?, dueDate? }` |
| `PUT` | `/api/tasks/:id` | Update a task by ID | `{ title?, description?, status?, priority?, dueDate?, completed? }` |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | — |

**Task Object:**
```json
{
  "_id": "64xyz...",
  "title": "Fix login bug",
  "description": "Resolve the token expiry issue",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2026-05-01T00:00:00.000Z",
  "completed": false,
  "user": "64abc...",
  "createdAt": "2026-04-22T12:00:00.000Z",
  "updatedAt": "2026-04-22T13:00:00.000Z"
}
```

---

#### 👤 User Profile — `/api/user`

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `GET` | `/api/user/me` | Get the authenticated user's profile | — |
| `PUT` | `/api/user/update` | Update name and email | `{ name, email }` |

---

### Data Models

#### User Schema (`models/User.js`)

```javascript
{
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  password:  { type: String, required: true },  // bcrypt hashed
  createdAt: Date,  // auto (timestamps)
  updatedAt: Date   // auto (timestamps)
}
```

#### Task Schema (`models/Task.js`)

```javascript
{
  title:       { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  status:      { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
  priority:    { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  dueDate:     { type: Date },
  completed:   { type: Boolean, default: false },
  user:        { type: ObjectId, ref: 'User', required: true },  // owner reference
  createdAt:   Date,  // auto (timestamps)
  updatedAt:   Date   // auto (timestamps)
}
```

---

### Middleware

#### `authMiddleware.js`

Verifies the JWT token on every protected request:

1. Reads the `Authorization` header
2. Extracts the token from `Bearer <token>` format
3. Verifies the token against `JWT_SECRET`
4. Attaches the decoded payload (containing `id`) to `req.user`
5. Passes control to the next handler, or returns `401` on failure

```
Request → authMiddleware → Controller
                ↓ (fail)
           401 Unauthorized
```

---

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server
PORT=5000

# MongoDB Atlas connection string
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taskdb?retryWrites=true&w=majority

# JWT Secret Key (use a long, random string in production)
JWT_SECRET=your_super_secure_secret_key_here
```

> ⚠️ **IMPORTANT:** Never commit your `.env` file to version control. Add it to `.gitignore`.
> 
> ⚠️ **Security Note:** Change `JWT_SECRET` to a strong random secret before deploying to production (e.g., use `openssl rand -base64 64`).

If no valid `MONGO_URI` is provided, the server enters **in-memory fallback mode** (data is not persisted across restarts).

---

## 🎨 Frontend Documentation

### Application Routes

Defined in `app.routes.ts` with **lazy-loaded** standalone components:

| Route | Component | Guard | Description |
|---|---|---|---|
| `/` | *(redirect)* | ❌ | Redirects to `/login` |
| `/login` | `LoginComponent` | ❌ | User login page |
| `/register` | `RegisterComponent` | ❌ | User registration page |
| `/dashboard` | `DashboardComponent` | ✅ `authGuard` | Overview & stats |
| `/tasks` | `TaskBoardComponent` | ✅ `authGuard` | Kanban task board |
| `/settings` | `SettingsComponent` | ✅ `authGuard` | User profile & theme |

---

### Core Services

#### `AuthService` (`core/services/auth.service.ts`)

Central service managing authentication state using **RxJS BehaviorSubjects**.

| Method / Property | Description |
|---|---|
| `user$` | Observable stream of the current user object |
| `isLoggedIn$` | Observable boolean for login state |
| `isAuthenticated` | Synchronous getter checking localStorage for a token |
| `login(email, password)` | POST to `/api/auth/login`, stores token & user in localStorage |
| `logout()` | Clears localStorage, resets state, navigates to `/login` |
| `getToken()` | Returns the stored JWT token |
| `updateUser(user)` | Updates localStorage and emits new value to `user$` |
| `updateUserToServer(user)` | PUT to `/api/user/update` |

---

#### `TaskService` (`core/services/task.service.ts`)

Manages task data with a **reactive BehaviorSubject** (`tasksSubject`) that emits updates to all subscribers.

| Method | Description |
|---|---|
| `tasks$` | Observable array of all user tasks |
| `fetchTasks()` | GET `/api/tasks` — loads all user tasks |
| `createTask(task)` | POST `/api/tasks` — prepends new task to the stream |
| `updateTask(id, updates)` | PUT `/api/tasks/:id` — updates task in stream |
| `deleteTask(id)` | DELETE `/api/tasks/:id` — filters task from stream |

All methods automatically inject the `Authorization` header via `getHeaders()`.

---

#### `ThemeService` (`core/services/theme.service.ts`)

Manages the light/dark theme toggle.

| Behavior | Description |
|---|---|
| **Initialization** | Reads `localStorage['theme']` on startup; falls back to `prefers-color-scheme` |
| **Toggle** | Adds/removes `dark` class on `document.body` |
| **Persistence** | Saves preference to `localStorage['theme']` |
| `isDark$` | Observable boolean for the current theme state |

---

#### `ToastService` (`core/services/toast.service.ts`)

A lightweight, self-contained notification system.

| Method | Type | Duration |
|---|---|---|
| `success(message)` | `success` | 3,500ms |
| `error(message)` | `error` | 5,000ms |
| `info(message)` | `info` | 3,500ms |
| `warning(message)` | `warning` | 4,000ms |

Each toast has an animated entrance (`toastIn`) and exit (`toastOut`) with a slide from the right. The `dismissing` flag triggers the exit animation before removal from the DOM.

---

### Components

#### `LoginComponent` (`features/auth/login/`)
- **Reactive Form** using `FormBuilder` with email + password validation
- Shows inline error messages on failed login
- Navigates to `/dashboard` on success via `AuthService`

#### `RegisterComponent` (`features/auth/register/`)
- New user registration form
- Redirects to `/login` after successful registration

#### `DashboardComponent` (`features/dashboard/`)
- Protected by `authGuard`
- Displays task statistics and an overview of the user's workload
- Consumes `TaskService` and `AuthService` streams

#### `TaskBoardComponent` (`features/tasks/task-board/`)
- The main Kanban board with three columns: **Todo**, **In Progress**, **Done**
- Uses **Angular CDK DragDrop** for drag-and-drop between columns
- Supports task creation, editing, deletion, and status changes
- Column scrolling with custom minimal scrollbar (`kanban-scroll`)

#### `SettingsComponent` (`features/settings/`)
- Displays current user avatar (initial letter), name, and email
- Allows updating name and email with server-side persistence
- Includes the **Dark Mode toggle** button

---

### Shared Components

#### `SidebarComponent` (`shared/components/sidebar/`)
- Fixed 256px-wide navigation sidebar (`w-64`)
- Navigation links: Dashboard, Task Board, Settings
- Displays current user's avatar (first letter) and name
- Subscribes to `AuthService.user$` for live user data

#### Navbar (`shared/components/navbar/`)
- Top navigation bar

#### Toast (`shared/components/toast/`)
- Global toast container subscribing to `ToastService.toasts$`
- Renders animated `toastIn` / `toastOut` notifications

---

### Auth Guard & HTTP Interceptor

#### `authGuard` (`core/guards/auth.guard.ts`)
A functional guard (`CanActivateFn`) that:
- Checks `AuthService.isAuthenticated` (synchronous localStorage check)
- Returns `true` if authenticated
- Redirects to `/login` and returns `false` if not

#### `authInterceptor` (`core/interceptors/auth.interceptor.ts`)
A functional HTTP interceptor (`HttpInterceptorFn`) that:
- Reads the JWT from `localStorage['token']`
- Clones every outgoing request to add `Authorization: Bearer <token>`
- Transparently passes requests without a token unchanged

---

### Styling System

The frontend uses **TailwindCSS v3** with a custom theme extension in `tailwind.config.js`:

| Token | Value |
|---|---|
| `primary` | Blue scale (50–900), base: `#2563eb` |
| `background` | `#f8fafc` |
| `surface` | `#ffffff` |
| Font | `Inter` (Google Fonts) |
| `shadow-card` | Subtle 1px shadow |
| `shadow-card-hover` | Elevated 12px shadow on hover |
| `shadow-elevated` | 30px deep shadow |
| `shadow-glow` | Blue glow effect |

**Custom CSS Classes:**

| Class | Description |
|---|---|
| `.input-field` | Styled form input with focus ring |
| `.btn-primary` | Blue primary button with hover/active states |
| `.btn-secondary` | White outlined secondary button |
| `.card` | Rounded card with border and shadow |
| `.card-dark` | Dark mode card override |
| `.animate-fade-in` | 0.2s fade in |
| `.animate-fade-in-up` | 0.4s fade up from below |
| `.animate-toast-in/out` | Slide from right animations |
| `.shimmer` | Loading skeleton shimmer effect |
| `.kanban-scroll` | Thin scrollbar for Kanban columns |

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed on your system:

- [Node.js](https://nodejs.org/) **v18.x or higher**
- [npm](https://www.npmjs.com/) **v9.x or higher**
- [Angular CLI](https://angular.io/cli) **v17.x**
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (or local MongoDB instance)

```bash
# Install Angular CLI globally (if not already installed)
npm install -g @angular/cli@17
```

---

### Backend Setup

```bash
# 1. Navigate to the backend directory
cd "d:\Web Development\To-Do\backend"

# 2. Install dependencies
npm install

# 3. Configure environment variables
# Create/edit the .env file with your credentials:
```

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<your_user>:<your_password>@cluster0.xxxxx.mongodb.net/taskdb?retryWrites=true&w=majority
JWT_SECRET=your_strong_secret_key_here
```

---

### Frontend Setup

```bash
# 1. Navigate to the frontend directory
cd "d:\Web Development\To-Do\frontend"

# 2. Install dependencies
npm install
```

The API base URL is configured directly in the services. If your backend runs on a port other than `5000`, update the following files:
- `src/app/core/services/auth.service.ts` — `private API_URL = 'http://localhost:5000/api/auth'`
- `src/app/core/services/task.service.ts` — `private API_URL = 'http://localhost:5000/api/tasks'`
- `src/app/core/services/auth.service.ts` — `updateUserToServer` URL

---

## ▶️ Running the Application

### Start the Backend Server

```bash
cd "d:\Web Development\To-Do\backend"
npm start
```

The API server will be available at: **`http://localhost:5000`**

You should see:
```
🚀 Server running on port 5000
✅ Connected to MongoDB via Mongoose
```

---

### Start the Frontend Dev Server

```bash
cd "d:\Web Development\To-Do\frontend"
npm start
# or
ng serve
```

The Angular app will be available at: **`http://localhost:4200`**

---

### Running Both Concurrently (Recommended)

Open two terminals and run each command above in separate windows, or use a tool like [concurrently](https://www.npmjs.com/package/concurrently):

```bash
# Install concurrently at the root level
npm install -g concurrently

# Run both from the project root
concurrently "cd backend && npm start" "cd frontend && npm start"
```

---

## 🔐 Authentication Flow

```
User enters email & password
          │
          ▼
POST /api/auth/login
          │
          ▼
authController.login()
  ├─ Find user by email
  ├─ Compare password with bcrypt
  └─ Sign JWT (payload: { id }, expires: 1d)
          │
          ▼
Response: { token, user }
          │
          ▼
AuthService stores:
  ├─ localStorage['token'] = JWT
  ├─ localStorage['user']  = user JSON
  └─ Emits to user$ & isLoggedIn$ streams
          │
          ▼
Router navigates to /dashboard
          │
  ┌───────┘
  │ Future requests:
  ▼
authInterceptor clones each request
  └─ Adds: Authorization: Bearer <token>
          │
          ▼
authMiddleware verifies JWT
  └─ Attaches req.user = { id }
          │
          ▼
Controller uses req.user.id
  └─ Queries DB scoped to that user only
```

---

## 📜 Available Scripts

### Backend (`backend/`)

| Script | Command | Description |
|---|---|---|
| `start` | `node server.js` | Start the production server |
| `test` | `node --check ...` | Syntax check all main files |

### Frontend (`frontend/`)

| Script | Command | Description |
|---|---|---|
| `start` | `ng serve` | Start the dev server on port 4200 |
| `build` | `ng build` | Build for production (outputs to `dist/`) |
| `watch` | `ng build --watch` | Watch mode for development builds |
| `test` | `ng test` | Run Karma unit tests |

---

## 🤝 Contributing

1. Fork this repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License** — see the [backend/package.json](./backend/package.json) for details.

---

<div align="center">

**Built with ❤️ using Angular 17 · Express.js · MongoDB**

</div>
