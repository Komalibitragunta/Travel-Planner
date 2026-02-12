import requests
import math

API_KEY = "35bed99357854900aafdba5e16d156ef"


def geocode_city(city):
    """Convert city → lat/lon"""
    url = f"https://api.geoapify.com/v1/geocode/search?text={city}&apiKey={API_KEY}"
    r = requests.get(url).json()

    if not r.get("features"):
        return None

    props = r["features"][0]["properties"]
    return props["lat"], props["lon"]


def fetch_attractions(lat, lon, interests):
    """Fetch attractions using Geoapify Places API with correct category logic."""

    # Correct Geoapify categories
    categories = {
        "historic": "tourism.attraction",
        "history": "tourism.attraction",
        "heritage": "heritage.site",
        "temple": "religion.temple",
        "mosque": "religion.mosque",
        "church": "religion.church",
        "religious": "religion.place_of_worship",

        "nature": "natural",
        "nature spots": "natural",
        "park": "entertainment.park",
        "national park": "national_park",

        "food": "catering.restaurant",
        "restaurants": "catering.restaurant",
        "food places": "catering.restaurant",

        "shopping": "commercial.shopping_mall",
        "shopping mall": "commercial.shopping_mall",

        "kids": "entertainment.zoo",
        "zoo": "entertainment.zoo",

        "adventure": "entertainment.theme_park",
        "amusement": "entertainment.theme_park",

        "tourist": "tourism.attraction",
        "tourist places": "tourism.attraction",

        "hotel": "accommodation.hotel",
    }

    # Default interests
    if not interests:
        interests = ["tourist places"]

    # Clean & map interests
    category_list = []
    for i in interests:
        i = i.lower().strip()
        category_list.append(categories.get(i, "tourism.attraction"))

    # Correct Geoapify OR syntax → comma (not pipe)
    category_string = ",".join(category_list)

    url = (
        f"https://api.geoapify.com/v2/places?"
        f"categories={category_string}&"
        f"filter=circle:{lon},{lat},50000&"
        f"limit=50&"
        f"bias=proximity:{lon},{lat}&"
        f"apiKey={API_KEY}"
    )

    print("DEBUG URL:", url)

    # Fetch data
    data = requests.get(url).json()
    features = data.get("features", [])

    if not features:
        return []

    results = []

    def dist(a, b, c, d):
        R = 6371
        dlat = math.radians(c - a)
        dlon = math.radians(d - b)
        x = (
            math.sin(dlat / 2) ** 2
            + math.cos(math.radians(a)) * math.cos(math.radians(c))
            * math.sin(dlon / 2) ** 2
        )
        return round(R * (2 * math.atan2(math.sqrt(x), math.sqrt(1 - x))), 2)

    for f in features:
        p = f["properties"]
        results.append({
            "name": p.get("name", "Unknown Place"),
            "lat": p.get("lat"),
            "lon": p.get("lon"),
            "address": p.get("formatted"),
            "distance_km": dist(lat, lon, p.get("lat"), p.get("lon")),
        })

    return results
