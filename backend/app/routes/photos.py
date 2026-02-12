from fastapi import APIRouter
import os

router = APIRouter()
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

@router.get("/photo")
def get_photo(photo_reference: str):
    url = (
        f"https://maps.googleapis.com/maps/api/place/photo"
        f"?maxwidth=400"
        f"&photo_reference={photo_reference}"
        f"&key={GOOGLE_API_KEY}"
    )
    return {"photo_url": url}
