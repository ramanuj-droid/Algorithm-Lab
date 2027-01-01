
"use client";

import { useState } from "react";
import {
  Settings2,
  Moon,
  Sun,
  Code2,
  RotateCcw,
  Check,
} from "lucide-react";

import "./setting.css";

export default function SettingsPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [fontSize, setFontSize] = useState("14");
  const [tabSize, setTabSize] = useState("4");
  const [wordWrap, setWordWrap] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const handleReset = () => {
    setTheme("dark");
    setFontSize("14");
    setTabSize("4");
    setWordWrap(true);
    setAutoSave(true);
  };

  return (
    <main className="settings-page">

      {/* Header */}
      <div className="settings-header">
        <div className="settings-header-icon">
          <Settings2 size={25} />
        </div>

        <div>
          <h1>Settings</h1>
          <p>Customize your Algo Lab experience.</p>
        </div>
      </div>

      {/* Appearance */}
      <section className="settings-card">
        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <Moon size={19} />
          </div>

          <div>
            <h2>Appearance</h2>
            <p>Customize how Algo Lab looks.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h3>Theme</h3>
            <p>Choose your preferred appearance.</p>
          </div>

          <div className="theme-options">
            <button
              type="button"
              className={theme === "light" ? "active" : ""}
              onClick={() => setTheme("light")}
            >
              <Sun size={16} />
              Light
            </button>

            <button
              type="button"
              className={theme === "dark" ? "active" : ""}
              onClick={() => setTheme("dark")}
            >
              <Moon size={16} />
              Dark
            </button>
          </div>
        </div>
      </section>

      {/* Editor Preferences */}
      <section className="settings-card">
        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <Code2 size={19} />
          </div>

          <div>
            <h2>Editor Preferences</h2>
            <p>Configure your coding environment.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h3>Font Size</h3>
            <p>Adjust the editor text size.</p>
          </div>

          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
          >
            <option value="12">12 px</option>
            <option value="13">13 px</option>
            <option value="14">14 px</option>
            <option value="15">15 px</option>
            <option value="16">16 px</option>
            <option value="18">18 px</option>
          </select>
        </div>

        <div className="settings-option">
          <div>
            <h3>Tab Size</h3>
            <p>Number of spaces for indentation.</p>
          </div>

          <select
            value={tabSize}
            onChange={(e) => setTabSize(e.target.value)}
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="8">8 Spaces</option>
          </select>
        </div>

        <div className="settings-option">
          <div>
            <h3>Word Wrap</h3>
            <p>Wrap long lines inside the editor.</p>
          </div>

          <button
            type="button"
            className={`settings-toggle ${wordWrap ? "enabled" : ""}`}
            onClick={() => setWordWrap(!wordWrap)}
            aria-label="Toggle word wrap"
            aria-pressed={wordWrap}
          >
            <span />
          </button>
        </div>

        <div className="settings-option">
          <div>
            <h3>Auto Save</h3>
            <p>Automatically save your editor preferences.</p>
          </div>

          <button
            type="button"
            className={`settings-toggle ${autoSave ? "enabled" : ""}`}
            onClick={() => setAutoSave(!autoSave)}
            aria-label="Toggle auto save"
            aria-pressed={autoSave}
          >
            <span />
          </button>
        </div>
      </section>

      {/* Reset */}
      <div className="settings-footer">
        <button
          type="button"
          className="settings-reset-btn"
          onClick={handleReset}
        >
          <RotateCcw size={16} />
          Reset to Default
        </button>

        <span className="settings-default-note">
          <Check size={14} />
          Default settings available
        </span>
      </div>

    </main>
  );
}
