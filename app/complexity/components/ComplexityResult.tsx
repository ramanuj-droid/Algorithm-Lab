
import {
  Clock3,
  Database,
  Grid3X3,
  Info,
} from "lucide-react";

import "./ComplexityResult.css";

interface ComplexityResultProps {
  time?: string;
  space?: string;
  best?: string;
  average?: string;
  worst?: string;
  algorithmName?: string;
}

export default function ComplexityResult({
  time = "O(n²)",
  space = "O(1)",
  best = "O(n)",
  average = "O(n²)",
  worst = "O(n²)",
  algorithmName = "Bubble Sort",
}: ComplexityResultProps) {
  return (
    <section className="complexity-result-card">
      <div className="complexity-result-heading">
        <Grid3X3 size={22} />
        <h2>Analysis Result</h2>
      </div>

      <div className="complexity-result-metrics">
        <div className="complexity-metric time-metric">
          <div className="complexity-metric-title">
            <Clock3 size={23} />
            <span>Time Complexity</span>
          </div>

          <strong>{time}</strong>
          <span className="complexity-metric-tag">
            Average & Worst Case
          </span>
        </div>

        <div className="complexity-metric space-metric">
          <div className="complexity-metric-title">
            <Database size={23} />
            <span>Space Complexity</span>
          </div>

          <strong>{space}</strong>
          <span className="complexity-metric-tag">
            Auxiliary Space
          </span>
        </div>
      </div>

      <div className="complexity-breakdown">
        <h3>
          <Grid3X3 size={19} />
          Time Complexity Breakdown
        </h3>

        <table>
          <thead>
            <tr>
              <th>Case</th>
              <th>Complexity</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>
                <span className="case-dot best-dot" />
                Best Case
              </td>
              <td>{best}</td>
            </tr>

            <tr>
              <td>
                <span className="case-dot average-dot" />
                Average Case
              </td>
              <td>{average}</td>
            </tr>

            <tr>
              <td>
                <span className="case-dot worst-dot" />
                Worst Case
              </td>
              <td>{worst}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="complexity-result-note">
        <Info size={22} />
        <div>
          <strong>Note</strong>
          <p>
            This is the complexity analysis for {algorithmName}.
          </p>
        </div>
      </div>
    </section>
  );
}
