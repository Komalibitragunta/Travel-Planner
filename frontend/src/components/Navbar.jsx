import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Hotel,
  Utensils,
  Bus,
  FileText,
  MapPin,
  LogOut,
  UserCircle,
  Wallet,
} from "lucide-react";
import axios from "axios";
import ChatBot from "./ChatBot";
import { FaBell } from "react-icons/fa";

/* -------------------------------------------------------
   ⭐ FIXED: Named Export (NOT default)
--------------------------------------------------------- */
export function NotificationBell() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/notifications/unread/1")
      .then((res) => setCount(res.data.count))
      .catch(() => setCount(0));
  }, []);

  return (
    <div className="relative cursor-pointer">
      <FaBell size={22} className="text-white" />
      {count > 0 && (
        <span
          className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full"
        >
          {count}
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   ⭐ MAIN NAVBAR COMPONENT (Default Export)
--------------------------------------------------------- */
export default function Navbar() {
  const navigate = useNavigate();
  const [openProfile, setOpenProfile] = useState(false);

  const handleLogout = () => {
    alert("Logged out!");
    navigate("/login");
  };

  return (
    <>
      {/* ⭐ NAVBAR */}
      <nav className="w-full fixed top-0 left-0 z-50 bg-indigo-900/90 backdrop-blur-md shadow-lg border-b border-indigo-600/40">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link to="/home" className="text-white text-2xl font-semibold tracking-wide">
            SmartTravel
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8 text-white font-medium">
            <Link to="/hotels" className="hover:text-blue-300 transition flex items-center gap-2">
              <Hotel size={18} /> Hotels
            </Link>

            <Link to="/restaurants" className="hover:text-blue-300 transition flex items-center gap-2">
              <Utensils size={18} /> Restaurants
            </Link>

            <Link to="/transport" className="hover:text-blue-300 transition flex items-center gap-2">
              <Bus size={18} /> Transport
            </Link>

            <Link to="/itinerary" className="hover:text-blue-300 transition flex items-center gap-2">
              <FileText size={18} /> Itinerary
            </Link>

            <Link to="/maps" className="hover:text-blue-300 transition flex items-center gap-2">
              <MapPin size={18} /> Maps
            </Link>

            <Link to="/budget" className="hover:text-green-400 transition flex items-center gap-2">
              <Wallet size={18} /> Budget
            </Link>

            {/* ⭐ Use Notification Bell */}
            <Link to="/notifications">
              <NotificationBell />
            </Link>
          </div>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setOpenProfile(!openProfile)}
              className="text-white bg-indigo-800 hover:bg-indigo-700 transition p-2 rounded-full"
            >
              <UserCircle size={28} />
            </button>

            {openProfile && (
              <div className="absolute right-0 mt-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl p-4 w-40 text-white">
                <p className="font-semibold mb-3">Hello User</p>
                <button
                onClick={() => navigate("/profile")}
                className="flex items-center gap-2 w-full text-left hover:text-green-300 transition mb-2"
                >
                  <UserCircle size={18} /> Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full text-left hover:text-red-300 transition"
                >
                  <LogOut size={18} /> Logout
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="flex items-center gap-2 w-full text-left hover:text-blue-300 transition"
                >
                  <UserCircle size={18} /> Dashboard
                </button>

              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Floating ChatBot */}
      <ChatBot />
    </>
  );
}
