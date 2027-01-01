
"use client";

import {
  ALGORITHM_CODE,
  CODE_LANGUAGES,
  type CodeLanguage,
} from "../constants/code";

import "./CodeEditor.css";

interface CodeEditorProps {
  language: CodeLanguage;
}

export default function CodeEditor({
  language,
}: CodeEditorProps) {
  const code = ALGORITHM_CODE[language];

  const extension = CODE_LANGUAGES.find(
    (item) => item.id === language
  )?.extension;

  const lines = code.split("\n");

  return (
    <section className="code-editor">
      <div className="code-editor-topbar">
        <div className="code-editor-file">
          <span className="code-file-dot" />
          <span>main.{extension}</span>
        </div>

        <span className="code-editor-language">
          {CODE_LANGUAGES.find(
            (item) => item.id === language
          )?.name}
        </span>
      </div>

      <div className="code-editor-content">
        <div className="code-line-numbers">
          {lines.map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>

        <pre className="code-editor-pre">
          <code>{code}</code>
        </pre>
      </div>
    </section>
  );
}
