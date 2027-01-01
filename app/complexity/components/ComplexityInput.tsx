
"use client";

import { useState } from "react";
import {
  Code2,
  Play,
  Trash2,
  ChevronDown,
} from "lucide-react";

import "./ComplexityInput.css";

const LANGUAGES = [
  "Python",
  "JavaScript",
  "Java",
  "C",
  "C++",
  "C#",
];

const DEFAULT_CODE = `def bubble_sort(arr):
    n = len(arr)

    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]

    return arr

arr = [45, 25, 75, 35, 15]
bubble_sort(arr)`;

interface ComplexityInputProps {
  onAnalyze: (code: string, language: string) => void;
}

export default function ComplexityInput({
  onAnalyze,
}: ComplexityInputProps) {
  const [language, setLanguage] = useState("Python");
  const [code, setCode] = useState(DEFAULT_CODE);

  const handleClear = () => {
    setCode("");
  };

  return (
    <section className="complexity-input-card">
      <div className="complexity-input-header">
        <div className="complexity-input-title">
          <Code2 size={23} />
          <h2>Enter Your Algorithm</h2>
        </div>

        <div className="complexity-language">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {LANGUAGES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown size={16} />
        </div>
      </div>

      <div className="complexity-code-editor">
        <div className="complexity-line-numbers">
          {code.split("\n").map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          placeholder="Enter your algorithm code here..."
        />
      </div>

      <div className="complexity-input-actions">
        <button
          className="complexity-analyze-btn"
          onClick={() => onAnalyze(code, language)}
          disabled={!code.trim()}
        >
          <Play size={18} fill="currentColor" />
          Analyze Complexity
        </button>

        <button
          className="complexity-clear-btn"
          onClick={handleClear}
        >
          <Trash2 size={18} />
          Clear
        </button>
      </div>
    </section>
  );
}
