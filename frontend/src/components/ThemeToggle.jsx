import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.classList.contains("dark")
  );

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-3 px-4 py-2 rounded-lg 
                 bg-gray-200 text-black 
                 dark:bg-gray-800 dark:text-white"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
