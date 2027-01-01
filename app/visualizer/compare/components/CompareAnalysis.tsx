"use client";

import {
  ChartNoAxesCombined,
  BarChart3,
} from "lucide-react";
import "./CompareAnalysis.css";

const PERFORMANCE_DATA = [
  {
    metric: "Time Complexity (Best)",
    bubble: "O(n)",
    quick: "O(n log n)",
  },
  {
    metric: "Time Complexity (Average)",
    bubble: "O(n²)",
    quick: "O(n log n)",
  },
  {
    metric: "Time Complexity (Worst)",
    bubble: "O(n²)",
    quick: "O(n²)",
  },
  {
    metric: "Space Complexity",
    bubble: "O(1)",
    quick: "O(log n)",
  },
  {
    metric: "Comparisons (n = 10)",
    bubble: "45",
    quick: "24",
  },
  {
    metric: "Swaps (n = 10)",
    bubble: "30",
    quick: "12",
  },
];

const OPERATION_DATA = [
  {
    label: "Comparisons",
    bubble: 45,
    quick: 24,
  },
  {
    label: "Swaps",
    bubble: 30,
    quick: 12,
  },
];

export default function CompareAnalysis() {
  const maxValue = 50;

  return (
    <section className="compare-analysis">

      {/* Performance Comparison Table */}
      <div className="compare-analysis-card performance-card">
        <div className="compare-analysis-heading">
          <ChartNoAxesCombined size={21} />
          <h2>Performance Comparison</h2>
        </div>

        <div className="performance-table-wrapper">
          <table className="performance-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th className="bubble-column">Bubble Sort</th>
                <th className="quick-column">Quick Sort</th>
              </tr>
            </thead>

            <tbody>
              {PERFORMANCE_DATA.map((item) => (
                <tr key={item.metric}>
                  <td>{item.metric}</td>
                  <td>{item.bubble}</td>
                  <td>{item.quick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operation Comparison Chart */}
      <div className="compare-analysis-card operation-card">
        <div className="compare-analysis-heading operation-heading">
          <div>
            <BarChart3 size={21} />
            <h2>Operation Comparison</h2>
            <span>(n = 10)</span>
          </div>

          <div className="operation-legend">
            <span>
              <i className="legend-purple" />
              Bubble Sort
            </span>

            <span>
              <i className="legend-blue" />
              Quick Sort
            </span>
          </div>
        </div>

        <div className="operation-chart">
          <div className="operation-y-axis">
            {[50, 40, 30, 20, 10, 0].map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>

          <div className="operation-chart-content">
            <div className="operation-grid-lines">
              {[0, 1, 2, 3, 4, 5].map((line) => (
                <span key={line} />
              ))}
            </div>

            <div className="operation-groups">
              {OPERATION_DATA.map((item) => (
                <div className="operation-group" key={item.label}>
                  <div className="operation-bars">
                    <div className="operation-bar-item">
                      <span>{item.bubble}</span>
                      <div
                        className="operation-bar bubble-bar"
                        style={{
                          height: `${(item.bubble / maxValue) * 100}%`,
                        }}
                      />
                    </div>

                    <div className="operation-bar-item">
                      <span>{item.quick}</span>
                      <div
                        className="operation-bar quick-bar"
                        style={{
                          height: `${(item.quick / maxValue) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  <span className="operation-label">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}