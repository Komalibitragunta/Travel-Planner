import random

def get_weather(city):
    # Fake weather for demo; replace with real API later
    conditions = ["Sunny", "Cloudy", "Rainy", "Windy", "Hot", "Humid"]
    return {
        "condition": random.choice(conditions),
        "temp": random.randint(20, 35)
    }
