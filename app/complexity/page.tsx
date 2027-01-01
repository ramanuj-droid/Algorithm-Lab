
"use client";

import { useState } from "react";

import ComplexityInput from "./components/ComplexityInput";
import ComplexityResult from "./components/ComplexityResult";

import "./complexity.css";

export default function ComplexityPage() {
  const [analysis, setAnalysis] = useState({
    time: "O(n²)",
    space: "O(1)",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    algorithmName: "Bubble Sort",
  });

  const handleAnalyze = (code: string, language: string) => {
    // Placeholder until the complexity analysis engine is connected.
    console.log("Code:", code);
    console.log("Language:", language);
  };

  return (
    <main className="complexity-page">
      {/* Breadcrumb */}
      <div className="complexity-page-breadcrumb">
        <span>Home</span>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">
          Complexity Analyzer
        </span>
      </div>

      {/* Page Heading */}
      <section className="complexity-page-hero">
        <div className="complexity-page-hero-icon">
          <span>∑</span>
        </div>

        <div>
          <h1>Complexity Analyzer</h1>
          <p>
            Analyze the time and space complexity of your algorithm.
          </p>
        </div>
      </section>

      {/* Main Workspace */}
      <section className="complexity-workspace">
        <ComplexityInput onAnalyze={handleAnalyze} />

        <ComplexityResult
          time={analysis.time}
          space={analysis.space}
          best={analysis.best}
          average={analysis.average}
          worst={analysis.worst}
          algorithmName={analysis.algorithmName}
        />
      </section>
    </main>
  );
}
