
import "./ComplexityAnalysis.css";

interface ComplexityAnalysisProps {
  best?: string;
  average?: string;
  worst?: string;
  space?: string;
}

export default function ComplexityAnalysis({
  best = "O(n)",
  average = "O(n²)",
  worst = "O(n²)",
  space = "O(1)",
}: ComplexityAnalysisProps) {
  return (
    <section className="complexity-analysis">
      <div className="complexity-card">
        <span className="complexity-label">
          TIME COMPLEXITY
        </span>

        <div className="complexity-cases">
          <div>
            <span>Best Case</span>
            <strong>{best}</strong>
          </div>

          <div>
            <span>Average Case</span>
            <strong>{average}</strong>
          </div>

          <div>
            <span>Worst Case</span>
            <strong>{worst}</strong>
          </div>
        </div>
      </div>

      <div className="complexity-card space-card">
        <span className="complexity-label">
          SPACE COMPLEXITY
        </span>

        <strong className="space-value">{space}</strong>

        <span className="space-description">
          Auxiliary Space
        </span>
      </div>
    </section>
  );
}
