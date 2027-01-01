
"use client";

import {
  ChevronDown,
  Code2,
} from "lucide-react";

import {
  CODE_LANGUAGES,
  CODE_TEXT,
  type CodeLanguage,
} from "../constants/code";

import "./CodeHeader.css";

interface CodeHeaderProps {
  language: CodeLanguage;
  onLanguageChange: (language: CodeLanguage) => void;
  algorithmName?: string;
}

export default function CodeHeader({
  language,
  onLanguageChange,
  algorithmName = CODE_TEXT.defaultAlgorithm,
}: CodeHeaderProps) {
  const selectedLanguage = CODE_LANGUAGES.find(
    (item) => item.id === language
  );

  return (
    <section className="code-header">
      <div className="code-header-title">
        <div className="code-header-icon">
          <Code2 size={20} />
        </div>

        <div>
          <h2>{CODE_TEXT.title}</h2>
          <p>{algorithmName}</p>
        </div>
      </div>

      <div className="code-language">
        <label htmlFor="code-language-select">
          {CODE_TEXT.languageLabel}
        </label>

        <div className="code-language-select">
          <select
            id="code-language-select"
            value={language}
            onChange={(e) =>
              onLanguageChange(e.target.value as CodeLanguage)
            }
          >
            {CODE_LANGUAGES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <ChevronDown size={16} />
        </div>
      </div>
    </section>
  );
}
