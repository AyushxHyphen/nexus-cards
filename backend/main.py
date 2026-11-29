from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers import auth, cards

# Create tables on startup (fine for SQLite/dev; use Alembic migrations in prod)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="NEXUS Card API",
    description="Backend for the futuristic gaming-rank card app.",
    version="1.0.0",
)

# Allow the Vite dev server (and any origin in dev) to call the API.
# Lock this down to your real frontend domain in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(cards.router)


@app.get("/api/health")
def health():
    return {"status": "online"}
