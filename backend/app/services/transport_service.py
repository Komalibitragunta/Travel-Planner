import requests
import math

API_KEY = "35bed99357854900aafdba5e16d156ef"

def distance_km(lat1, lon1, lat2, lon2):
    R = 6371
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat/2)**2 +
        math.cos(math.radians(lat1)) *
        math.cos(math.radians(lat2)) *
        math.sin(dlon/2)**2
    )
    return round(R * (2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))), 2)


def fetch_transport(city, user_lat, user_lon):
    # 1️⃣ City → lat/lon
    geo_url = f"https://api.geoapify.com/v1/geocode/search?text={city}&apiKey={API_KEY}"
    geo = requests.get(geo_url).json()

    if not geo.get("features"):
        return []

    lat = geo["features"][0]["properties"]["lat"]
    lon = geo["features"][0]["properties"]["lon"]

    # 2️⃣ Transport categories (VALID ones only)
    categories = (
        "public_transport.bus,"
        "public_transport.subway,"
        "railway.train,"
        "service.taxi,"
        "rental.car,"
        "rental.bicycle,"
        "airport"
    )

    url = (
        f"https://api.geoapify.com/v2/places?"
        f"categories={categories}&"
        f"filter=circle:{lon},{lat},15000&"
        f"limit=50&apiKey={API_KEY}"
    )

    print("TRANSPORT URL:", url)

    data = requests.get(url).json()
    features = data.get("features", [])

    transport = []

    for f in features:
        p = f["properties"]
        cats = p.get("categories", [])

        # ✅ TYPE DETECTION (CRITICAL FIX)
        if "airport" in cats:
            t_type = "airport"
        elif "public_transport.subway" in cats:
            t_type = "metro"
        elif "public_transport.bus" in cats:
            t_type = "bus"
        elif "railway.train" in cats:
            t_type = "train"
        elif "service.taxi" in cats:
            t_type = "taxi"
        elif "rental.car" in cats:
            t_type = "car_rental"
        elif "rental.bicycle" in cats:
            t_type = "bike_rental"
        else:
            continue

        transport.append({
            "name": p.get("name", "Unknown"),
            "type": t_type,
            "address": p.get("formatted"),
            "lat": p.get("lat"),
            "lon": p.get("lon"),
            "distance": distance_km(user_lat, user_lon, p["lat"], p["lon"])
        })

    return transport
