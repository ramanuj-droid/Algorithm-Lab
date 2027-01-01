
"use client";

import { useState } from "react";
import VisualiserHeader from "./components/VisualiserHeader";
import AlgorithmSelector, { type Algorithm,} from "./components/AlgorithmSelector";
import VisualizationWorkspace from "./components/VisualizationWorkspace";
import "./visual.css";

const DEFAULT_ALGORITHM: Algorithm = {
  id: "sorting-bubble-sort",
  name: "Bubble Sort",
  category: "Sorting",
};

export default function VisualizerPage() {
  const [selectedAlgorithm, setSelectedAlgorithm] =
    useState<Algorithm>(DEFAULT_ALGORITHM);

  return (
    <div className="visualizer-page">
      <VisualiserHeader />

      <div className="visualizer-layout">
        <AlgorithmSelector
          selectedAlgorithm={selectedAlgorithm}
          onSelect={setSelectedAlgorithm}
        />

        <VisualizationWorkspace
          selectedAlgorithm={selectedAlgorithm}
        />
      </div>
    </div>
  );
}
