import React, { useState } from "react";
import { Mail, Lock, User } from "lucide-react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleSignup = async () => {
    if (form.password !== form.confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/signup", form);
      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.detail || "Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black/40 backdrop-blur-sm px-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Smart Travel Planner
        </h1>

        <h2 className="text-2xl font-semibold text-white mb-6 text-center">
          Sign Up
        </h2>

        {/* Full Name */}
        <div className="relative mb-4">
          <User className="absolute left-3 top-3 text-white" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full pl-10 p-3 bg-white/20 text-white border border-white/30 rounded-lg placeholder-white/70"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        {/* Email */}
        <div className="relative mb-4">
          <Mail className="absolute left-3 top-3 text-white" />
          <input
            type="email"
            placeholder="Email"
            className="w-full pl-10 p-3 bg-white/20 text-white border border-white/30 rounded-lg placeholder-white/70"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* Password */}
        <div className="relative mb-4">
          <Lock className="absolute left-3 top-3 text-white" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 p-3 bg-white/20 text-white border border-white/30 rounded-lg placeholder-white/70"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {/* Confirm Password */}
        <div className="relative mb-6">
          <Lock className="absolute left-3 top-3 text-white" />
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full pl-10 p-3 bg-white/20 text-white border border-white/30 rounded-lg placeholder-white/70"
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          />
        </div>

        <button
          onClick={handleSignup}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold shadow-lg"
        >
          Register
        </button>

        <p className="text-white text-center mt-4">
          Already have an account?{" "}
          <span
            className="underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Log In
          </span>
        </p>
      </div>
    </div>
  );
}
