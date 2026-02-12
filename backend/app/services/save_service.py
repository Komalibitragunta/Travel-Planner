from app.database import SessionLocal
from app.models import Trip


def save_trip(data, itinerary):
    """
    Save itinerary into DB using Trip model.
    Matches Trip schema exactly.
    """

    db = SessionLocal()

    try:
        trip = Trip(
            destination=data.destination,
            start_date=data.start_date,
            end_date=data.end_date,
            budget=data.budget,
            itinerary=itinerary   # JSON field accepts list(dict)
        )

        db.add(trip)
        db.commit()
        db.refresh(trip)

        print(f"TRIP SAVED SUCCESSFULLY → Trip ID: {trip.id}")
        return trip.id

    except Exception as e:
        db.rollback()
        print("❌ ERROR SAVING TRIP:", e)
        return None

    finally:
        db.close()
