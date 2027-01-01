"use client";

import { useState } from "react";
import {  Scale,  Shuffle,  Play,  Pause,
  SkipBack,  SkipForward,  Gauge,
  ArrowLeftRight,  Clock3,  Repeat2,
} from "lucide-react";
import "./CompareWorkspace.css";

const ALGORITHMS = [
  "Bubble Sort",
  "Selection Sort",
  "Insertion Sort",
  "Merge Sort",
  "Quick Sort",
  "Heap Sort",
];

const DEFAULT_ARRAY = [45, 25, 75, 35, 90, 15, 60, 50, 80, 30];

interface AlgorithmPanelProps {
  label: string;
  algorithm: string;
  setAlgorithm: (value: string) => void;
  color: "purple" | "blue";
}

function AlgorithmPanel({
  label,
  algorithm,
  setAlgorithm,
  color,
}: AlgorithmPanelProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState("1x");

  const totalSteps = 45;

  const reset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  const previous = () => {
    setIsPlaying(false);
    setStep((previous) => Math.max(0, previous - 1));
  };

  const next = () => {
    setIsPlaying(false);
    setStep((previous) => Math.min(totalSteps, previous + 1));
  };

  const togglePlay = () => {
    if (step >= totalSteps) setStep(0);
    setIsPlaying((previous) => !previous);
  };

  const complexity =
    algorithm === "Merge Sort" || algorithm === "Heap Sort"
      ? "O(n log n)"
      : algorithm === "Quick Sort"
        ? "O(n log n)"
        : "O(n²)";

  return (
    <div className={`compare-algorithm-card ${color}`}>
      <div className="compare-algorithm-heading">
        <span className="algorithm-label">{label}</span>

        <select
          value={algorithm}
          onChange={(event) => {
            setAlgorithm(event.target.value);
            reset();
          }}
          aria-label={`Select ${label}`}
        >
          {ALGORITHMS.map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="compare-chart">
        {DEFAULT_ARRAY.map((value, index) => (
          <div className="compare-bar-wrapper" key={index}>
            <span className="compare-bar-value">{value}</span>
            <div
              className="compare-bar"
              style={{ height: `${value}%` }}
            />
          </div>
        ))}
      </div>

      <div className="compare-playback">
        <div className="compare-playback-buttons">
          <button
            type="button"
            onClick={reset}
            title="Reset"
          >
            <SkipBack size={16} />
          </button>

          <button
            type="button"
            onClick={previous}
            disabled={step === 0}
            title="Previous step"
          >
            <SkipBack size={16} />
          </button>

          <button
            type="button"
            className="compare-play-button"
            onClick={togglePlay}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause size={17} fill="currentColor" />
            ) : (
              <Play size={17} fill="currentColor" />
            )}
          </button>

          <button
            type="button"
            onClick={next}
            disabled={step === totalSteps}
            title="Next step"
          >
            <SkipForward size={16} />
          </button>
        </div>

        <div className="compare-step-info">
          <span>Step {step} / {totalSteps}</span>
        </div>
      </div>

      <div className="compare-progress">
        <div
          className="compare-progress-fill"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      <div className="compare-card-footer">
        <div className="compare-speed">
          <Gauge size={14} />

          <select
            value={speed}
            onChange={(event) => setSpeed(event.target.value)}
            aria-label={`${label} playback speed`}
          >
            <option value="0.5x">0.5x</option>
            <option value="1x">1x</option>
            <option value="1.5x">1.5x</option>
            <option value="2x">2x</option>
            <option value="3x">3x</option>
          </select>
        </div>

        <div className="compare-metrics">
          <div className="compare-metric">
            <ArrowLeftRight size={17} />
            <div>
              <span>Comparisons</span>
              <strong>0</strong>
            </div>
          </div>

          <div className="compare-metric">
            <Repeat2 size={17} />
            <div>
              <span>Swaps</span>
              <strong>0</strong>
            </div>
          </div>

          <div className="compare-metric">
            <Clock3 size={17} />
            <div>
              <span>Time Complexity</span>
              <strong>{complexity}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompareWorkspace() {
  const [algorithmA, setAlgorithmA] = useState("Bubble Sort");
  const [algorithmB, setAlgorithmB] = useState("Quick Sort");

  const [inputArray, setInputArray] = useState(
    DEFAULT_ARRAY.join(", ")
  );

  const [array, setArray] = useState(DEFAULT_ARRAY);
  const [isEditing, setIsEditing] = useState(false);
  const [inputError, setInputError] = useState("");

  const applyArray = () => {
    const values = inputArray.split(",").map((value) => value.trim());

    if (
      values.length < 2 ||
      values.length > 30 ||
      values.some((value) => !/^-?\d+$/.test(value))
    ) {
      setInputError("Enter 2–30 valid comma-separated integers.");
      return;
    }

    const parsed = values.map(Number);

    if (
      parsed.some(
        (value) => !Number.isSafeInteger(value) || Math.abs(value) > 999
      )
    ) {
      setInputError("Numbers must be between -999 and 999.");
      return;
    }

    setArray(parsed);
    setInputArray(parsed.join(", "));
    setInputError("");
    setIsEditing(false);
  };

  const randomizeArray = () => {
    const newArray = Array.from(
      { length: 10 },
      () => Math.floor(Math.random() * 90) + 10
    );

    setArray(newArray);
    setInputArray(newArray.join(", "));
    setInputError("");
  };

  return (
    <section className="compare-workspace">

      {/* Page Heading */}
      <div className="compare-page-heading">
        <div className="compare-heading-content">
          <div className="compare-heading-icon">
            <Scale size={29} />
          </div>

          <div>
            <h1>Algorithm Compare</h1>
            <p>
              Run two algorithms side by side and compare their
              operations, complexity and performance.
            </p>
          </div>
        </div>

        {/* Shared Input */}
        <div className="compare-shared-input">
          <label htmlFor="compare-array-input">
            Input Array
          </label>

          <div className="compare-input-row">
            <input
              id="compare-array-input"
              type="text"
              value={inputArray}
              readOnly={!isEditing}
              onChange={(event) => {
                setInputArray(event.target.value);
                setInputError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") applyArray();
                if (event.key === "Escape") {
                  setInputArray(array.join(", "));
                  setIsEditing(false);
                  setInputError("");
                }
              }}
            />

            {isEditing ? (
              <>
                <button
                  type="button"
                  className="compare-apply-button"
                  onClick={applyArray}
                >
                  Apply
                </button>

                <button
                  type="button"
                  className="compare-randomize-button"
                  onClick={randomizeArray}
                  title="Randomize array"
                >
                  <Shuffle size={17} />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="compare-apply-button"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="compare-randomize-button"
                  onClick={randomizeArray}
                  title="Randomize array"
                >
                  <Shuffle size={17} />
                </button>
              </>
            )}
          </div>

          {inputError && (
            <p className="compare-input-error">{inputError}</p>
          )}
        </div>
      </div>

      {/* Side-by-Side Algorithms */}
      <div className="compare-algorithms-grid">
        <AlgorithmPanel
          label="Algorithm A"
          algorithm={algorithmA}
          setAlgorithm={setAlgorithmA}
          color="purple"
        />

        <AlgorithmPanel
          label="Algorithm B"
          algorithm={algorithmB}
          setAlgorithm={setAlgorithmB}
          color="blue"
        />
      </div>
    </section>
  );
}