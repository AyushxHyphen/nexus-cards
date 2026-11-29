from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc

import models
import schemas
from database import get_db
from auth import get_current_user
from models import next_tier_info

router = APIRouter(prefix="/api/cards", tags=["cards"])


def _to_card_out(card: models.Card) -> schemas.CardOut:
    power = card.power()
    next_tier, points_needed = next_tier_info(power)
    return schemas.CardOut(
        id=card.id,
        name=card.name,
        tagline=card.tagline or "",
        avatar_seed=card.avatar_seed or "",
        rank_points=card.rank_points,
        achievements=card.achievements,
        tier=card.tier,
        power=power,
        next_tier=next_tier,
        points_to_next_tier=points_needed,
        created_at=card.created_at,
        updated_at=card.updated_at,
    )


@router.get("/me", response_model=schemas.CardOut)
def get_my_card(
    current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)
):
    card = db.query(models.Card).filter(models.Card.owner_id == current_user.id).first()
    if not card:
        raise HTTPException(status_code=404, detail="No card yet — create one first")
    return _to_card_out(card)


@router.post("/me", response_model=schemas.CardOut, status_code=status.HTTP_201_CREATED)
def create_my_card(
    payload: schemas.CardCreate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    existing = db.query(models.Card).filter(models.Card.owner_id == current_user.id).first()
    if existing:
        raise HTTPException(
            status_code=400, detail="You already have a card. Delete it to create a new one."
        )

    card = models.Card(
        name=payload.name,
        tagline=payload.tagline or "",
        avatar_seed=payload.avatar_seed or payload.name,
        owner_id=current_user.id,
        rank_points=0,
        achievements=0,
        tier="Bronze",
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return _to_card_out(card)


@router.patch("/me", response_model=schemas.CardOut)
def rename_my_card(
    payload: schemas.CardCreate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    card = db.query(models.Card).filter(models.Card.owner_id == current_user.id).first()
    if not card:
        raise HTTPException(status_code=404, detail="No card yet — create one first")

    card.name = payload.name
    card.tagline = payload.tagline or ""
    if payload.avatar_seed:
        card.avatar_seed = payload.avatar_seed
    db.commit()
    db.refresh(card)
    return _to_card_out(card)


@router.post("/me/progress", response_model=schemas.CardOut)
def add_progress(
    payload: schemas.CardProgress,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Simulates logging a match result / unlocking achievements.
    Recomputes power and levels the card's tier up automatically."""
    card = db.query(models.Card).filter(models.Card.owner_id == current_user.id).first()
    if not card:
        raise HTTPException(status_code=404, detail="No card yet — create one first")

    card.rank_points += payload.rank_points_delta
    card.achievements += payload.achievements_delta
    card.refresh_tier()
    db.commit()
    db.refresh(card)
    return _to_card_out(card)


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_my_card(
    current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)
):
    card = db.query(models.Card).filter(models.Card.owner_id == current_user.id).first()
    if not card:
        raise HTTPException(status_code=404, detail="No card yet")
    db.delete(card)
    db.commit()
    return None


@router.get("/leaderboard", response_model=list[schemas.CardOut])
def leaderboard(db: Session = Depends(get_db), limit: int = 20):
    cards = db.query(models.Card).all()
    ranked = sorted(cards, key=lambda c: c.power(), reverse=True)[:limit]
    return [_to_card_out(c) for c in ranked]
