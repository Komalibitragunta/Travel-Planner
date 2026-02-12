import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Star, MapPin, Globe } from "lucide-react";

export default function CompareHotels() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("compare_hotels")) || [];
    setHotels(list);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black">
      <Navbar />

      <div className="pt-32 px-6 max-w-6xl mx-auto text-white">

        <h1 className="text-4xl font-bold text-center mb-10">
          Compare Hotels
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {hotels.map((h, i) => (
            <div key={i} className="bg-white/10 p-5 rounded-2xl border border-white/20 shadow-lg">

              <img
                src={h.image}
                alt="hotel"
                className="w-full h-40 object-cover rounded-lg mb-3"
              />

              <h3 className="text-xl font-bold mb-1">{h.name}</h3>

              <p className="text-white/70 text-sm mb-2">{h.address}</p>

              <p className="text-yellow-300 flex items-center gap-1">
                <Star /> {h.rating || "No Rating"}
              </p>

              <p className="text-blue-300 mb-1">
                <MapPin size={16} /> {h.distance} km away
              </p>

              <p className="text-green-400 font-semibold text-lg mb-2">
                ₹{h.price_estimate} / night
              </p>

              {h.website ? (
                <a
                  href={h.website}
                  target="_blank"
                  className="inline-block bg-yellow-500 px-4 py-2 rounded-lg text-black font-semibold mb-2"
                >
                  <Globe size={16} /> Website
                </a>
              ) : (
                <p className="text-gray-400">No Website</p>
              )}

              <a
                href={`https://www.google.com/maps?q=${h.lat},${h.lon}`}
                target="_blank"
                className="block bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white font-semibold mt-2"
              >
                View on Map
              </a>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
