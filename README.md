# NutriPlan — Smart Diet Guide App

A full-stack (MERN) final-year project: a personalized diet guide app that
calculates your metabolic targets using real formulas (Mifflin-St Jeor BMR,
TDEE, BMI) and generates a day's — or a full week's — meal plan matched to
your calories, macros, dietary preference (vegetarian / vegan / keto /
high-protein / low-carb), and allergies. Includes water tracking, streak
achievements, favorites, dark mode, and PDF export.

**Stack:** React (frontend) · Node.js + Express (backend) · MongoDB + Mongoose · JWT auth

## Features

- 🧭 **Smart targets** — real BMR/TDEE calculation + visual BMI gauge
- 🥗 **Diet-aware meal engine** — filters by dietary preference & allergies
- 📅 **Weekly meal plans** — a full varied 7-day plan in one click, tabbed by day
- 💧 **Water tracker** — quick-add buttons with an animated fill visual
- 🔥 **Streaks & achievements** — logging streaks, unlockable badges, weight-goal progress
- ★ **Favorites & food detail modal** — save foods, view full macro breakdowns
- 📈 **Progress trend chart** — custom SVG weight trend line, no chart library needed
- 🌙 **Light / dark mode** — instant theme toggle, persisted per user
- 📄 **PDF export** — download any day's meal plan as a clean, print-ready PDF
- 🔔 **Toast notifications** — real-time feedback on every action
- 👤 **Editable profile** — update your stats any time and regenerate your plan

---

## 1. Project structure

```
diet-guide-app/
├── backend/                 # Express API + MongoDB
│   ├── config/db.js         # Mongo connection
│   ├── models/               # User, Food, DietPlan, WeeklyPlan, Progress
│   ├── middleware/           # JWT auth, error handler
│   ├── controllers/          # Route logic (auth, user, food, diet, progress)
│   ├── routes/                # Express routers
│   ├── utils/dietEngine.js   # ⭐ the "smart" calculation + meal-builder + streak engine
│   ├── seed/seedFoods.js     # Seeds ~33 foods (with descriptions) into the database
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/                 # React app (Create React App style)
│   ├── public/index.html
│   ├── src/
│   │   ├── api/axios.js       # Axios instance with JWT interceptor
│   │   ├── context/            # Auth, Theme (dark mode), Toast notifications
│   │   ├── components/        # Navbar, PlateChart, BMIGauge, WaterTracker,
│   │   │                        # Achievements, FoodCard, FoodDetailModal, ProtectedRoute
│   │   ├── pages/              # Landing, Login, Register, Onboarding,
│   │   │                        # Dashboard, DietPlan, WeeklyPlan, FoodLibrary,
│   │   │                        # Progress, EditProfile
│   │   ├── styles/             # Per-page/component CSS
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css           # Design tokens (colors, type, spacing, dark mode)
│   ├── package.json
│   └── .env.example
│
└── README.md (this file)
```

---

## 2. Prerequisites

- **Node.js** v18+ and npm — https://nodejs.org
- **MongoDB** running locally, OR a free cluster on **MongoDB Atlas**
  (https://www.mongodb.com/cloud/atlas — recommended if you don't want to
  install MongoDB locally).

---

## 3. Backend setup

```bash
cd backend
npm install

# Create your .env from the example
cp .env.example .env      # on Windows: copy .env.example .env
```

Open `.env` and set:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dietguide
JWT_SECRET=some_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

If you're using MongoDB Atlas, replace `MONGO_URI` with the connection
string from your cluster (Database → Connect → Drivers).

**Seed the food database** (required — the meal engine reads from this):

```bash
npm run seed
```

**Start the backend:**

```bash
npm run dev      # with nodemon (auto-restart)
# or
npm start
```

The API will run at `http://localhost:5000`. Test it: open
`http://localhost:5000/api/health` in your browser — you should see
`{"status":"ok", ...}`.

---

## 4. Frontend setup

Open a **second terminal**:

```bash
cd frontend
npm install

cp .env.example .env
```

`.env` should contain:

```
REACT_APP_API_URL=http://localhost:5000/api
```

**Start the frontend:**

```bash
npm start
```

This opens `http://localhost:3000` in your browser.

---

## 5. Using the app

1. **Register** an account.
2. Complete **Onboarding** (age, gender, height, weight, activity level,
   goal, dietary preference, allergies).
3. Land on the **Dashboard** -> click **"Generate my plan"**. This calls
   the smart diet engine on the backend, which:
   - Calculates your **BMR** (Mifflin-St Jeor equation)
   - Calculates your **TDEE** (BMR x activity multiplier)
   - Adjusts calories for your goal (deficit for weight loss, surplus for
     muscle/weight gain)
   - Computes a **macro split** (protein/carbs/fat) tuned to your goal
   - Filters the food catalog by your dietary preference and allergies
   - Greedily builds breakfast/lunch/dinner/snack to hit your calorie
     budget, favoring protein-dense foods
