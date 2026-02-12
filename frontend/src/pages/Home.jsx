import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import worldMap from "../assets/world-map.jpg";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/maps?search=${query}`);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* 🌍 Bright World Map Background */}
      <img
        src={worldMap}
        alt="World Map"
        className="absolute inset-0 w-full h-full object-cover brightness-125 opacity-90 -z-10"
      />

      {/* Navbar — ALWAYS on top */}
      <div className="relative z-[9999]">
        <Navbar />
      </div>

      {/* Main content */}
      <div className="relative z-10 pt-40 px-8 flex flex-col items-center">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-black mb-4 text-center drop-shadow-xl"
        >
          Welcome to Smart Travel Planner
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-black/90 text-center max-w-2xl mb-12 text-lg drop-shadow"
        >
          Your AI-powered companion for planning trips, exploring destinations, 
          booking hotels, finding restaurants, checking transport, using maps, 
          and generating smart itineraries.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="w-full max-w-2xl flex items-center 
                     bg-black/40 backdrop-blur-xl
                     border border-white/30 
                     rounded-3xl px-6 py-3 shadow-2xl"
        >
          <Search size={24} className="text-white/80 mr-3" />
          
          <input
            type="text"
            placeholder="Where do you want to go?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 bg-transparent text-white placeholder-white/60 outline-none text-lg"
          />

          <button
            onClick={handleSearch}
            className="ml-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 
                       rounded-2xl text-white font-semibold transition shadow-lg"
          >
            Search
          </button>
          <button
            onClick={() => navigate("/itinerary")}
            className="ml-3 px-6 py-2 bg-green-600 hover:bg-green-700 
                       rounded-2xl text-white font-semibold transition shadow-lg"
          >
            Plan Trip
          </button>

        </motion.div>

      </div>
    </div>
  );
}
