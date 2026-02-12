from app.models import Notification
from datetime import datetime, timedelta
import requests

GEOAPIFY_KEY = "35bed99357854900aafdba5e16d156ef"

def create_notification(db, user_id, title, message, type="system"):
    notification = Notification(
        user_id=user_id,
        title=title,
        message=message,
        type=type,
        is_read=False,
        created_at=datetime.utcnow()
    )
    db.add(notification)
    db.commit()
    db.refresh(notification)
    return notification


# 🌦 WEATHER ALERT
def weather_notification(user_id, lat, lon, db):
    url = "https://api.geoapify.com/v1/weather"
    params = {"lat": lat, "lon": lon, "apiKey": GEOAPIFY_KEY}
    res = requests.get(url, params=params).json()

    weather = res.get("current", {})
    rain = weather.get("precipitation", 0)

    if rain > 0:
        create_notification(
            db,
            user_id,
            "🌧 Weather Alert",
            "Rain expected today at your destination.",
            "weather"
        )


# 🧳 UPCOMING TRIP
def trip_reminder(trip, db):
    today = datetime.today().date()
    if trip.start_date == today + timedelta(days=1):
        create_notification(
            db,
            trip.user_id,
            "🧳 Trip Reminder",
            f"Your trip to {trip.destination} starts tomorrow!",
            "trip"
        )


# 💸 BUDGET ALERT
def budget_alert(trip, db):
    if trip.spent > trip.budget:
        create_notification(
            db,
            trip.user_id,
            "💸 Budget Exceeded",
            "Your expenses exceeded the planned budget.",
            "budget"
        )
