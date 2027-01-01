"use client";

import { useState } from "react";

import VisualiserHeader from "../components/VisualiserHeader";
import CodeHeader from "./components/CodeHeader";
import CodeEditor from "./components/CodeEditor";

import type { CodeLanguage } from "./constants/code";

export default function CodePage() {
  const [language, setLanguage] = useState<CodeLanguage>("python");

  return (
    <div className="code-page">
      <VisualiserHeader />

      <CodeHeader
        language={language}
        onLanguageChange={setLanguage}
      />

      <CodeEditor language={language} />
    </div>
  );
}