from fastapi import APIRouter, Query
from app.services.restaurant_service import get_restaurants_by_city

router = APIRouter(prefix="/restaurants", tags=["Restaurants"])


@router.get("/{city}")
def restaurants(city: str,
                user_lat: float | None = Query(None),
                user_lon: float | None = Query(None)):
    result = get_restaurants_by_city(city, user_lat, user_lon)
    return {"restaurants": result}
