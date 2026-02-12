from app.database import SessionLocal
from app.models import FavoriteHotel

def save_favorite_hotel(data):
    db = SessionLocal()

    hotel = FavoriteHotel(
        user_id=data.user_id,
        name=data.name,
        address=data.address,
        distance=data.distance,
        price=data.price,
        rating=data.rating,
        image=data.image,
        website=data.website,
        latitude=data.latitude,
        longitude=data.longitude
    )

    db.add(hotel)
    db.commit()
    db.refresh(hotel)
    db.close()
    return hotel


def get_favorites(user_id: str):
    db = SessionLocal()
    hotels = db.query(FavoriteHotel).filter(FavoriteHotel.user_id == user_id).all()
    db.close()
    return hotels


def delete_favorite(hotel_id: int):
    db = SessionLocal()
    hotel = db.query(FavoriteHotel).filter(FavoriteHotel.id == hotel_id).first()
    if hotel:
        db.delete(hotel)
        db.commit()
    db.close()
    return {"deleted": True}
