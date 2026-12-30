
"use client";

import { useState } from "react";
import {
  Search,
  Sun,
  Moon,
  UserRound,
} from "lucide-react";

import "./Header.css";

export default function Header() {
  const [isDark, setIsDark] = useState(true);
  const [search, setSearch] = useState("");

  const toggleTheme = () => {
    const nextTheme = !isDark;

    setIsDark(nextTheme);

    document.documentElement.setAttribute(
      "data-theme",
      nextTheme ? "dark" : "light"
    );
  };

  return (
    <header className="header">
      {/* Search */}
      <div className="header-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search algorithms, data structures, topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search Algo Lab"
        />

        <span className="header-shortcut">Ctrl K</span>
      </div>

      {/* Right Actions */}
      <div className="header-actions">
        {/* Theme Toggle */}
        <button
          className="header-theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          title={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
          <Sun
            size={19}
            className={!isDark ? "theme-active" : ""}
          />

          <span
            className={`theme-switch ${
              isDark ? "dark" : "light"
            }`}
          >
            <span className="theme-switch-knob" />
          </span>

          <Moon
            size={18}
            className={isDark ? "theme-active" : ""}
          />
        </button>

        {/* Profile */}
        <button
          className="header-profile"
          aria-label="User profile"
          title="User profile"
        >
          <UserRound size={20} />
        </button>
      </div>
    </header>
  );
}
