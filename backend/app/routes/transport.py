from fastapi import APIRouter, Query
from app.services.transport_service import fetch_transport

router = APIRouter(prefix="/transport", tags=["Transport"])

@router.get("/{city}")
def get_transport(city: str,
                  user_lat: float = Query(...),
                  user_lon: float = Query(...)):
    return {"transport": fetch_transport(city, user_lat, user_lon)}
