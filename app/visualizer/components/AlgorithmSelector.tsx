
"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Network,
  Layers3,
  Zap,
  Puzzle,
  Search,
  Boxes,
} from "lucide-react";
import "./AlgorithmSelector.css";

export interface Algorithm {
  id: string;
  name: string;
  category: string;
}

interface AlgorithmSelectorProps {
  selectedAlgorithm: Algorithm;
  onSelect: (algorithm: Algorithm) => void;
}

const ALGORITHM_CATEGORIES = [
  {
    id: "sorting",
    name: "Sorting",
    icon: Boxes,
    algorithms: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort",
      "Quick Sort",
      "Heap Sort",
    ],
  },
  {
    id: "searching",
    name: "Searching",
    icon: Search,
    algorithms: ["Linear Search", "Binary Search"],
  },
  {
    id: "graphs",
    name: "Graphs",
    icon: Network,
    algorithms: [
      "Breadth First Search",
      "Depth First Search",
      "Dijkstra's Algorithm",
      "A* Search",
    ],
  },
  {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    icon: Layers3,
    algorithms: [
      "Fibonacci",
      "0/1 Knapsack",
      "Longest Common Subsequence",
    ],
  },
  {
    id: "greedy",
    name: "Greedy",
    icon: Zap,
    algorithms: ["Activity Selection", "Huffman Coding"],
  },
  {
    id: "backtracking",
    name: "Backtracking",
    icon: Puzzle,
    algorithms: [
      "N-Queens",
      "Sudoku Solver",
      "Rat in a Maze",
    ],
  },
];

export default function AlgorithmSelector({
  selectedAlgorithm,
  onSelect,
}: AlgorithmSelectorProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "sorting",
  ]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId]
    );
  };

  return (
    <aside className="algorithm-selector">
      <div className="algorithm-selector-heading">
        <h2>Algorithms</h2>
        <p>Choose an algorithm to visualize</p>
      </div>

      <div className="algorithm-category-list">
        {ALGORITHM_CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isExpanded = expandedCategories.includes(category.id);

          return (
            <div className="algorithm-category" key={category.id}>
              <button
                type="button"
                className={`algorithm-category-button ${
                  isExpanded ? "expanded" : ""
                }`}
                onClick={() => toggleCategory(category.id)}
              >
                <span className="algorithm-category-title">
                  <Icon size={17} />
                  <span>{category.name}</span>
                  <span className="algorithm-count">
                    ({category.algorithms.length})
                  </span>
                </span>

                {isExpanded ? (
                  <ChevronUp size={17} />
                ) : (
                  <ChevronDown size={17} />
                )}
              </button>

              {isExpanded && (
                <div className="algorithm-options">
                  {category.algorithms.map((algorithmName) => {
                    const algorithmId = `${category.id}-${algorithmName
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/-$/, "")}`;

                    const isSelected =
                      selectedAlgorithm.id === algorithmId;

                    const algorithm: Algorithm = {
                      id: algorithmId,
                      name: algorithmName,
                      category: category.name,
                    };

                    return (
                      <label
                        key={algorithmId}
                        className={`algorithm-option ${
                          isSelected ? "selected" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="selected-algorithm"
                          checked={isSelected}
                          onChange={() => onSelect(algorithm)}
                        />

                        <span className="custom-radio" />
                        <span>{algorithmName}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
