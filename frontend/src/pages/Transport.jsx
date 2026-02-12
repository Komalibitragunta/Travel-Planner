import React, { useEffect, useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";
import {
  Bus,
  Train,
  TramFront,
  TrainFront,
  Car,
  Bike,
  Plane,
  MapPin,
  Grid,
  List,
} from "lucide-react";

export default function Transport() {
  const destination = localStorage.getItem("destination") || "Hyderabad";

  const [transport, setTransport] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortBy, setSortBy] = useState("distance");
  const [viewMode, setViewMode] = useState("grid");

  const [userLocation, setUserLocation] = useState({ lat: null, lon: null });

  // --------------------------------
  // GET USER GPS
  // --------------------------------
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      () => {
        console.warn("GPS denied → fallback Hyderabad");
        setUserLocation({ lat: 17.385, lon: 78.4867 });
      }
    );
  }, []);

  // --------------------------------
  // FETCH TRANSPORT
  // --------------------------------
  useEffect(() => {
    if (!userLocation.lat || !userLocation.lon) return;

    api
      .get(`/transport/${destination}`, {
        params: {
          user_lat: userLocation.lat,
          user_lon: userLocation.lon,
        },
      })
      .then((res) => {
        setTransport(Array.isArray(res.data.transport) ? res.data.transport : []);
      })
      .catch((err) => {
        console.error("Transport Fetch Error:", err);
        setTransport([]);
      });
  }, [destination, userLocation]);

  // --------------------------------
  // FILTER + SORT (SAFE)
  // --------------------------------
  const filtered = useMemo(() => {
    let list = Array.isArray(transport) ? [...transport] : [];

    if (search.trim()) {
      const s = search.toLowerCase();
      list = list.filter(
        (t) =>
          (t.name || "").toLowerCase().includes(s) ||
          (t.address || "").toLowerCase().includes(s)
      );
    }

    if (typeFilter) {
      list = list.filter((t) => t.type === typeFilter);
    }

    if (sortBy === "distance") list.sort((a, b) => a.distance - b.distance);
    if (sortBy === "name")
      list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));

    return list;
  }, [transport, search, typeFilter, sortBy]);

  // --------------------------------
  // ICON MAP
  // --------------------------------
  const iconForType = (type, size = 32) => {
    switch (type) {
      case "bus":
        return <Bus size={size} className="text-yellow-300" />;
      case "metro":
        return <TrainFront size={size} className="text-blue-300" />;
      case "tram":
        return <TramFront size={size} className="text-purple-300" />;
      case "train":
        return <Train size={size} className="text-red-400" />;
      case "taxi":
        return <Car size={size} className="text-orange-400" />;
      case "car_rental":
        return <Car size={size} className="text-green-400" />;
      case "bike_rental":
        return <Bike size={size} className="text-indigo-300" />;
      case "airport":
        return <Plane size={size} className="text-cyan-300" />;
      default:
        return <Car size={size} className="text-white" />;
    }
  };

  // --------------------------------
  // CARDS
  // --------------------------------
  const GridCard = ({ t }) => (
    <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center gap-4">
        {iconForType(t.type)}
        <div>
          <h3 className="text-xl font-bold text-white">{t.name || "Unnamed"}</h3>
          <p className="text-blue-300 capitalize">{t.type}</p>
        </div>
      </div>
      <p className="text-white/70 mt-3 flex items-center">
        <MapPin size={16} className="mr-2" />
        {t.address || "Address not available"}
      </p>
      <p className="text-green-300 mt-1">{t.distance} km away</p>
    </div>
  );

  const ListCard = ({ t }) => (
    <div className="bg-white/10 border border-white/20 rounded-xl p-5 flex gap-6">
      {iconForType(t.type)}
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white">{t.name || "Unnamed"}</h3>
        <p className="text-blue-300 capitalize">{t.type}</p>
        <p className="text-white/70 mt-1 flex items-center">
          <MapPin size={16} className="mr-2" />
          {t.address || "Address not available"}
        </p>
        <p className="text-green-300 mt-1">{t.distance} km away</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white flex">
      <Navbar />

      {/* FILTERS */}
      <div className="w-72 bg-black/40 backdrop-blur-xl border-r border-white/20 p-6 mt-20 h-[90vh] fixed overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">Filters</h3>

        <label className="text-white/70 text-sm">Search</label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white/20 mt-1 p-2 w-full rounded text-white mb-4"
        />

        <label className="text-white/70 text-sm">Transport Type</label>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-gray/20 mt-1 p-2 w-full rounded text-white mb-4"
        >
          <option value="">All</option>
          <option value="bus">Bus</option>
          <option value="metro">Metro</option>
          <option value="train">Train</option>
          <option value="tram">Tram</option>
          <option value="taxi">Taxi</option>
          <option value="car_rental">Car Rental</option>
          <option value="bike_rental">Bike Rental</option>
          <option value="airport">Airport</option>
        </select>

        <label className="text-white/70 text-sm">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-gray/20 mt-1 p-2 w-full rounded text-white"
        >
          <option value="distance">Distance</option>
          <option value="name">Name</option>
        </select>
      </div>

      {/* CONTENT */}
      <div className="ml-80 mt-28 w-full px-10">
        <h2 className="text-3xl font-bold mb-6">
          Transport Options in {destination}
        </h2>

        {filtered.length === 0 ? (
          <p className="text-center text-white/60 mt-20 text-xl">
            No transport options found.
          </p>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((t, i) => (
              <GridCard key={i} t={t} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filtered.map((t, i) => (
              <ListCard key={i} t={t} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
