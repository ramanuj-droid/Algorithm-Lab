"use client";

import { useState } from "react";
import {  Maximize2,  RotateCcw,  Shuffle,
  Play,  Pause,  SkipBack,  SkipForward,
  Gauge,  Pencil,  Check,  X,
} from "lucide-react";
import type { Algorithm } from "./AlgorithmSelector";
import "./VisualizationWorkspace.css";

interface VisualizationWorkspaceProps {
  selectedAlgorithm: Algorithm;
}

const INITIAL_ARRAY = [45, 25, 75, 35, 90, 15, 60, 50, 80, 30];

export default function VisualizationWorkspace({
  selectedAlgorithm,
}: VisualizationWorkspaceProps) {
  const [array, setArray] = useState(INITIAL_ARRAY);
  const [inputValue, setInputValue] = useState(INITIAL_ARRAY.join(", "));
  const [isEditing, setIsEditing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState("1x");

  const totalSteps = 40;

  const resetSimulation = () => {
    setArray([...INITIAL_ARRAY]);
    setInputValue(INITIAL_ARRAY.join(", "));
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const randomizeArray = () => {
    const newArray = Array.from(
      { length: 10 },
      () => Math.floor(Math.random() * 90) + 10
    );

    setArray(newArray);
    setInputValue(newArray.join(", "));
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const applyInputArray = () => {
    const values = inputValue
      .split(",")
      .map((value) => value.trim());

    if (
      values.length < 2 ||
      values.length > 30 ||
      values.some((value) => value === "") ||
      values.some((value) => !/^-?\d+$/.test(value))
    ) {
      return;
    }

    const parsedArray = values.map(Number);

    if (
      parsedArray.some(
        (value) => !Number.isSafeInteger(value) || Math.abs(value) > 999
      )
    ) {
      return;
    }

    setArray(parsedArray);
    setInputValue(parsedArray.join(", "));
    setCurrentStep(0);
    setIsPlaying(false);
    setIsEditing(false);
  };

  const previousStep = () => {
    setIsPlaying(false);
    setCurrentStep((previous) => Math.max(0, previous - 1));
  };

  const nextStep = () => {
    setIsPlaying(false);
    setCurrentStep((previous) =>
      Math.min(totalSteps, previous + 1)
    );
  };

  const togglePlay = () => {
    if (currentStep >= totalSteps) {
      setCurrentStep(0);
    }

    setIsPlaying((previous) => !previous);
  };

  return (
    <section className="visualization-workspace">

      {/* Workspace Header */}
      <div className="visualization-topbar">
        <div>
          <h2>{selectedAlgorithm.name}</h2>
          <p>{selectedAlgorithm.category} Algorithm</p>
        </div>

        <button
          className="visualization-icon-button"
          title="Fullscreen"
          type="button"
          onClick={() => {
            document
              .querySelector(".visualization-stage")
              ?.requestFullscreen();
          }}
        >
          <Maximize2 size={17} />
        </button>
      </div>

      {/* Visualization Canvas */}
      <div className="visualization-stage">
        <div className="visualization-stage-label">
          <span>Visualization Canvas</span>

          <span className="simulation-status">
            <span className="status-dot" />
            {isPlaying ? "Playing" : "Ready"}
          </span>
        </div>

        <div className="visualization-bars">
          {array.map((value, index) => (
            <div
              className="visualization-bar-wrapper"
              key={index}
            >
              <div
                className="visualization-bar"
                style={{
                  height: `${Math.max(
                    8,
                    (Math.abs(value) / 999) * 100
                  )}%`,
                }}
              />

              <span className="visualization-bar-value">
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="visualization-axis">
          <span>Array Elements</span>
          <span>Value</span>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="playback-panel">
        <div className="playback-top">
          <div className="playback-title">
            <h3>Playback Controls</h3>
            <span>
              Step {currentStep} / {totalSteps}
            </span>
          </div>

          <div className="playback-speed">
            <Gauge size={15} />

            <select
              value={speed}
              onChange={(event) => setSpeed(event.target.value)}
              aria-label="Playback speed"
            >
              <option value="0.5x">0.5x</option>
              <option value="1x">1x</option>
              <option value="1.5x">1.5x</option>
              <option value="2x">2x</option>
              <option value="3x">3x</option>
            </select>
          </div>
        </div>

        <div className="playback-progress">
          <div
            className="playback-progress-fill"
            style={{
              width: `${(currentStep / totalSteps) * 100}%`,
            }}
          />
        </div>

        <div className="playback-bottom">
          <div className="playback-buttons">
            <button
              type="button"
              className="playback-control-button"
              onClick={resetSimulation}
              title="Reset"
            >
              <RotateCcw size={17} />
            </button>

            <button
              type="button"
              className="playback-control-button"
              onClick={previousStep}
              disabled={currentStep === 0}
              title="Previous step"
            >
              <SkipBack size={17} />
            </button>

            <button
              type="button"
              className="playback-play-button"
              onClick={togglePlay}
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause size={19} fill="currentColor" />
              ) : (
                <Play size={19} fill="currentColor" />
              )}
            </button>

            <button
              type="button"
              className="playback-control-button"
              onClick={nextStep}
              disabled={currentStep === totalSteps}
              title="Next step"
            >
              <SkipForward size={17} />
            </button>
          </div>

          <button
            type="button"
            className="visualization-action-button"
            onClick={randomizeArray}
          >
            <Shuffle size={15} />
            Randomize
          </button>
        </div>
      </div>

      {/* Editable Input Array */}
      <div className="visualization-input-panel">
        <div className="visualization-input-heading">
          <div>
            <h3>Input Array</h3>
            <p>Enter comma-separated numbers (2–30 elements).</p>
          </div>

          {!isEditing ? (
            <button
              type="button"
              className="input-edit-button"
              onClick={() => setIsEditing(true)}
            >
              <Pencil size={14} />
              Edit
            </button>
          ) : (
            <div className="input-edit-actions">
              <button
                type="button"
                className="input-save-button"
                onClick={applyInputArray}
                title="Apply array"
              >
                <Check size={15} />
              </button>

              <button
                type="button"
                className="input-cancel-button"
                onClick={() => {
                  setInputValue(array.join(", "));
                  setIsEditing(false);
                }}
                title="Cancel editing"
              >
                <X size={15} />
              </button>
            </div>
          )}
        </div>

        <input
          type="text"
          className="visualization-input"
          value={inputValue}
          readOnly={!isEditing}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              applyInputArray();
            }
            if (event.key === "Escape") {
              setInputValue(array.join(", "));
              setIsEditing(false);
            }
          }}
          placeholder="45, 25, 75, 35, 90"
        />

        <div className="visualization-input-footer">
          <span>{array.length} elements</span>

          <button
            type="button"
            className="input-reset-button"
            onClick={resetSimulation}
          >
            <RotateCcw size={13} />
            Reset Default
          </button>
        </div>
      </div>
    </section>
  );
}