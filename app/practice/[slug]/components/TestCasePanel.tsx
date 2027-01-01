"use client";

import { useState } from "react";
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Play,
  Plus,
} from "lucide-react";

import "./TestCasePanel.css";

export interface TestCase {
  id: number;
  input: string;
  expectedOutput: string;
}

interface TestCasePanelProps {
  testCases: TestCase[];
  output?: string;
  status?: "idle" | "success" | "error";
  onRunTest?: (input: string) => void;
}

export default function TestCasePanel({
  testCases,
  output = "",
  status = "idle",
  onRunTest,
}: TestCasePanelProps) {
  const [activeTab, setActiveTab] = useState<"testcases" | "custom">(
    "testcases"
  );

  const [selectedCase, setSelectedCase] = useState(0);
  const [customInput, setCustomInput] = useState("");

  const currentCase = testCases[selectedCase];

  const handleRunCustom = () => {
    onRunTest?.(customInput);
  };

  return (
    <section className="test-case-panel">

      {/* Header */}
      <div className="test-panel-header">
        <div className="test-panel-title">
          <Terminal size={18} />
          <h2>Test Cases & Output</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="test-panel-tabs">
        <button
          className={activeTab === "testcases" ? "active" : ""}
          onClick={() => setActiveTab("testcases")}
          type="button"
        >
          Test Cases
        </button>

        <button
          className={activeTab === "custom" ? "active" : ""}
          onClick={() => setActiveTab("custom")}
          type="button"
        >
          Custom Input
        </button>
      </div>

      {/* Test Cases */}
      {activeTab === "testcases" && (
        <div className="test-panel-content">

          <div className="test-case-selector">
            {testCases.map((testCase, index) => (
              <button
                key={testCase.id}
                className={
                  selectedCase === index ? "selected" : ""
                }
                onClick={() => setSelectedCase(index)}
                type="button"
              >
                Case {index + 1}
              </button>
            ))}
          </div>

          {currentCase ? (
            <div className="test-case-details">
              <div className="test-case-field">
                <label>Input</label>
                <pre>{currentCase.input}</pre>
              </div>

              <div className="test-case-field">
                <label>Expected Output</label>
                <pre>{currentCase.expectedOutput}</pre>
              </div>
            </div>
          ) : (
            <p className="test-empty">
              No test cases available.
            </p>
          )}

        </div>
      )}

      {/* Custom Input */}
      {activeTab === "custom" && (
        <div className="test-panel-content custom-input-content">
          <label htmlFor="custom-test-input">
            Enter your custom input
          </label>

          <textarea
            id="custom-test-input"
            value={customInput}
            onChange={(event) =>
              setCustomInput(event.target.value)
            }
            placeholder="Enter input here..."
            spellCheck={false}
          />

          <button
            className="run-custom-btn"
            onClick={handleRunCustom}
            type="button"
          >
            <Play size={14} />
            Run Custom Input
          </button>
        </div>
      )}

      {/* Output */}
      <div className="test-output-section">
        <div className="test-output-heading">
          <h3>Output</h3>

          {status === "success" && (
            <span className="output-status success">
              <CheckCircle2 size={14} />
              Accepted
            </span>
          )}

          {status === "error" && (
            <span className="output-status error">
              <XCircle size={14} />
              Error
            </span>
          )}
        </div>

        <div className="test-output-box">
          {output ? (
            <pre>{output}</pre>
          ) : (
            <span className="output-placeholder">
              Run your code to see the output here.
            </span>
          )}
        </div>
      </div>

    </section>
  );
}