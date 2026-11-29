from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional


# ---- Auth ----
class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=20)
    email: EmailStr
    password: str = Field(min_length=6)


class UserLogin(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    email: EmailStr
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ---- Cards ----
class CardCreate(BaseModel):
    name: str = Field(min_length=2, max_length=24)
    tagline: Optional[str] = Field(default="", max_length=60)
    avatar_seed: Optional[str] = ""


class CardProgress(BaseModel):
    """Payload for logging a match result / achievement that grows the card."""
    rank_points_delta: int = Field(default=0, ge=0, le=5000)
    achievements_delta: int = Field(default=0, ge=0, le=50)


class CardOut(BaseModel):
    id: int
    name: str
    tagline: str
    avatar_seed: str
    rank_points: int
    achievements: int
    tier: str
    power: int
    next_tier: Optional[str] = None
    points_to_next_tier: int = 0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
