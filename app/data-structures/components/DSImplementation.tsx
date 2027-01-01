
"use client";

import { useState } from "react";
import {
  Code2,
  Copy,
  Check,
} from "lucide-react";

import "./DSImplementation.css";

export type DSCodeLanguage =
  | "python"
  | "java"
  | "cpp"
  | "javascript";

interface DSImplementationProps {
  codes: Record<DSCodeLanguage, string>;
}

const LANGUAGES: {
  id: DSCodeLanguage;
  label: string;
}[] = [
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "cpp", label: "C++" },
  { id: "javascript", label: "JavaScript" },
];

export default function DSImplementation({
  codes,
}: DSImplementationProps) {
  const [language, setLanguage] =
    useState<DSCodeLanguage>("python");

  const [copied, setCopied] = useState(false);

  const code = codes[language] ?? "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="ds-implementation">

      {/* Heading */}
      <div className="ds-implementation-heading">
        <div>
          <span className="ds-section-label">
            CODE EXAMPLES
          </span>

          <h2>Implementation</h2>

          <p>
            Explore how this data structure is implemented
            in different programming languages.
          </p>
        </div>

        <div className="ds-implementation-icon">
          <Code2 size={23} />
        </div>
      </div>

      {/* Code Card */}
      <div className="ds-code-card">

        {/* Toolbar */}
        <div className="ds-code-toolbar">
          <div className="ds-code-language-tabs">
            {LANGUAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  language === item.id ? "active" : ""
                }
                onClick={() => {
                  setLanguage(item.id);
                  setCopied(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="ds-copy-btn"
            onClick={handleCopy}
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check size={15} />
                Copied
              </>
            ) : (
              <>
                <Copy size={15} />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Code */}
        <div className="ds-code-content">
          <pre>
            <code>{code}</code>
          </pre>
        </div>

        {/* Footer */}
        <div className="ds-code-footer">
          <span>
            Language: {LANGUAGES.find(
              (item) => item.id === language
            )?.label}
          </span>

          <span>Code Example</span>
        </div>

      </div>

    </section>
  );
}
