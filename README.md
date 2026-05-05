# CodeCraft – AI Enabled Coding Platform

> A production-grade LeetCode-style platform with AI-powered hints, code explanation, and optimization — built on the MERN stack.

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://reactjs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://mongodb.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Architecture](#architecture)
5. [Folder Structure](#folder-structure)
6. [Getting Started (Local)](#getting-started-local)
7. [Environment Variables](#environment-variables)
8. [API Documentation](#api-documentation)
9. [Default Admin Credentials](#default-admin-credentials)
10. [GitHub Setup](#github-setup)
11. [Deployment](#deployment)
12. [Contributing](#contributing)

---

## Project Overview

CodeCraft is a full-stack coding platform where developers can solve algorithmic problems, run code in a sandboxed environment, and get real-time AI assistance. Admins can manage the problem library, test cases, and review all user submissions.

---

## Features

### User
- Browse and filter problems by difficulty (Easy / Medium / Hard) and tags
- In-browser code editor powered by Monaco (same engine as VS Code)
- Run code against sample test cases via Judge0 sandbox
- Submit solutions and see pass/fail results with runtime stats
- AI Assistance panel:
  - **Get Hint** — nudges you in the right direction without giving away the answer
  - **Explain Code** — line-by-line breakdown of your current code
  - **Optimize Code** — rewrites your solution with better time/space complexity
- Full submission history per problem
- Personal dashboard with solve stats and progress tracking

### Admin
- Secure admin login (role-based JWT)
- Create, edit, and delete problems
- Add / manage test cases per problem (public + hidden)
- View all user submissions across the platform
- Seed script to bootstrap the default admin account

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| State | Redux Toolkit + React-Redux |
| Editor | Monaco Editor (`@monaco-editor/react`) |
| Backend | Node.js 18 + Express.js 4 |
| Database | MongoDB + Mongoose 8 |
| Auth | JWT (access + refresh tokens) + bcryptjs |
| AI | OpenAI API (`gpt-4o-mini`) |
| Code Execution | Judge0 CE via RapidAPI |
| Logging | Winston |
| Frontend Deploy | Vercel |
| Backend Deploy | Railway |
| DB Deploy | Railway (MongoDB plugin) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (Vercel)                         │
│  React + Vite  │  Redux Toolkit  │  Monaco Editor  │  Tailwind  │
└──────────────────────────┬──────────────────────────────────────┘
                           │  HTTPS REST (Axios)
┌──────────────────────────▼──────────────────────────────────────┐
│                     EXPRESS API (Railway)                        │
│  /api/auth  /api/problems  /api/submissions  /api/ai  /api/admin │
│                                                                   │
│  Middlewares: Helmet │ CORS │ RateLimit │ JWT Guard │ Error      │
│  Services:  authService │ problemService │ aiService │ judge0    │
└───────┬──────────────────────────────┬──────────────────────────┘
        │ Mongoose ODM                 │ HTTP
┌───────▼──────────┐        ┌──────────▼──────────────────────────┐
│  MongoDB         │        │  External APIs                       │
│  (Railway)       │        │  OpenAI API  │  Judge0 RapidAPI      │
│  Users           │        └─────────────────────────────────────┘
│  Problems        │
│  Submissions     │
└──────────────────┘
```

---

## Folder Structure

```
codecraft/
├── package.json                  # Root: runs client + server concurrently
├── .gitignore
├── README.md
│
├── server/
│   ├── index.js                  # Express app entry point
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── database.js           # Mongoose connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── problemController.js
│   │   ├── submissionController.js
│   │   ├── aiController.js
│   │   └── adminController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Problem.js
│   │   └── Submission.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── problemRoutes.js
│   │   ├── submissionRoutes.js
│   │   ├── aiRoutes.js
│   │   └── adminRoutes.js
│   ├── middlewares/
│   │   ├── authMiddleware.js     # JWT verification
│   │   ├── adminMiddleware.js    # Role guard
│   │   ├── validateMiddleware.js # express-validator
│   │   └── errorMiddleware.js    # Centralized error handler
│   ├── services/
│   │   ├── authService.js
│   │   ├── problemService.js
│   │   ├── submissionService.js
│   │   ├── aiService.js          # OpenAI integration
│   │   └── judge0Service.js      # Code execution
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── logger.js
│   └── scripts/
│       └── seed.js               # Seeds default admin user + sample problems
│
└── client/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env.example
    └── src/
        ├── main.jsx              # App entry: Provider + Router
        ├── App.jsx               # Route definitions
        ├── index.css             # Tailwind + component layer
        ├── components/
        │   ├── common/           # Navbar, Sidebar, Spinner, Modal
        │   ├── editor/           # CodeEditor, LanguageSelector
        │   ├── problems/         # ProblemCard, ProblemFilters
        │   ├── ai/               # AiPanel, AiButton
        │   ├── admin/            # AdminProblemForm, AdminTable
        │   └── dashboard/        # StatsCard, ProgressChart
        ├── pages/
        │   ├── Home.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── ProblemList.jsx
        │   ├── ProblemDetail.jsx
        │   ├── Dashboard.jsx
        │   └── admin/
        │       ├── AdminPanel.jsx
        │       └── AdminProblemEdit.jsx
        ├── redux/
        │   ├── store/store.js
        │   └── slices/
        │       ├── authSlice.js
        │       ├── problemSlice.js
        │       └── submissionSlice.js
        ├── services/
        │   ├── api.js            # Axios instance with interceptors
        │   ├── authService.js
        │   ├── problemService.js
        │   ├── submissionService.js
        │   └── aiService.js
        ├── hooks/
        │   ├── useAuth.js
        │   └── useDebounce.js
        └── utils/
            ├── constants.js
            └── helpers.js
```

---

## Getting Started (Local)

### Prerequisites

- Node.js 18+
- MongoDB running locally **or** a free [MongoDB Atlas](https://cloud.mongodb.com) cluster
- A [RapidAPI](https://rapidapi.com/judge0-official/api/judge0-ce) key for Judge0 (free tier available)
- An [OpenAI API key](https://platform.openai.com/api-keys) (or set `AI_MOCK_MODE=true` to skip)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/codecraft.git
cd codecraft
```

### 2. Install all dependencies

```bash
npm run install:all
```

This installs root, server, and client dependencies in one command.

### 3. Set up environment variables

```bash
# Server
cp server/.env.example server/.env
# Fill in MONGODB_URI, JWT_SECRET, OPENAI_API_KEY, JUDGE0_API_KEY

# Client
cp client/.env.example client/.env
# VITE_API_BASE_URL=http://localhost:5000/api  (already set for local dev)
```

### 4. Seed the database

```bash
npm run seed
```

This creates the default admin user and 5 sample problems.

### 5. Start development servers

```bash
npm run dev
```

Both servers start concurrently:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/health

---

## Environment Variables

### Server (`server/.env`)

| Variable | Required | Description |
|---|---|---|
| `NODE_ENV` | Yes | `development` \| `production` |
| `PORT` | No | Default: `5000` |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Min 32 chars, used for access tokens |
| `JWT_EXPIRES_IN` | No | Default: `15m` |
| `JWT_REFRESH_SECRET` | Yes | Different secret for refresh tokens |
| `JWT_REFRESH_EXPIRES_IN` | No | Default: `7d` |
| `OPENAI_API_KEY` | Yes* | From platform.openai.com |
| `OPENAI_MODEL` | No | Default: `gpt-4o-mini` |
| `AI_MOCK_MODE` | No | `true` skips OpenAI calls (dev only) |
| `JUDGE0_API_KEY` | Yes* | From RapidAPI Judge0 CE |
| `JUDGE0_BASE_URL` | No | Default: `https://judge0-ce.p.rapidapi.com` |
| `CLIENT_URL` | Yes | Your frontend URL (for CORS) |
| `ADMIN_EMAIL` | No | Used by seed script |
| `ADMIN_PASSWORD` | No | Used by seed script |

*Required in production. Can be mocked in development.

### Client (`client/.env`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | Yes | Backend API URL |
| `VITE_APP_NAME` | No | Default: `CodeCraft` |

---

## API Documentation

All endpoints return `{ success: boolean, message: string, data: any }`.

### Auth — `/api/auth`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/register` | — | Create new user account |
| POST | `/login` | — | Login, returns access + refresh tokens |
| POST | `/refresh` | — | Rotate access token using refresh token |
| POST | `/logout` | Bearer | Invalidate refresh token |
| GET | `/me` | Bearer | Get current user profile |

### Problems — `/api/problems`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/` | Optional | List problems (filter: difficulty, tags, search) |
| GET | `/:id` | Bearer | Get single problem with test cases |
| GET | `/:id/submissions` | Bearer | Get user's submissions for a problem |

### Submissions — `/api/submissions`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/run` | Bearer | Run code against sample test cases |
| POST | `/submit` | Bearer | Submit code against all test cases |
| GET | `/history` | Bearer | Get all submissions for current user |
| GET | `/:id` | Bearer | Get single submission detail |

### AI — `/api/ai`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/hint` | Bearer | Get a hint for a problem |
| POST | `/explain` | Bearer | Explain the user's current code |
| POST | `/optimize` | Bearer | Return optimized version of the code |

### Admin — `/api/admin` *(admin role required)*

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/problems` | Admin | List all problems including drafts |
| POST | `/problems` | Admin | Create new problem |
| PUT | `/problems/:id` | Admin | Update problem |
| DELETE | `/problems/:id` | Admin | Delete problem |
| GET | `/submissions` | Admin | View all user submissions |
| GET | `/users` | Admin | List all users |

### Request / Response Examples

**POST `/api/auth/login`**
```json
// Request
{ "email": "user@example.com", "password": "MyPassword123" }

// Response 200
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "_id": "...", "name": "Jane", "email": "...", "role": "user" },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  }
}
```

**POST `/api/submissions/run`**
```json
// Request
{
  "problemId": "64f1a2b3c4d5e6f7a8b9c0d1",
  "code": "function twoSum(nums, target) { ... }",
  "language": "javascript"
}

// Response 200
{
  "success": true,
  "data": {
    "results": [
      { "testCase": 1, "passed": true, "output": "[0,1]", "expected": "[0,1]", "runtime": "12ms" },
      { "testCase": 2, "passed": false, "output": "[]", "expected": "[1,3]", "runtime": "8ms" }
    ],
    "allPassed": false,
    "totalRuntime": "20ms"
  }
}
```

---

## Default Admin Credentials

Created automatically when you run `npm run seed`:

```
Email:    admin@codecraft.dev
Password: Admin@CodeCraft2024
Role:     admin
```

> **Change these immediately in production.** Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your `.env` before seeding.

---

## GitHub Setup

### Step 1 — Initialize local repo

```bash
cd codecraft
git init
git add .
git commit -m "feat: initial project scaffold (Step 1)

- Express server with Helmet, CORS, rate limiting
- MongoDB connection with Mongoose
- JWT + bcrypt auth foundation
- Centralized error middleware
- React + Vite + Tailwind + Redux Toolkit setup
- Monaco Editor configured
- Environment variable templates
- Full folder structure"
```

### Step 2 — Create GitHub repository

1. Go to https://github.com/new
2. Repository name: `codecraft`
3. Visibility: **Private** (recommended during development)
4. Do NOT initialize with README (you already have one)
5. Click **Create repository**

### Step 3 — Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/codecraft.git
git branch -M main
git push -u origin main
```

### Step 4 — Recommended branch strategy

```bash
# Feature development
git checkout -b feat/auth-system
git checkout -b feat/problem-api
git checkout -b feat/ai-integration
git checkout -b feat/frontend-editor

# After each step is complete, merge to main
git checkout main
git merge feat/auth-system
git push origin main
```

### Recommended commit message format

```
type(scope): short description

Types: feat | fix | refactor | docs | chore | test
Scope: auth | problems | ai | admin | frontend | deploy

Examples:
  feat(auth): add JWT refresh token rotation
  feat(problems): implement Judge0 code execution service
  feat(ai): add OpenAI hint and explain endpoints
  fix(submissions): handle Judge0 timeout gracefully
  docs: update API documentation in README
  chore: add Railway deployment config
```

### Step 5 — Protect main branch (GitHub Settings)

1. Settings → Branches → Add branch protection rule
2. Branch name pattern: `main`
3. Check: **Require pull request before merging**
4. Check: **Require at least 1 approval** (if team project)

---

## Deployment

### Overview

| Service | What runs there | Platform |
|---|---|---|
| Frontend | React app (static) | Vercel (free) |
| Backend API | Express server | Railway ($5/mo) |
| Database | MongoDB | Railway plugin (free tier) |

---

### Part A — Deploy MongoDB on Railway

1. Go to https://railway.app and sign in (GitHub login recommended)
2. Click **New Project** → **Deploy a template** → search for **MongoDB**
   - OR: New Project → **Add a Service** → **Database** → **MongoDB**
3. Railway provisions MongoDB automatically
4. Click the MongoDB service → **Variables** tab
5. Copy the `MONGO_URL` value — this is your `MONGODB_URI`

> Railway MongoDB free tier gives you 1GB storage. Enough for development and early production.

---

### Part B — Deploy Backend on Railway

#### Step 1 — Create backend service

1. In your Railway project, click **New Service** → **GitHub Repo**
2. Connect GitHub and select your `codecraft` repository
3. Railway auto-detects Node.js

#### Step 2 — Configure root directory

In the service settings → **Source** section:
```
Root Directory: server
```

#### Step 3 — Set build and start commands

In **Settings** → **Deploy**:
```
Build Command:  npm install
Start Command:  npm start
```

#### Step 4 — Set all environment variables

In **Variables** tab, add each one:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=<paste from MongoDB service above>
JWT_SECRET=<generate: openssl rand -hex 32>
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=<generate: openssl rand -hex 32>
JWT_REFRESH_EXPIRES_IN=7d
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini
AI_MOCK_MODE=false
JUDGE0_API_KEY=your-rapidapi-key
JUDGE0_BASE_URL=https://judge0-ce.p.rapidapi.com
CLIENT_URL=https://your-app.vercel.app
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=YourStrongPassword123!
```

> Generate secure secrets: `openssl rand -hex 32` in your terminal

#### Step 5 — Deploy

Click **Deploy**. Railway builds and starts your server. You'll see logs in real time.

#### Step 6 — Get your backend URL

After deploy succeeds, go to **Settings** → **Networking** → **Generate Domain**.

Your backend URL will be: `https://codecraft-backend-xxxx.railway.app`

Test it: `curl https://codecraft-backend-xxxx.railway.app/health`

#### Step 7 — Run the seed script on Railway

In Railway terminal (or via CLI):
```bash
# Install Railway CLI
npm install -g @railway/cli
railway login
railway run --service codecraft-server npm run seed
```

---

### Part C — Deploy Frontend on Vercel

#### Step 1 — Install Vercel CLI (optional but useful)

```bash
npm install -g vercel
```

#### Step 2 — Connect repo to Vercel

1. Go to https://vercel.com/new
2. Click **Import Git Repository** → select `codecraft`
3. Configure project settings:

```
Framework Preset:   Vite
Root Directory:     client
Build Command:      npm run build
Output Directory:   dist
Install Command:    npm install
```

#### Step 3 — Set environment variables in Vercel

In **Settings** → **Environment Variables**:

```env
VITE_API_BASE_URL=https://codecraft-backend-xxxx.railway.app/api
VITE_APP_NAME=CodeCraft
```

#### Step 4 — Deploy

Click **Deploy**. Vercel builds your React app and gives you a URL like `https://codecraft-abc123.vercel.app`.

#### Step 5 — Update CORS on Railway

Go back to Railway → your backend service → Variables:
```env
CLIENT_URL=https://codecraft-abc123.vercel.app
```

Redeploy the backend (Railway auto-redeploys on variable change).

#### Step 6 — Add custom domain (optional)

Vercel: **Settings** → **Domains** → Add `codecraft.yourdomain.com`
Update DNS at your registrar: CNAME → `cname.vercel-dns.com`

---

### Part D — Auto-deploy on push (CI/CD)

Both platforms auto-deploy when you push to `main`:

- **Vercel** — rebuilds frontend on every push to `main` ✅
- **Railway** — rebuilds backend on every push to `main` ✅

For production, connect only the `main` branch. Create a separate Railway environment for `staging` if needed.

---

### Deployment Checklist

Before going live, verify:

- [ ] `NODE_ENV=production` on Railway
- [ ] All JWT secrets are strong random strings (not the defaults)
- [ ] `AI_MOCK_MODE=false` and real OpenAI key is set
- [ ] `CLIENT_URL` in Railway matches your Vercel domain exactly
- [ ] `VITE_API_BASE_URL` in Vercel matches your Railway URL exactly
- [ ] Seed script has been run and admin password changed
- [ ] Health check passes: `GET /health` returns `{ status: "ok" }`
- [ ] Test login, problem fetch, and code run from the deployed frontend

---

## Postman / Thunder Client Testing

Import these requests to test the API:

```
Base URL: http://localhost:5000/api  (dev)
         https://your-backend.railway.app/api  (prod)

1. POST /auth/login
   Body: { "email": "admin@codecraft.dev", "password": "Admin@CodeCraft2024" }
   → Copy the accessToken from response

2. GET /problems
   Header: Authorization: Bearer <token>

3. POST /ai/hint
   Header: Authorization: Bearer <token>
   Body: { "problemId": "<id>", "code": "// my attempt" }

4. GET /health
   → No auth needed, returns server status
```

---

## License

MIT © 2024 CodeCraft
