import { useEffect, useState } from "react";
import api from "../api/api";
import { FaBell } from "react-icons/fa";

export default function NotificationBell() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    api
      .get("/notifications/unread/1")
      .then((res) => setCount(res.data.count))
      .catch(() => setCount(0));
  }, []);

  return (
    <div className="relative cursor-pointer">
      <FaBell size={22} className="text-white" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
}
