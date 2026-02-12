import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";

export default function FavoriteHotels() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const user_id = localStorage.getItem("user_id");
    const res = await api.get(`/favorites/${user_id}`);
    setHotels(res.data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-blue-900 to-indigo-900">
      <Navbar />

      <div className="pt-28 px-6 max-w-6xl mx-auto text-white">

        <h1 className="text-4xl font-bold mb-10">Favourite Hotels</h1>

        {hotels.length === 0 && (
          <p className="text-white/70">No favourites saved.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hotels.map((h, i) => (
            <div key={i} className="bg-white/10 p-5 rounded-xl border border-white/20">

              <img src={h.image} className="w-full h-44 rounded-lg mb-3" />

              <h3 className="text-xl font-semibold">{h.name}</h3>
              <p className="text-white/60 mb-2">{h.address}</p>

              <p className="text-yellow-300">⭐ {h.rating || "No Rating"}</p>
              <p className="text-green-400">₹{h.price} / night</p>

              <a
                href={`https://www.google.com/maps?q=${h.lat},${h.lon}`}
                target="_blank"
                className="block mt-3 bg-green-600 px-4 py-2 rounded-lg text-center"
              >
                Map
              </a>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
