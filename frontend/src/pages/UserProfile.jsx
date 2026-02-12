import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  User,
  MapPin,
  Heart,
  Route,
  Settings,
  LogOut,
} from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";


export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("places");

  const user = {
    name: "Komali",
    email: "komali.b692004@gmail.com",
    city: "vinukonda",
    joined: "Jan 2025",
    avatar: "https://i.pravatar.cc/150?img=47",
  };

  const savedPlaces =
    JSON.parse(localStorage.getItem("saved_places")) || [];

  const favoriteHotels =
    JSON.parse(localStorage.getItem("favorite_hotels")) || [];

  const savedRoutes =
    JSON.parse(localStorage.getItem("saved_routes")) || [];

  return (
  <div className="min-h-screen bg-gray-100 text-black dark:bg-gradient-to-br dark:from-indigo-900 dark:via-blue-900 dark:to-black dark:text-white">      <Navbar />

      <div className="pt-28 px-6 max-w-6xl mx-auto">

        {/* PROFILE HEADER */}
        <div className="flex gap-6 items-center bg-white/10 p-6 rounded-2xl border border-white/20">
          <img
            src={user.avatar}
            className="w-28 h-28 rounded-full border-4 border-indigo-400"
          />
          <div>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-white/70">{user.email}</p>
            <p className="text-blue-300 mt-1">
              📍 {user.city} • Joined {user.joined}
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <StatCard title="Saved Places" value={savedPlaces.length} />
          <StatCard title="Favorite Hotels" value={favoriteHotels.length} />
          <StatCard title="Saved Routes" value={savedRoutes.length} />
        </div>

        {/* TABS */}
        <div className="mt-10 flex gap-4 border-b border-white/20">
          <TabButton icon={<MapPin />} label="Places" id="places" />
          <TabButton icon={<Heart />} label="Hotels" id="hotels" />
          <TabButton icon={<Route />} label="Routes" id="routes" />
          <TabButton icon={<Settings />} label="Settings" id="settings" />
        </div>

        {/* TAB CONTENT */}
        <div className="mt-6">

          {confirmTab("places") && (
            <ListBlock data={savedPlaces} empty="No saved places yet." />
          )}

          {confirmTab("hotels") && (
            <ListBlock data={favoriteHotels} empty="No favorite hotels." />
          )}

          {confirmTab("routes") && (
            <ListBlock data={savedRoutes} empty="No saved routes." />
          )}

          {confirmTab("settings") && <SettingsPanel />}
        </div>

        {/* LOGOUT */}
        <button
          onClick={() => alert("Logout")}
          className="mt-10 flex items-center gap-2 text-red-400 hover:text-red-300"
        >
          <LogOut /> Logout
        </button>

      </div>
    </div>
  );

  function confirmTab(id) {
    return activeTab === id;
  }

  function TabButton({ icon, label, id }) {
    return (
      <button
        onClick={() => setActiveTab(id)}
        className={`flex items-center gap-2 pb-3 ${
          activeTab === id
            ? "border-b-2 border-indigo-400 text-indigo-300"
            : "text-white/70"
        }`}
      >
        {icon} {label}
      </button>
    );
  }
}

/* ---------- COMPONENTS ---------- */

function StatCard({ title, value }) {
  return (
    <div className="bg-white/10 border border-white/20 p-6 rounded-xl text-center">
      <h3 className="text-white/70">{title}</h3>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}

function ListBlock({ data, empty }) {
  if (!data.length)
    return <p className="text-white/60">{empty}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {data.map((d, i) => (
        <div
          key={i}
          className="bg-white/10 p-4 rounded-xl border border-white/20"
        >
          📍 {d.name || d.from}
        </div>
      ))}
    </div>
  );
}

function SettingsPanel() {
  return (
    <div className="space-y-4 max-w-md">
      <h3 className="text-xl font-bold">Preferences</h3>

      <select className="w-full bg-white/20 p-3 rounded">
        <option>Preferred Transport</option>
        <option>🚗 Drive</option>
        <option>🚶 Walk</option>
        <option>🚴 Bike</option>
      </select>

      <select className="w-full bg-white/20 p-3 rounded">
        <option>Budget Range</option>
        <option>₹ Budget</option>
        <option>₹₹ Medium</option>
        <option>₹₹₹ Luxury</option>
      </select>
      {/* THEME TOGGLE*/}
      <ThemeToggle />
      <button className="w-full bg-red-600 py-2 rounded">
        Delete Account
      </button>
    </div>
  );
}