4. Your dashboard now shows a **BMI gauge**, **macro plate**, **water
   tracker** (tap +0.25L / +0.5L / +1L to log intake), and **achievements**
   (streaks + badges).
5. View the full **Diet Plan** page for a meal-by-meal breakdown, or click
   **"Download as PDF"** for a print-ready copy.
6. Head to **Weekly Plan** and click **"Generate weekly plan"** for a full
   varied 7-day plan, browsable by day tabs.
7. Browse the **Food Library** with search and category filters -- tap the
   star on any food to favorite it, or tap a card to see its full macro
   breakdown in a detail modal.
8. Log entries on the **Progress** page and watch your weight trend chart.
9. Edit your stats any time from **Profile**, then regenerate your plan.
10. Toggle **light/dark mode** from the moon/sun icon in the navbar.

---

## 6. API reference (quick)

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST   | /api/auth/register | No | Create account |
| POST   | /api/auth/login | No | Log in, returns JWT |
| GET    | /api/auth/me | Yes | Current user |
| PUT    | /api/users/profile | Yes | Save/edit onboarding profile |
| GET    | /api/users/favorites | Yes | List favorited foods |
| POST   | /api/users/favorites/:foodId | Yes | Toggle a food as favorite |
| GET    | /api/foods | Yes | List foods (filters: category, tag, search) |
| POST   | /api/diet/generate | Yes | Runs the smart engine, saves a daily plan |
| GET    | /api/diet/latest | Yes | Fetch most recent daily plan |
| GET    | /api/diet/history | Yes | Last 20 daily plans |
| POST   | /api/diet/generate-week | Yes | Generates a full varied 7-day plan |
| GET    | /api/diet/week/latest | Yes | Fetch most recent weekly plan |
| POST   | /api/progress | Yes | Log a weight/calorie entry |
| GET    | /api/progress | Yes | List entries |
| DELETE | /api/progress/:id | Yes | Delete an entry |
| PATCH  | /api/progress/water | Yes | Quick-add today's water intake |
| GET    | /api/progress/today | Yes | Fetch today's entry (used by water tracker) |
| GET    | /api/progress/stats | Yes | Streaks, badges data, weight-goal progress |

---

## 7. Ideas for extending this for your report / viva

- Swap the greedy meal-builder in `dietEngine.js` for a proper knapsack
  optimization to hit calorie targets more precisely.
- Add a recommendation model that learns from which foods users log most.
- Add an admin panel to manage the food catalog from the UI instead of
  the seed script.
- Add email verification / password reset with nodemailer.

---

## 8. Deploying — single service (recommended)

This project is set up so the Express backend can **serve the built React
frontend directly**, meaning the whole app deploys as one service on one
URL (simpler than running two separate services, and works well for a
final-year project demo).

### How it works

- `npm run build` (root `package.json`) installs both `backend/` and
  `frontend/` dependencies and builds the React app into `frontend/build`.
- When `NODE_ENV=production`, `backend/server.js` serves that build folder
  as static files and routes any non-`/api` request to `index.html`, so
  React Router still works.
- The frontend's Axios client (`src/api/axios.js`) automatically uses a
  relative `/api` path in production — no separate frontend URL needed.

### Deploy on Render (free tier)

1. Push this project to GitHub (see the earlier steps in this conversation
   if you haven't already).
2. Create a free **MongoDB Atlas** cluster (render.com can't reach a
   `localhost` database) and copy its connection string.
3. Go to **render.com → New → Web Service** → connect your GitHub repo.
4. Configure it as:
   - **Root Directory:** leave blank (repo root)
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Environment variables:**
     ```
     NODE_ENV=production
     MONGO_URI=<your Atlas connection string>
     JWT_SECRET=<a long random string>
     JWT_EXPIRES_IN=7d
     ```
     (`CLIENT_URL` and `PORT` aren't needed — same-origin means CORS is a
     non-issue, and Render sets `PORT` automatically.)
5. Click **Create Web Service**. Render will build and deploy — you'll get
   one URL like `https://nutriplan.onrender.com` serving both the app and
   the API.
6. Seed the database once, from your own machine, pointing at the Atlas
   cluster:
   ```bash
   cd backend
   MONGO_URI="<your Atlas connection string>" npm run seed
   ```

### Deploying frontend and backend separately instead

If you'd rather run them as two services (e.g. frontend on Vercel, backend
on Render), that also works — just set `REACT_APP_API_URL` on the frontend
build to your backend's full URL (e.g.
`https://nutriplan-backend.onrender.com/api`), and set `CLIENT_URL` on the
backend to your frontend's URL so CORS allows it.

---

## 9. Troubleshooting

- **"No foods found in the database"** → run `npm run seed` inside `backend/`.
- **CORS errors** → make sure `CLIENT_URL` in backend `.env` matches the
  URL your frontend actually runs on.
- **401 errors on every request** → your JWT may have expired; log out
  and log back in.
- **Mongo connection refused** → make sure MongoDB is running locally
  (`mongod`) or that your Atlas connection string is correct and your IP
  is whitelisted.
