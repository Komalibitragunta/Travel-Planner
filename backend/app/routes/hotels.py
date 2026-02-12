from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import FavoriteHotel
from app.services.hotel_service import fetch_hotels   # your service file
from pydantic import BaseModel

router = APIRouter(prefix="/hotels", tags=["Hotels"])


# ------------------------------------------------------
# FETCH HOTELS USING YOUR hotel_service.py
# ------------------------------------------------------
@router.get("/{city}")
def get_hotels(city: str, user_lat: float = None, user_lon: float = None):
    try:
        hotels = fetch_hotels(city, user_lat, user_lon)
        return hotels
    except Exception as e:
        print("HOTELS ERROR:", e)
        raise HTTPException(status_code=500, detail="Failed to fetch hotels")


# ------------------------------------------------------
# FAVORITE HOTEL REQUEST BODY
# ------------------------------------------------------
class FavoriteRequest(BaseModel):
    user_id: str
    name: str
    address: str
    distance_km: float
    rating: float
    price_per_day: int
    lat: float
    lon: float
    website: str | None = None
    image: str | None = None


# ------------------------------------------------------
# SAVE FAVORITE HOTEL
# ------------------------------------------------------
@router.post("/favorite")
def save_favorite(request: FavoriteRequest, db: Session = Depends(get_db)):
    try:
        fav = FavoriteHotel(
            user_id=request.user_id,
            name=request.name,
            address=request.address,
            distance=request.distance_km,
            rating=request.rating,
            price=request.price_per_day,
            lat=request.lat,
            lon=request.lon,
            website=request.website,
            image=request.image,
        )

        db.add(fav)
        db.commit()

        return {"message": "Hotel saved to favorites"}

    except Exception as e:
        print("FAVORITE SAVE ERROR:", e)
        raise HTTPException(status_code=500, detail="Failed to save favorite hotel")


# ------------------------------------------------------
# GET ALL FAVORITE HOTELS FOR A USER
# ------------------------------------------------------
@router.get("/favorites/{user_id}")
def get_favorites(user_id: str, db: Session = Depends(get_db)):
    try:
        data = db.query(FavoriteHotel).filter(FavoriteHotel.user_id == user_id).all()

        result = [
            {
                "id": f.id,
                "name": f.name,
                "address": f.address,
                "rating": f.rating,
                "price": f.price,
                "lat": f.lat,
                "lon": f.lon,
                "distance": f.distance,
                "image": f.image,
                "website": f.website,
            }
            for f in data
        ]

        return {"favorites": result}

    except Exception as e:
        print("FAVORITES FETCH ERROR:", e)
        raise HTTPException(status_code=500, detail="Failed to load favorite hotels")
