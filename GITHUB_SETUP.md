# CodeCraft — GitHub Setup Instructions

## What's in the ZIP

```
codecraft/
├── server/
│   ├── .env                ← dev defaults (AI_MOCK_MODE=true, local MongoDB)
│   ├── .env.example        ← template with all variable descriptions
│   └── ... all server files
├── client/
│   ├── .env                ← dev defaults (points to localhost:5000)
│   ├── .env.example        ← template
│   └── ... all client files
├── .gitignore              ← .env files are excluded from git
├── package.json
└── README.md
```

> The `.env` files are included in this ZIP for local dev convenience.
> They will NOT be pushed to GitHub because `.gitignore` excludes them.

---

## Step 1 — Extract and open in VS Code

Extract the ZIP anywhere on your machine, then open the folder:

```bash
cd codecraft
code .
```

---

## Step 2 — Install dependencies

```bash
npm run install:all
```

This installs packages for root + server + client in one shot.

---

## Step 3 — Fill in your real API keys

Open `server/.env` and replace these two placeholder values:

```env
OPENAI_API_KEY=sk-your-real-key-here      # from platform.openai.com
JUDGE0_API_KEY=your-real-key-here         # from rapidapi.com/judge0-official
```

Leave `AI_MOCK_MODE=true` if you don't have OpenAI yet — the app works without it.
Leave `MONGODB_URI` as-is if you have MongoDB installed locally.

---

## Step 4 — Run locally

```bash
npm run dev
```

- Frontend → http://localhost:5173  
- Backend  → http://localhost:5000  
- Health   → http://localhost:5000/health

---

## Step 5 — Push to GitHub

### 5a. Create repo on GitHub

1. Go to **github.com/new**
2. Repository name: `codecraft`
3. Visibility: **Private**
4. ⚠️ Do NOT check "Add a README file"
5. Click **Create repository**

### 5b. Initialize and push from your terminal

```bash
# Inside the codecraft folder:
git init
git add .
git commit -m "feat: initial CodeCraft scaffold"
git remote add origin https://github.com/YOUR_USERNAME/codecraft.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### 5c. Confirm .env files are NOT on GitHub

After pushing, open your repo on GitHub and check:
- ✅ You should see: `server/.env.example`
- ❌ You should NOT see: `server/.env` or `client/.env`

If `.env` files appear — stop immediately, delete the repo, and fix `.gitignore` first.

---

## Step 6 — Add environment variables as GitHub Secrets (optional but recommended)

This lets GitHub Actions or teammates access keys without committing them.

1. Go to your repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret** for each:

| Name | Value |
|---|---|
| `JWT_SECRET` | your production JWT secret |
| `JWT_REFRESH_SECRET` | your production refresh secret |
| `OPENAI_API_KEY` | sk-... |
| `JUDGE0_API_KEY` | your RapidAPI key |
| `MONGODB_URI` | your Railway MongoDB URI |

---

## Step 7 — Deploy backend on Railway

1. Go to **railway.app** → New Project → **Deploy from GitHub repo**
2. Select `codecraft` → Railway detects Node.js
3. In service settings → **Root Directory** → type: `server`
4. **Variables** tab → add all keys from `server/.env.example`
   - Get `MONGODB_URI` by adding a MongoDB plugin to the same Railway project
5. **Settings → Deploy**:
   - Build: `npm install`
   - Start: `npm start`
6. Click **Deploy** → copy the generated domain (e.g. `codecraft-api.railway.app`)

---

## Step 8 — Deploy frontend on Vercel

1. Go to **vercel.com/new** → Import from GitHub → select `codecraft`
2. Set **Root Directory** → `client`
3. Framework: **Vite** (auto-detected)
4. Add environment variable:
   - `VITE_API_BASE_URL` = `https://codecraft-api.railway.app/api`
5. Click **Deploy** → copy your Vercel URL

---

## Step 9 — Wire CORS (last step)

Go back to Railway → your backend service → **Variables**:

```env
CLIENT_URL=https://your-app.vercel.app
```

Save → Railway auto-redeploys. Done.

---

## Future pushes (after changes)

```bash
git add .
git commit -m "feat: add auth controllers"
git push
```

Both Railway and Vercel auto-deploy on every push to `main`. ✅

---

## Default admin login

```
URL:      http://localhost:5173  (dev)
Email:    admin@codecraft.dev
Password: Admin@CodeCraft2024
```

Change the password immediately after first login in production.
