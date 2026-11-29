from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime, timezone

from database import Base

# Ordered tier ladder, lowest -> highest.
# Each tier unlocks at a cumulative "power" threshold, where
# power = rank_points + (achievements * ACHIEVEMENT_WEIGHT)
TIER_THRESHOLDS = [
    ("Bronze", 0),
    ("Silver", 500),
    ("Neon", 1500),
    ("Gold", 3000),
    ("Diamond", 6000),
    ("Titanium", 10000),
]
ACHIEVEMENT_WEIGHT = 50  # each achievement counts as 50 power points


def tier_for_power(power: int) -> str:
    current = TIER_THRESHOLDS[0][0]
    for name, threshold in TIER_THRESHOLDS:
        if power >= threshold:
            current = name
        else:
            break
    return current


def next_tier_info(power: int):
    """Returns (next_tier_name, points_needed) or (None, 0) if maxed out."""
    for name, threshold in TIER_THRESHOLDS:
        if power < threshold:
            return name, threshold - power
    return None, 0


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    cards = relationship("Card", back_populates="owner", cascade="all, delete-orphan")


class Card(Base):
    __tablename__ = "cards"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    tagline = Column(String, default="")
    avatar_seed = Column(String, default="")  # used to deterministically generate avatar art
    rank_points = Column(Integer, default=0)
    achievements = Column(Integer, default=0)
    tier = Column(String, default="Bronze")
    owner_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    owner = relationship("User", back_populates="cards")

    def power(self) -> int:
        return self.rank_points + self.achievements * ACHIEVEMENT_WEIGHT

    def refresh_tier(self):
        self.tier = tier_for_power(self.power())
