import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function HotelMap() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("hotel_map_list")) || [];
    setHotels(list);

    // Initialize map
    const map = L.map("map").setView([list[0].lat, list[0].lon], 12);

    // Geoapify tiles
    L.tileLayer(
      `https://maps.geoapify.com/v1/tile/dark-matter/{z}/{x}/{y}.png?apiKey=YOUR_GEOAPIFY_API_KEY`,
      {
        attribution: "© Geoapify, © OpenStreetMap",
      }
    ).addTo(map);

    // Add markers
    list.forEach((hotel) => {
      L.marker([hotel.lat, hotel.lon])
        .addTo(map)
        .bindPopup(`<b>${hotel.name}</b><br>${hotel.address}<br>${hotel.distance} km`);
    });
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-28 px-6">
        <h1 className="text-3xl font-bold text-white mb-4">Hotel Map View</h1>

        <div id="map" className="w-full h-[600px] rounded-xl shadow-xl"></div>
      </div>
    </div>
  );
}
