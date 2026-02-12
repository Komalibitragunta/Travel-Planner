from datetime import datetime, timedelta
from app.services.attraction_service import geocode_city, fetch_attractions
import random


async def build_itinerary(data):

    destination = data.destination
    interests = data.interests
    budget = data.budget

    # Step 1 → Geocode
    coords = geocode_city(destination)
    if not coords:
        return {"error": "Invalid city"}

    lat, lon = coords

    # Step 2 → Fetch attractions
    places = fetch_attractions(lat, lon, interests)
    if not places:
        return {"error": "No attractions found"}

    # Step 3 → Calculate days
    start = datetime.strptime(data.start_date, "%Y-%m-%d")
    end = datetime.strptime(data.end_date, "%Y-%m-%d")
    total_days = max(1, (end - start).days + 1)

    # Chunk attractions
    per_day = min(5, max(2, len(places) // total_days))
    daily_chunks = [places[i:i + per_day] for i in range(0, len(places), per_day)]
    daily_chunks = daily_chunks[:total_days]

    # Restaurants (Geoapify category)
    restaurants = fetch_attractions(lat, lon, ["food"])
    hotels = fetch_attractions(lat, lon, ["hotel"])[:4]  # any nearby hotels landmark based

    final = {
        "destination": destination,
        "start_date": data.start_date,
        "end_date": data.end_date,
        "total_days": total_days,
        "itinerary": [],
        "hotels": hotels,
    }

    # ——————————————————————————————
    # NATURAL LANGUAGE TEMPLATES
    # ——————————————————————————————

    morning_times = ["8:30 AM", "9:00 AM", "9:30 AM"]
    lunch_times = ["1:00 PM", "1:30 PM", "2:00 PM"]
    evening_times = ["4:00 PM", "4:30 PM", "5:00 PM"]
    dinner_times = ["7:00 PM", "7:30 PM", "8:00 PM"]

    for day_index, spots in enumerate(daily_chunks, start=1):

        day_plan = {
            "day": day_index,
            "title": f"Day {day_index}: {destination} Exploration",
            "schedule": []
        }

        # Morning attraction
        if len(spots) >= 1:
            s = spots[0]
            day_plan["schedule"].append({
                "time": random.choice(morning_times),
                "activity": f"Start your day at **{s['name']}**, located {s['distance_km']} km away. It's a must-visit attraction offering a great beginning."
            })

        # Second attraction
        if len(spots) >= 2:
            s = spots[1]
            day_plan["schedule"].append({
                "time": "11:00 AM",
                "activity": f"Continue to **{s['name']}** for sightseeing and photography."
            })

        # Lunch break
        if restaurants:
            r = random.choice(restaurants)
            day_plan["schedule"].append({
                "time": random.choice(lunch_times),
                "activity": f"Lunch at **{r['name']}**, a popular spot in the area. Try local specialities if available."
            })

        # Afternoon attraction
        if len(spots) >= 3:
            s = spots[2]
            day_plan["schedule"].append({
                "time": random.choice(evening_times),
                "activity": f"Visit **{s['name']}** and enjoy a relaxing walk or exploration."
            })

        # Evening attraction
        if len(spots) >= 4:
            s = spots[3]
            day_plan["schedule"].append({
                "time": "6:00 PM",
                "activity": f"End your day at **{s['name']}** before dinner."
            })

        # Dinner
        if restaurants:
            r = random.choice(restaurants)
            day_plan["schedule"].append({
                "time": random.choice(dinner_times),
                "activity": f"Dinner at **{r['name']}** to end your day with a great meal."
            })

        final["itinerary"].append(day_plan)

    return final
