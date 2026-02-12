import requests
import math

API_KEY = "35bed99357854900aafdba5e16d156ef"

# ============================================================
# DISTANCE CALCULATOR
# ============================================================
def distance_km(lat1, lon1, lat2, lon2):
    R = 6371  # Earth radius (km)
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(dlon / 2) ** 2
    )
    return round(R * (2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))), 2)


# ============================================================
# RESTAURANT TYPE DETECTION
# ============================================================
def detect_restaurant_type(name, cuisines, categories):
    name = (name or "").lower()
    cuisines = [c.lower() for c in cuisines] if cuisines else []
    categories = [c.lower() for c in categories] if categories else []

    veg_keywords = ["veg", "pure veg", "jain"]
    nonveg_keywords = ["chicken", "biryani", "mutton", "fish", "shawarma"]
    cafe_keywords = ["cafe", "coffee"]
    fastfood_keywords = ["pizza", "burger", "fries", "fastfood"]
    chinese_keywords = ["chinese", "noodles", "manchurian"]
    icecream_keywords = ["ice cream", "gelato", "kulfi"]
    bakery_keywords = ["bakery", "cake", "pastry"]
    tea_keywords = ["tea", "chai"]
    juice_keywords = ["juice", "shake", "milkshake"]

    # Check keywords in name
    if any(k in name for k in veg_keywords):
        return "veg"
    if any(k in name for k in nonveg_keywords):
        return "non-veg"
    if any(k in name for k in cafe_keywords):
        return "cafe"
    if any(k in name for k in fastfood_keywords):
        return "fast food"
    if any(k in name for k in chinese_keywords):
        return "chinese"
    if any(k in name for k in icecream_keywords):
        return "ice cream"
    if any(k in name for k in bakery_keywords):
        return "bakery"
    if any(k in name for k in tea_keywords):
        return "tea shop"
    if any(k in name for k in juice_keywords):
        return "juice shop"

    return "mixed"


# ============================================================
# FALLBACK IMAGES
# ============================================================
def get_image_for_type(r_type):
    fallback_images = {
        "veg": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
        "non-veg": "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg",
        "fast food": "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
        "cafe": "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg",
        "ice cream": "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
        "bakery": "https://images.pexels.com/photos/580613/pexels-photo-580613.jpeg",
        "chinese": "https://images.pexels.com/photos/358242/pexels-photo-358242.jpeg",
        "juice shop": "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg",
        "tea shop": "https://images.pexels.com/photos/237716/pexels-photo-237716.jpeg",
        "mixed": "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
    }
    return fallback_images.get(r_type, fallback_images["mixed"])


# ============================================================
# FETCH RESTAURANTS FOR A CITY + USER DISTANCE
# ============================================================
def get_restaurants_by_city(city: str, user_lat: float, user_lon: float):

    # 1️⃣ Get destination coordinates
    geo_url = f"https://api.geoapify.com/v1/geocode/search?text={city}&apiKey={API_KEY}"
    g = requests.get(geo_url).json()

    if not g["features"]:
        return []

    dest_lat = g["features"][0]["properties"]["lat"]
    dest_lon = g["features"][0]["properties"]["lon"]

    # 2️⃣ Fetch restaurants within 6 km radius
    places_url = (
        f"https://api.geoapify.com/v2/places?"
        f"categories=catering.restaurant&"
        f"filter=circle:{dest_lon},{dest_lat},6000&"
        f"limit=50&"
        f"apiKey={API_KEY}"
    )

    data = requests.get(places_url).json()
    restaurants = []

    # 3️⃣ Loop through each restaurant
    for f in data.get("features", []):
        p = f["properties"]

        name = p.get("name")
        if not name:
            continue

        r_lat = p.get("lat")
        r_lon = p.get("lon")

        cuisines = p.get("cuisine", [])
        categories = p.get("categories", [])
        opening_hours = p.get("opening_hours")
        phone = p.get("contact", {}).get("phone")
        website = p.get("website")

        # Detect restaurant type
        r_type = detect_restaurant_type(name, cuisines, categories)

        # Price estimation using rank score
        rank_score = p.get("rank", 60)
        if rank_score > 90:
            price_estimate = "₹₹ Premium"
        elif rank_score > 75:
            price_estimate = "₹₹ Moderate"
        else:
            price_estimate = "₹ Budget"

        # Distance from user's live location
        distance = distance_km(user_lat, user_lon, r_lat, r_lon)

        # Add restaurant entry
        restaurants.append({
            "name": name,
            "area": p.get("suburb") or p.get("city") or city,

            # Full accurate address
            "address": p.get("formatted")
                or p.get("address_line2")
                or p.get("address_line1")
                or "Address not available",

            "type": r_type,
            "rating": round(rank_score / 20, 1),     # Convert rank → rating (0–5)
            "distance": distance,
            "cuisines": cuisines,
            "opening_hours": opening_hours or "Not available",
            "phone": phone,
            "website": website,
            "price": price_estimate,
            "image": get_image_for_type(r_type),
        })

    return restaurants
