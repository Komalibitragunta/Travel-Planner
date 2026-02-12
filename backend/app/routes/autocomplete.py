from fastapi import APIRouter, HTTPException
import os, requests

router = APIRouter()

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

@router.get("/autocomplete")
def autocomplete(query: str):
    url = f"https://maps.googleapis.com/maps/api/place/autocomplete/json?input={query}&key={GOOGLE_API_KEY}"

    r = requests.get(url).json()

    if "predictions" not in r:
        raise HTTPException(status_code=500, detail="Google API error")

    suggestions = [p["description"] for p in r["predictions"]]
    return {"suggestions": suggestions}
