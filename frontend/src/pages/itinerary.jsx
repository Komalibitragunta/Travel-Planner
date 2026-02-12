import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { MapPin, Calendar, Wallet, Heart, Sparkles, Hotel } from "lucide-react";
import api from "../api/api";
import PDFButton from "../components/PDFButton";

export default function Itinerary() {
  const [formData, setFormData] = useState({
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    interests: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleGenerate = async () => {
    if (!formData.startDate || !formData.endDate) {
      alert("Please select dates");
      return;
    }

    if (!formData.destination.trim()) {
      alert("Enter destination");
      return;
    }

    setLoading(true);

    const payload = {
      source: formData.source,
      destination: formData.destination,
      start_date: formData.startDate,
      end_date: formData.endDate,
      budget: Number(formData.budget),
      interests: formData.interests
        ? formData.interests.split(",").map((i) => i.trim().toLowerCase())
        : [],
    };

    try {
      const res = await api.post("/itinerary/generate-itinerary", payload);
      setResult(res.data);

      if (!res.data.error) {
        localStorage.setItem("trip_id", res.data.trip_id);
        localStorage.setItem("destination", res.data.destination);
        localStorage.setItem("start_date", formData.startDate);
        localStorage.setItem("end_date", formData.endDate);
        localStorage.setItem("budget", formData.budget);
      } else {
        alert(res.data.error);
      }

    } catch (err) {
      console.error("ITINERARY API ERROR:", err);
      alert("Failed to generate itinerary");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black">
      <Navbar />

      <div className="pt-36 px-4 flex flex-col items-center">
        
        {/* FORM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl"
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl text-white font-bold flex justify-center gap-2">
              <Sparkles className="text-yellow-300" />
              Smart Itinerary Planner
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputBox
              icon={<MapPin />}
              name="source"
              label="Source"
              value={formData.source}
              onChange={handleChange}
            />

            <InputBox
              icon={<MapPin />}
              name="destination"
              label="Destination"
              value={formData.destination}
              onChange={handleChange}
            />

            <InputBox
              icon={<Calendar />}
              type="date"
              name="startDate"
              label="Start Date"
              value={formData.startDate}
              onChange={handleChange}
            />

            <InputBox
              icon={<Calendar />}
              type="date"
              name="endDate"
              label="End Date"
              value={formData.endDate}
              onChange={handleChange}
            />

            <InputBox
              icon={<Wallet />}
              type="number"
              name="budget"
              label="Budget"
              value={formData.budget}
              onChange={handleChange}
            />

            <InputBox
              icon={<Heart />}
              name="interests"
              label="Interests (shopping, food, historic)"
              value={formData.interests}
              onChange={handleChange}
            />
          </div>

          <div className="mt-10 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleGenerate}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 px-10 py-3 rounded-xl text-white font-semibold"
            >
              {loading ? "Generating..." : "Generate Itinerary"}
            </motion.button>
          </div>
        </motion.div>

        {/* RESULT BLOCK */}
        {result && !result.error && (
          <div className="mt-16 max-w-4xl w-full">
            <h2 className="text-3xl text-white font-bold mb-6 text-center">
              Your Travel Plan – {result.destination}
            </h2>

            {/* HOTEL SECTION */}
            {result.hotels && (
              <div className="bg-white/10 p-6 rounded-2xl border border-white/20 mb-10">
                <h3 className="text-xl text-white font-bold mb-3 flex items-center gap-2">
                  <Hotel className="text-yellow-300" /> Recommended Hotels
                </h3>

                {result.hotels.length > 0 ? (
                  result.hotels.map((h, i) => (
                    <p key={i} className="text-white/80 mb-1">
                      • {h.name} — {h.address}
                    </p>
                  ))
                ) : (
                  <p className="text-white/70">No hotels found</p>
                )}
              </div>
            )}

            {/* ITINERARY DAYS */}
            {result.itinerary?.map((day) => (
              <motion.div
                key={day.day}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 mb-6 text-white shadow-xl"
              >
                <h3 className="text-xl font-bold mb-4">{day.title}</h3>

                {day.schedule.map((s, i) => (
                  <div
                    key={i}
                    className="border-l-4 border-blue-400 pl-3 mb-3"
                  >
                    <span className="text-blue-300 font-semibold">
                      {s.time}
                    </span>
                    <span className="ml-3">{s.activity}</span>
                  </div>
                ))}
              </motion.div>
            ))}

            {/* PDF BUTTON */}
            <div className="mt-8 flex justify-center">
              <PDFButton
                itinerary={result.itinerary}
                destination={result.destination}
              />
            </div>
          </div>
        )}

        {/* IF API ERROR */}
        {result?.error && (
          <p className="text-red-400 mt-10 text-xl font-semibold">
            {result.error}
          </p>
        )}
      </div>
    </div>
  );
}


function InputBox({ icon, label, name, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="text-white/70">{label}</label>
      <div className="flex gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-3">
        {icon}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="bg-transparent text-white w-full outline-none"
        />
      </div>
    </div>
  );
}
