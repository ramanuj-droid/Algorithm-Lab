
"use client";

import { useState } from "react";
import {
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Code2,
  ArrowRight,
} from "lucide-react";

import "./AuthDialog.css";

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "register";
  onSubmit?: (
    email: string,
    password: string,
    mode: "login" | "register"
  ) => void;
}

export default function AuthDialog({
  isOpen,
  onClose,
  initialMode = "login",
  onSubmit,
}: AuthDialogProps) {
  const [mode, setMode] = useState<"login" | "register">(
    initialMode
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    onSubmit?.(email, password, mode);
  };

  const switchMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    setError("");
    setPassword("");
  };

  return (
    <div
      className="auth-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="auth-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >

        {/* Close */}
        <button
          type="button"
          className="auth-close-btn"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={19} />
        </button>

        {/* Logo */}
        <div className="auth-logo">
          <Code2 size={27} />
        </div>

        {/* Heading */}
        <div className="auth-heading">
          <h2 id="auth-title">
            {mode === "login"
              ? "Welcome Back!"
              : "Create Account"}
          </h2>

          <p>
            {mode === "login"
              ? "Sign in to continue your coding journey."
              : "Join Algo Lab and start improving your skills."}
          </p>
        </div>

        {/* Mode Switch */}
        <div className="auth-mode-switch">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => switchMode("login")}
          >
            Login
          </button>

          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => switchMode("register")}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit}>

          {/* Email */}
          <div className="auth-field">
            <label htmlFor="auth-email">Email Address</label>

            <div className="auth-input-wrapper">
              <Mail size={17} />

              <input
                id="auth-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>

            <div className="auth-input-wrapper">
              <Lock size={17} />

              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={
                  mode === "login"
                    ? "current-password"
                    : "new-password"
                }
                required
                minLength={8}
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          {/* Submit */}
          <button type="submit" className="auth-submit-btn">
            {mode === "login" ? "Login" : "Create Account"}
            <ArrowRight size={17} />
          </button>

        </form>

        {/* Footer */}
        <div className="auth-footer">
          <span>
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
          </span>

          <button
            type="button"
            onClick={() =>
              switchMode(
                mode === "login" ? "register" : "login"
              )
            }
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </div>

      </div>
    </div>
  );
}
