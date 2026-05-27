from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import init_db, ping_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(title="Chat2 API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


async def _health_payload() -> dict:
    db_ok = await ping_db()
    return {
        "status": "ok" if db_ok else "degraded",
        "db": "ok" if db_ok else "error",
        "version": "0.1.0",
    }


@app.get("/health")
async def health_check():
    return await _health_payload()


@app.get("/api/health")
async def api_health_check():
    return await _health_payload()


@app.get("/api/providers")
async def list_providers():
    return {
        "providers": [
            {
                "name": "deepseek",
                "configured": bool(settings.DEEPSEEK_API_KEY),
                "base_url": settings.DEEPSEEK_BASE_URL,
                "models": ["deepseek-v4-flash", "deepseek-v4-pro"],
            }
        ]
    }
