from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import build_itinerary

router = APIRouter(prefix="/itinerary", tags=["Itinerary"])

class ItineraryRequest(BaseModel):
    source: str
    destination: str
    start_date: str
    end_date: str
    budget: int
    interests: list

@router.post("/generate-itinerary")
async def generate_itinerary(request: ItineraryRequest):
    try:
        result = await build_itinerary(request)
        return result
    except Exception as e:
        print("ITINERARY ERROR:", e)
        raise HTTPException(status_code=500, detail=f"Error generating itinerary")