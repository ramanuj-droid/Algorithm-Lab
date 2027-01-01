import {
  FileText,
  Lightbulb,
  BookOpen,
} from "lucide-react";

import "./ProblemDescription.css";

interface Example {
  input: string;
  output: string;
  explanation?: string;
}

interface ProblemDescriptionProps {
  description: string;
  examples: Example[];
  constraints: string[];
  hints?: string[];
}

export default function ProblemDescription({
  description,
  examples,
  constraints,
  hints = [],
}: ProblemDescriptionProps) {
  return (
    <section className="problem-description">

      {/* Problem Statement */}
      <div className="description-section">
        <div className="description-heading">
          <FileText size={19} />
          <h2>Problem Statement</h2>
        </div>

        <p className="problem-statement">
          {description}
        </p>
      </div>

      {/* Examples */}
      <div className="description-section">
        <div className="description-heading">
          <BookOpen size={19} />
          <h2>Examples</h2>
        </div>

        <div className="examples-list">
          {examples.map((example, index) => (
            <div className="example-card" key={index}>
              <h3>Example {index + 1}</h3>

              <div className="example-content">
                <div className="example-item">
                  <span>Input</span>
                  <code>{example.input}</code>
                </div>

                <div className="example-item">
                  <span>Output</span>
                  <code>{example.output}</code>
                </div>

                {example.explanation && (
                  <div className="example-explanation">
                    <span>Explanation</span>
                    <p>{example.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Constraints */}
      <div className="description-section">
        <div className="description-heading">
          <h2>Constraints</h2>
        </div>

        <ul className="constraints-list">
          {constraints.map((constraint, index) => (
            <li key={index}>
              <code>{constraint}</code>
            </li>
          ))}
        </ul>
      </div>

      {/* Hints */}
      {hints.length > 0 && (
        <div className="description-section hints-section">
          <div className="description-heading">
            <Lightbulb size={19} />
            <h2>Hints</h2>
          </div>

          <ul className="hints-list">
            {hints.map((hint, index) => (
              <li key={index}>{hint}</li>
            ))}
          </ul>
        </div>
      )}

    </section>
  );
}