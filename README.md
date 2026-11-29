# NEXUS — Gaming Rank Cards

A full-stack app where each player logs in, forges a personal rank card, names it
whatever they like, and watches it level up through six tiers as they log ranked
wins and achievements:

Live website : https://nexus-cards-one.vercel.app

**Bronze → Silver → Neon → Gold → Diamond → Titanium**

- **Backend:** Python + FastAPI, SQLite (via SQLAlchemy), JWT auth, bcrypt password hashing
- **Frontend:** React + Vite + Tailwind CSS, futuristic HUD-style UI with tier-reactive glow/color

---

## 1. Run the backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API comes up at `http://localhost:8000`. Interactive docs (Swagger) are auto-generated
at `http://localhost:8000/docs`. A local `gamecards.db` SQLite file is created automatically
on first run — no separate database setup needed.

## 2. Run the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies any `/api/*` request to the
FastAPI backend on port 8000 (see `vite.config.js`), so you don't need to configure CORS
origins for local dev beyond what's already set up.

## 3. Using the app

1. Register an account.
2. Forge your card — give it any name and an optional tagline.
3. Use the "Log progress" actions on the dashboard to simulate ranked wins and
   achievement unlocks. Your card's **power** (`rank_points + achievements × 50`)
   determines its tier, and the tier updates automatically and instantly.
4. Check the leaderboard to see how your card ranks against everyone else's.

## How tiering works

Tier thresholds live in `backend/models.py`:

| Tier      | Power required |
|-----------|-----------------|
| Bronze    | 0               |
| Silver    | 500             |
| Neon      | 1,500           |
| Gold      | 3,000           |
| Diamond   | 6,000           |
| Titanium  | 10,000          |

Adjust `TIER_THRESHOLDS` and `ACHIEVEMENT_WEIGHT` there to rebalance progression.
In a production build, you'd replace the manual "Log progress" buttons with real
hooks into your game's match-result or achievement-unlock events, calling
`POST /api/cards/me/progress` with the deltas earned.

## Project structure

```
gaming-card-app/
├── backend/
│   ├── main.py            # FastAPI app, CORS, router mounting
│   ├── database.py        # SQLAlchemy engine/session
│   ├── models.py          # User, Card models + tier calculation
│   ├── schemas.py         # Pydantic request/response models
│   ├── auth.py            # JWT + password hashing helpers
│   ├── routers/
│   │   ├── auth.py        # /api/auth/register, /login, /me
│   │   └── cards.py       # /api/cards/* CRUD + progress + leaderboard
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── pages/          # Login, Register, Dashboard, Leaderboard
    │   ├── components/     # GameCard, TierBadge, Navbar, ProtectedRoute
    │   ├── context/        # AuthContext (JWT-based session)
    │   ├── api.js           # Axios instance with auth interceptor
    │   └── App.jsx, main.jsx, index.css
    ├── tailwind.config.js  # tier color tokens, glow shadows, scan animation
    └── package.json
```

## Notes for production

- Move `SECRET_KEY` in `backend/auth.py` into an environment variable.
- Swap the SQLite URL in `backend/database.py` for Postgres/MySQL.
- Lock down `allow_origins` in `backend/main.py` to your real frontend domain.
- Consider rate-limiting `/api/auth/login` and `/api/cards/me/progress` if
  progress is ever submitted directly from an untrusted client.
