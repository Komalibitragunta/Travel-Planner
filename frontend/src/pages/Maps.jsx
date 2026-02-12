import React, { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import axios from "axios";
import Navbar from "../components/Navbar";
import "maplibre-gl/dist/maplibre-gl.css";

const GEOAPIFY_KEY = "35bed99357854900aafdba5e16d156ef";
const ROUTE_ID = "route";

export default function Maps() {
  const mapRef = useRef(null);
  const mapContainer = useRef(null);

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fromResults, setFromResults] = useState([]);
  const [toResults, setToResults] = useState([]);

  const [fromCoord, setFromCoord] = useState(null);
  const [toCoord, setToCoord] = useState(null);

  const [routeInfo, setRouteInfo] = useState(null);
  const [mode, setMode] = useState("drive");

  // -----------------------------
  // INIT MAP
  // -----------------------------
  useEffect(() => {
    if (mapRef.current) return;

    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://maps.geoapify.com/v1/styles/osm-carto/style.json?apiKey=${GEOAPIFY_KEY}`,
      center: [78.4867, 17.385],
      zoom: 11,
    });

    mapRef.current.addControl(new maplibregl.NavigationControl(), "top-right");
  }, []);

  // -----------------------------
  // AUTOCOMPLETE FUNCTION
  // -----------------------------
  const autocomplete = async (text, setter) => {
    if (!text.trim()) {
      setter([]);
      return;
    }

    const res = await axios.get(
      "https://api.geoapify.com/v1/geocode/autocomplete",
      {
        params: {
          text,
          limit: 5,
          apiKey: GEOAPIFY_KEY,
        },
      }
    );

    setter(res.data.features || []);
  };

  useEffect(() => {
    autocomplete(search, setSearchResults);
  }, [search]);

  useEffect(() => {
    autocomplete(from, setFromResults);
  }, [from]);

  useEffect(() => {
    autocomplete(to, setToResults);
  }, [to]);

  // -----------------------------
  // SELECT PLACE
  // -----------------------------
  const addMarker = (lon, lat, color) => {
    new maplibregl.Marker({ color })
      .setLngLat([lon, lat])
      .addTo(mapRef.current);
  };

  const selectExplore = (p) => {
    const { lat, lon, formatted } = p.properties;
    addMarker(lon, lat, "red");
    mapRef.current.flyTo({ center: [lon, lat], zoom: 14 });
    setSearch(formatted);
    setSearchResults([]);
  };

  const selectFrom = (p) => {
    const { lat, lon, formatted } = p.properties;
    setFrom(formatted);
    setFromCoord({ lat, lon });
    setFromResults([]);
    addMarker(lon, lat, "green");
  };

  const selectTo = (p) => {
    const { lat, lon, formatted } = p.properties;
    setTo(formatted);
    setToCoord({ lat, lon });
    setToResults([]);
    addMarker(lon, lat, "blue");
  };

  // -----------------------------
  // SEARCH ROUTE
  // -----------------------------
  const searchRoute = async () => {
    if (!fromCoord || !toCoord) {
      alert("Select both From and To locations");
      return;
    }

    const res = await axios.get("https://api.geoapify.com/v1/routing", {
      params: {
        waypoints: `${fromCoord.lat},${fromCoord.lon}|${toCoord.lat},${toCoord.lon}`,
        mode: mode,
        apiKey: GEOAPIFY_KEY,
      },
    });

    const route = res.data.features[0];
    if (!route) return;

    const distanceKm = (route.properties.distance / 1000).toFixed(2);
    const timeMin = Math.round(route.properties.time / 60);

    setRouteInfo({ distance: distanceKm, time: timeMin });

    if (mapRef.current.getLayer(ROUTE_ID)) {
      mapRef.current.removeLayer(ROUTE_ID);
      mapRef.current.removeSource(ROUTE_ID);
    }

    mapRef.current.addSource(ROUTE_ID, {
      type: "geojson",
      data: route,
    });

    mapRef.current.addLayer({
      id: ROUTE_ID,
      type: "line",
      source: ROUTE_ID,
      paint: {
        "line-color": "#00ffff",
        "line-width": 5,
      },
    });
  };

  // Auto refresh route when mode changes
  useEffect(() => {
    if (fromCoord && toCoord) {
      searchRoute();
    }
  }, [mode]);

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div className="h-screen bg-black text-white">
      <Navbar />

      <div className="flex h-full pt-20">
        {/* SIDEBAR */}
        <div className="w-96 bg-black/70 p-6 border-r border-white/20 space-y-3 overflow-y-auto">

          <h2 className="text-2xl font-bold">Maps</h2>

          {/* SEARCH ANY PLACE */}
          <input
            placeholder="Search any place"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 rounded bg-white/20"
          />
          {searchResults.map((r, i) => (
            <div
              key={i}
              onClick={() => selectExplore(r)}
              className="p-2 hover:bg-white/10 cursor-pointer"
            >
              {r.properties.formatted}
            </div>
          ))}

          <hr className="border-white/20" />

          {/* FROM */}
          <input
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full p-3 rounded bg-white/20"
          />
          {fromResults.map((r, i) => (
            <div
              key={i}
              onClick={() => selectFrom(r)}
              className="p-2 hover:bg-white/10 cursor-pointer"
            >
              {r.properties.formatted}
            </div>
          ))}

          {/* TO */}
          <input
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full p-3 rounded bg-white/20"
          />
          {toResults.map((r, i) => (
            <div
              key={i}
              onClick={() => selectTo(r)}
              className="p-2 hover:bg-white/10 cursor-pointer"
            >
              {r.properties.formatted}
            </div>
          ))}

          {/* ROUTE MODE */}
          <div className="flex gap-2 mt-2">
            {["drive", "walk", "bicycle"].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded ${
                  mode === m ? "bg-blue-600" : "bg-white/20"
                }`}
              >
                {m === "drive" ? "🚗 Drive" : m === "walk" ? "🚶 Walk" : "🚴 Bike"}
              </button>
            ))}
          </div>

          {/* SEARCH ROUTE */}
          <button
            onClick={searchRoute}
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded font-semibold"
          >
            Search Route
          </button>

          {/* ROUTE INFO */}
          {routeInfo && (
            <div className="bg-white/10 p-4 rounded-xl">
              <p>📏 Distance: <b>{routeInfo.distance} km</b></p>
              <p>⏱ Time: <b>{routeInfo.time} mins</b></p>
            </div>
          )}
        </div>

        {/* MAP */}
        <div ref={mapContainer} className="flex-1" />
      </div>
    </div>
  );
}
