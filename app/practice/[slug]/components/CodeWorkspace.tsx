"use client";

import { useState } from "react";
import {
  Code2,
  Play,
  Send,
  RotateCcw,
  ChevronDown,
  Maximize2,
} from "lucide-react";

import {
  CODE_LANGUAGES,
  ALGORITHM_CODE,
  type CodeLanguage,
} from "../../constants/code";

import "./CodeWorkspace.css";

interface CodeWorkspaceProps {
  initialLanguage?: CodeLanguage;
  onRun?: (code: string, language: CodeLanguage) => void;
  onSubmit?: (code: string, language: CodeLanguage) => void;
}

export default function CodeWorkspace({
  initialLanguage = "python",
  onRun,
  onSubmit,
}: CodeWorkspaceProps) {
  const [language, setLanguage] =
    useState<CodeLanguage>(initialLanguage);

  const [code, setCode] = useState(
    ALGORITHM_CODE[initialLanguage]
  );

  const handleLanguageChange = (value: CodeLanguage) => {
    setLanguage(value);
    setCode(ALGORITHM_CODE[value]);
  };

  const handleReset = () => {
    setCode(ALGORITHM_CODE[language]);
  };

  const handleRun = () => {
    onRun?.(code, language);
  };

  const handleSubmit = () => {
    onSubmit?.(code, language);
  };

  return (
    <section className="code-workspace">

      {/* Header */}
      <div className="code-workspace-header">
        <div className="code-workspace-title">
          <div className="code-workspace-icon">
            <Code2 size={19} />
          </div>

          <div>
            <h2>Code Workspace</h2>
            <p>Write your solution here</p>
          </div>
        </div>

        <button
          className="code-reset-btn"
          onClick={handleReset}
          title="Reset code"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* Toolbar */}
      <div className="code-toolbar">
        <div className="code-language-select">
          <select
            value={language}
            onChange={(event) =>
              handleLanguageChange(
                event.target.value as CodeLanguage
              )
            }
            aria-label="Select programming language"
          >
            {CODE_LANGUAGES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <ChevronDown size={15} />
        </div>

        <span className="code-editor-label">
          Solution
        </span>

        <button
          className="code-fullscreen-btn"
          title="Fullscreen editor"
          type="button"
        >
          <Maximize2 size={16} />
        </button>
      </div>

      {/* Editor */}
      <div className="code-editor-container">
        <div className="code-line-numbers" aria-hidden="true">
          {code.split("\n").map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>

        <textarea
          className="code-editor-input"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label="Write your solution"
        />
      </div>

      {/* Footer */}
      <div className="code-workspace-footer">
        <span className="code-language-info">
          {CODE_LANGUAGES.find(
            (item) => item.id === language
          )?.name} selected
        </span>

        <div className="code-action-buttons">
          <button
            className="code-run-btn"
            onClick={handleRun}
            type="button"
          >
            <Play size={15} />
            Run Code
          </button>

          <button
            className="code-submit-btn"
            onClick={handleSubmit}
            type="button"
          >
            <Send size={15} />
            Submit
          </button>
        </div>
      </div>

    </section>
  );
}