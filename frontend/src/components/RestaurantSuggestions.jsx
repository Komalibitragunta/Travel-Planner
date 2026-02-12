import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function RestaurantSuggestions({ destination }) {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const user_lat = localStorage.getItem("user_lat");
    const user_lon = localStorage.getItem("user_lon");

    api
      .get(`/restaurants/${destination}`, {
        params: { user_lat, user_lon },
      })
      .then((res) => setRestaurants(res.data.restaurants.slice(0, 6))) // top 6
      .catch(() => setRestaurants([]));
  }, [destination]);

  if (restaurants.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl text-white font-semibold mb-3">
        Recommended Restaurants 🍽️
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {restaurants.map((r, i) => (
          <div
            key={i}
            className="bg-white/10 border border-white/20 p-4 rounded-xl text-white"
          >
            <h3 className="text-xl font-bold">{r.name}</h3>
            <p className="text-blue-300">{r.type}</p>
            <p className="text-yellow-300">⭐ {r.rating}</p>
            <p className="text-white/70">{r.address}</p>
            <p className="text-green-300 mt-1">{r.distance} km away</p>
          </div>
        ))}
      </div>
    </div>
  );
}
