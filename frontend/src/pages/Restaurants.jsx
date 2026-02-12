import React, { useState, useEffect, useMemo } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";
import {
  MapPin,
  Phone,
  Globe,
  Clock,
  Star,
  Grid,
  List,
} from "lucide-react";

export default function Restaurants() {
  const destination = localStorage.getItem("destination") || "Hyderabad";

  const [restaurants, setRestaurants] = useState([]);
  const [searchPlace, setSearchPlace] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortBy, setSortBy] = useState("distance");
  const [viewMode, setViewMode] = useState("grid");

  const [userLocation, setUserLocation] = useState({
    lat: null,
    lon: null,
  });

  // -------------------------------------------------
  // Get user's LIVE GPS location
  // -------------------------------------------------
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latitude = pos.coords.latitude;
        const longitude = pos.coords.longitude;

        setUserLocation({ lat: latitude, lon: longitude });

        localStorage.setItem("user_lat", latitude);
        localStorage.setItem("user_lon", longitude);
      },
      () => {
        console.log("GPS Permission Denied → Using fallback location");
        setUserLocation({ lat: 0, lon: 0 });
      }
    );
  }, []);

  // -------------------------------------------------
  // Load Restaurant Data from Backend
  // -------------------------------------------------
  useEffect(() => {
    if (!userLocation.lat || !userLocation.lon) return;

    api
      .get(`/restaurants/${destination.toLowerCase()}`, {
        params: {
          user_lat: userLocation.lat,
          user_lon: userLocation.lon,
        },
      })
      .then((res) => {
        console.log("API Data:", res.data);
        setRestaurants(res.data.restaurants || []);
      })
      .catch((err) => {
        console.log("Restaurant Fetch Error:", err);
        setRestaurants([]);
      });
  }, [destination, userLocation]);

  // -------------------------------------------------
  // FILTERING + SORTING + SEARCH
  // -------------------------------------------------
  const filtered = useMemo(() => {
    let list = [...restaurants];

    if (searchPlace.trim()) {
      const key = searchPlace.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(key) ||
          r.address.toLowerCase().includes(key) ||
          r.area.toLowerCase().includes(key)
      );
    }

    if (typeFilter) {
      list = list.filter((r) => r.type.toLowerCase() === typeFilter);
    }

    if (sortBy === "distance") list.sort((a, b) => a.distance - b.distance);
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [restaurants, searchPlace, typeFilter, sortBy]);

  // -------------------------------------------------
  // CUISINE TAG
  // -------------------------------------------------
  const cuisineTag = (c) => (
    <span
      key={c}
      className="px-2 py-1 bg-white/20 text-white rounded-lg text-xs mr-2"
    >
      {c}
    </span>
  );

  // -------------------------------------------------
  // GRID CARD UI
  // -------------------------------------------------
  const GridCard = ({ r }) => (
    <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden hover:scale-[1.02] transition">
      <img src={r.image} alt="food" className="h-48 w-full object-cover" />

      <div className="p-4 text-white">
        <div className="flex justify-between">
          <h3 className="text-xl font-bold">{r.name}</h3>
          <span className="flex items-center gap-1 text-yellow-300">
            <Star size={18} /> {r.rating}
          </span>
        </div>

        <p className="text-blue-300 mt-1 capitalize">{r.type}</p>

        <p className="text-white/70 mt-1 flex items-center">
          <MapPin size={16} className="mr-1" />
          {r.address}
        </p>

        <p className="text-green-300 mt-1">{r.distance} km away</p>

        <div className="mt-2 flex flex-wrap">
          {r.cuisines?.slice(0, 3).map((c) => cuisineTag(c))}
        </div>

        <p className="text-white/60 mt-2 flex">
          <Clock size={16} className="mr-1" /> {r.opening_hours}
        </p>

        <div className="flex gap-3 mt-4">
          <a
            href={`https://www.google.com/maps?q=${r.name}+${destination}`}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-300 underline"
          >
            Maps
          </a>
          {r.website && (
            <a
              href={r.website}
              target="_blank"
              rel="noreferrer"
              className="text-yellow-300 underline"
            >
              Website
            </a>
          )}
        </div>
      </div>
    </div>
  );

  // -------------------------------------------------
  // LIST CARD UI
  // -------------------------------------------------
  const ListCard = ({ r }) => (
    <div className="bg-white/10 border border-white/20 rounded-xl p-5 flex gap-6 hover:bg-white/20 transition">
      <img
        src={r.image}
        alt="food"
        className="w-40 h-32 object-cover rounded-lg"
      />

      <div className="flex-1">
        <div className="flex justify-between">
          <h3 className="text-2xl font-bold text-white">{r.name}</h3>
          <span className="text-yellow-300 flex items-center gap-1">
            <Star size={18} /> {r.rating}
          </span>
        </div>

        <p className="text-blue-300 capitalize">{r.type}</p>

        <p className="text-white/70 mt-1 flex items-center">
          <MapPin size={16} className="mr-1" />
          {r.address}
        </p>

        <p className="text-green-300 mt-1">{r.distance} km away</p>

        <div className="mt-2 flex flex-wrap">
          {r.cuisines?.slice(0, 4).map((c) => cuisineTag(c))}
        </div>

        <p className="text-white/60 mt-1 flex items-center">
          <Clock size={16} className="mr-1" /> {r.opening_hours}
        </p>

        <div className="flex gap-4 mt-3">
          <a
            href={`https://www.google.com/maps?q=${r.name}+${destination}`}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-300 underline"
          >
            Maps
          </a>
          {r.phone && (
            <a
              href={`tel:${r.phone}`}
              className="text-yellow-300 underline"
            >
              <Phone size={16} className="inline" /> Call
            </a>
          )}
          {r.website && (
            <a
              href={r.website}
              target="_blank"
              rel="noreferrer"
              className="text-green-300 underline"
            >
              <Globe size={16} className="inline" /> Website
            </a>
          )}
        </div>
      </div>
    </div>
  );

  // -------------------------------------------------
  // MAIN UI
  // -------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white flex">
      <Navbar />

      {/* Left Filters */}
      <div className="w-72 bg-black/40 backdrop-blur-xl border-r border-white/20 p-6 mt-20 h-[90vh] fixed overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">Filters</h3>

        {/* Search */}
        <label className="text-white/70 text-sm">Search</label>
        <input
          type="text"
          placeholder="Restaurant / area"
          value={searchPlace}
          onChange={(e) => setSearchPlace(e.target.value)}
          className="bg-white/20 mt-1 p-2 w-full rounded text-white mb-4"
        />

        {/* Type Filter */}
        <label className="text-white/70 text-sm">Category</label>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-gray/20 mt-1 p-2 w-full rounded text-white mb-4"
        >
          <option value="">All</option>
          <option value="veg">Veg</option>
          <option value="non-veg">Non-Veg</option>
          <option value="mixed">Veg & Non-Veg</option>
          <option value="cafe">Cafe</option>
          <option value="fast food">Fast Food</option>
          <option value="ice cream">Ice Cream</option>
          <option value="chinese">Chinese</option>
          <option value="tea shop">Tea Shop</option>
          <option value="juice shop">Juice Shop</option>
          <option value="bakery">Bakery</option>
        </select>

        {/* Sorting */}
        <label className="text-white/70 text-sm">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-gray/20 mt-1 p-2 w-full rounded text-white"
        >
          <option value="distance">Distance</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      {/* MAIN CONTENT */}
      <div className="ml-80 mt-28 w-full px-10">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Restaurants in {destination}</h2>

          {/* View Mode Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl ${
                viewMode === "grid" ? "bg-white/20" : "bg-white/5"
              }`}
            >
              <Grid />
            </button>

            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-xl ${
                viewMode === "list" ? "bg-white/20" : "bg-white/5"
              }`}
            >
              <List />
            </button>
          </div>
        </div>

        {/* List or Grid View */}
        <div className="mt-8">
          {filtered.length === 0 ? (
            <p className="text-center text-white/60 mt-20 text-xl">
              No restaurants found.
            </p>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((r, i) => (
                <GridCard key={i} r={r} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {filtered.map((r, i) => (
                <ListCard key={i} r={r} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
