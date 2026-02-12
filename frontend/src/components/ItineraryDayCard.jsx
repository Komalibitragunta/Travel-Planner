import React from "react";
import { motion } from "framer-motion";

export default function ItineraryDayCard({ day }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 border border-white/20 rounded-2xl p-6 mb-6 text-white shadow-xl"
    >
      <h3 className="text-xl font-bold mb-3">
        Day {day.day} — {day.weather.condition} ({day.weather.temp}°C)
      </h3>

      {day.schedule.map((s, i) => (
        <div key={i} className="border-l-4 border-blue-400 pl-3 mb-2">
          <span className="text-blue-300 font-semibold">{s.time}</span>
          <span className="ml-3">{s.activity}</span>
        </div>
      ))}

      <p className="text-green-300 mt-3">
        Day Cost: ₹{day.day_cost} | Remaining: ₹{day.remaining_budget}
      </p>
    </motion.div>
  );
}
