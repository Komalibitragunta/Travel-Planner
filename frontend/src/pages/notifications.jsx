import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const userId = 1;

  useEffect(() => {
    api.get(`/notifications/${userId}`)
      .then(res => {
        console.log("Notifications:", res.data);
        setNotifications(res.data || []);
      })
      .catch(err => {
        console.error("Notification fetch error", err);
        setNotifications([]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white">
      <Navbar />

      <div className="pt-28 px-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🔔 Notifications</h1>

        {notifications.length === 0 ? (
          <p className="text-white/60">No notifications</p>
        ) : (
          <div className="space-y-4">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="bg-white/10 border border-white/20 rounded-xl p-4"
              >
                <h3 className="font-semibold text-lg">{n.title}</h3>
                <p className="text-white/80">{n.message}</p>
                <p className="text-sm text-white/50 mt-1">
                  {new Date(n.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
