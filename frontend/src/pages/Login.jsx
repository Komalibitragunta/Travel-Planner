import React, { useState } from "react";
import { Mail, Lock } from "lucide-react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await api.post("/auth/login", form);

      console.log("LOGIN RESPONSE:", res.data);

      // Save token
      localStorage.setItem("token", res.data.access_token);

      // Save user id returned by backend
      localStorage.setItem("user_id", res.data.user.id);
      localStorage.setItem("user_email", res.data.user.email);
      localStorage.setItem("user_name", res.data.user.name);

      alert("Login Successful!");

      // Redirect to Home page
      navigate("/home");

    } catch (err) {
      console.log("LOGIN ERROR:", err);
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black/40 backdrop-blur-sm px-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Smart Travel Planner
        </h1>

        <h2 className="text-2xl font-semibold text-white mb-6 text-center">
          Log In
        </h2>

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
        <div className="relative mb-6">
          <Lock className="absolute left-3 top-3 text-white" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 p-3 bg-white/20 text-white border border-white/30 rounded-lg placeholder-white/70"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold shadow-lg"
        >
          Sign In
        </button>

        <p className="text-white text-center mt-4">
          New here?{" "}
          <span
            className="underline cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}
