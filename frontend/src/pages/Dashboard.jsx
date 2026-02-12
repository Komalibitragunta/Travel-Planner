import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { MapPin, Calendar, Wallet, Clock, Star, Globe } from "lucide-react";
import { motion } from "framer-motion";
import api from "../api/api";

export default function Dashboard() {
  const [upcomingTrips, setUpcomingTrips] = useState([]);
  const [completedTrips, setCompletedTrips] = useState([]);
  const [favoriteHotels, setFavoriteHotels] = useState([]);

  const user_id = localStorage.getItem("user_id");

  // ---------------------------------------------------
  // FETCH TRIPS
  // ---------------------------------------------------
  useEffect(() => {
    if (!user_id) return;

    api
      .get(`/dashboard/trips/${user_id}`)
      .then((res) => {
        const trips = res.data.trips || [];
        const today = new Date();

        const upcoming = trips.filter((t) => new Date(t.end_date) >= today);
        const completed = trips.filter((t) => new Date(t.end_date) < today);

        setUpcomingTrips(upcoming);
        setCompletedTrips(completed);
      })
      .catch((err) => console.log("Failed to load trips:", err));
  }, [user_id]);

  // ---------------------------------------------------
  // FETCH FAVORITE HOTELS  → CORRECT ROUTE
  // ---------------------------------------------------
  useEffect(() => {
    if (!user_id) return;

    api
      .get(`/hotels/favorites/${user_id}`) // FIXED ROUTE
      .then((res) => {
        console.log("FAV HOTELS:", res.data);
        setFavoriteHotels(res.data.favorites || []);
      })
      .catch((err) => console.log("Failed to load favorite hotels:", err));
  }, [user_id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black">
      <Navbar />
      <div className="pt-32 px-6 max-w-6xl mx-auto text-white">

        <h1 className="text-4xl font-bold mb-3">Dashboard</h1>
        <p className="text-blue-300 mb-8">Your saved trips & favorite hotels</p>

        {/* UPCOMING TRIPS */}
        <SectionTitle title="📅 Upcoming Trips" />
        <TripList trips={upcomingTrips} empty="No upcoming trips." />

        {/* COMPLETED TRIPS */}
        <SectionTitle title="✔ Completed Trips" />
        <TripList trips={completedTrips} empty="No completed trips." />

        {/* FAVORITE HOTELS */}
        <SectionTitle title="❤️ Favorite Hotels" />
        <FavoriteHotels hotels={favoriteHotels} empty="No favorite hotels saved." />

      </div>
    </div>
  );
}

// ---------------------------------------------------
// SECTION TITLE
// ---------------------------------------------------
function SectionTitle({ title }) {
  return <h2 className="text-2xl font-semibold mb-4 mt-8">{title}</h2>;
}

// ---------------------------------------------------
// TRIP LIST COMPONENT
// ---------------------------------------------------
function TripList({ trips, empty }) {
  if (trips.length === 0)
    return <p className="text-white/70 mb-10">{empty}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      {trips.map((trip) => (
        <motion.div
          key={trip.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 border border-white/20 p-6 rounded-2xl shadow-xl backdrop-blur-lg"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">{trip.destination}</h3>
            <Clock className="text-green-300" />
          </div>

          <div className="mt-4 space-y-2 text-white/90">
            <p><Calendar className="inline-block mr-2" /> {trip.start_date} → {trip.end_date}</p>
            <p><Wallet className="inline-block mr-2" /> Budget: ₹{trip.budget}</p>
            <p><MapPin className="inline-block mr-2" /> {trip.total_days} Day(s)</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ---------------------------------------------------
// FAVORITE HOTELS GRID
// ---------------------------------------------------
function FavoriteHotels({ hotels, empty }) {
  if (hotels.length === 0)
    return <p className="text-white/70 mb-10">{empty}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
      {hotels.map((h) => (
        <motion.div
          key={h.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 border border-white/20 rounded-2xl overflow-hidden shadow-xl"
        >
          {/* IMAGE */}
          <img
            src={h.image}
            className="h-44 w-full object-cover"
            alt={h.name}
          />

          <div className="p-5 text-white">
            <div className="flex justify-between">
              <h3 className="text-xl font-bold">{h.name}</h3>
              <span className="text-yellow-300 flex items-center gap-1">
                <Star size={18} /> {h.rating}
              </span>
            </div>

            {/* ADDRESS */}
            <p className="text-blue-300 mt-1">{h.address}</p>

            {/* DISTANCE */}
            <p className="text-green-300 mt-1">
              Distance: {h.distance} km
            </p>

            {/* PRICE */}
            <p className="text-white/80 mt-2 font-semibold">
              Price Per Day: ₹{h.price}
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex gap-4 mt-4">
              {h.website && (
                <a
                  href={h.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-yellow-300 underline"
                >
                  <Globe size={16} className="inline" /> Website
                </a>
              )}

              <a
                href={`https://www.google.com/maps?q=${h.lat},${h.lon}`}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-300 underline"
              >
                <MapPin size={16} className="inline" /> Maps
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
