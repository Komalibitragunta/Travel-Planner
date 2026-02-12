from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import FavoriteHotel

router = APIRouter(prefix="/favorites", tags=["Favorite Hotels"])

# ----------------------------------------------------
#  SAVE FAVORITE HOTEL
# ----------------------------------------------------
@router.post("/save")
def save_favorite_hotel(data: dict, db: Session = Depends(get_db)):

    new_fav = FavoriteHotel(
        user_id=data["user_id"],
        name=data["name"],
        address=data["address"],
        rating=data.get("rating", 0),
        price=data.get("price", None),
        distance=data.get("distance", 0),
        lat=data.get("lat"),
        lon=data.get("lon"),
        website=data.get("website"),
        image=data.get("image"),
    )

    db.add(new_fav)
    db.commit()
    db.refresh(new_fav)

    return {"message": "Hotel added to favorites", "favorite_id": new_fav.id}


# ----------------------------------------------------
#  GET FAVORITES BY USER
# ----------------------------------------------------
@router.get("/{user_id}")
def get_favorites(user_id: str, db: Session = Depends(get_db)):

    favs = (
        db.query(FavoriteHotel)
        .filter(FavoriteHotel.user_id == user_id)
        .all()
    )

    return {"favorites": favs}
