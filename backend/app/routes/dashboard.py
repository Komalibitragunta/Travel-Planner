from fastapi import APIRouter
from app.database import SessionLocal
from app.models import Trip

router = APIRouter(prefix="/trips", tags=["Trips"])

@router.post("/create")
def create_trip(data: dict):
    db = SessionLocal()

    new_trip = Trip(
        id=None,
        destination=data["destination"],
        start_date=data["start_date"],
        end_date=data["end_date"],
        budget=data["budget"],
        itinerary=data["itinerary"],
    )

    db.add(new_trip)
    db.commit()
    db.refresh(new_trip)
    db.close()

    return {"message": "Trip saved", "trip_id": new_trip.id}
