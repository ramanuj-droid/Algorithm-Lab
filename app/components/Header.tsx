"use client";

import { useState } from "react";
import {  Sun,  Moon,  UserRound,} from "lucide-react";
import AuthDialog from "./AuthDialog";
import "./Header.css";

export default function Header() {
  const [isDark, setIsDark] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    document.documentElement.setAttribute(
      "data-theme",
      nextTheme ? "dark" : "light"
    );
  };

  return (
    <>
      <header className="header">
        <div className="header-actions">

          {/* Theme Toggle */}
          <button
            className="header-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            type="button"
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

          {/* Login / Profile */}
          <button
            className="header-profile"
            aria-label="Login or register"
            title="Login / Register"
            onClick={() => setIsAuthOpen(true)}
            type="button"
          >
            <UserRound size={20} />
          </button>

        </div>
      </header>

      {/* Authentication Dialog */}
      <AuthDialog
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode="login"
        onSubmit={(email, password, mode) => {
          console.log({
            email,
            password,
            mode,
          });

          // Connect authentication API here.
        }}
      />
    </>
  );
}