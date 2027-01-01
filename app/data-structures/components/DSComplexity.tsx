
import {
  Clock3,
  HardDrive,
  Info,
} from "lucide-react";
import "./DSComplexity.css";

export interface DSComplexityRow {
  operation: string;
  best: string;
  average: string;
  worst: string;
}

interface DSComplexityProps {
  title: string;
  description?: string;
  timeComplexity: DSComplexityRow[];
  spaceComplexity: string;
  notes?: string[];
}

export default function DSComplexity({
  title,
  description,
  timeComplexity,
  spaceComplexity,
  notes = [],
}: DSComplexityProps) {
  return (
    <section className="ds-complexity">
      <div className="ds-complexity-heading">
        <h2>{title} Complexity Analysis</h2>
        {description && <p>{description}</p>}
      </div>

      <div className="ds-complexity-card">
        <div className="ds-complexity-card-header">
          <div className="ds-complexity-card-title">
            <Clock3 size={19} />
            <h3>Time Complexity</h3>
          </div>
          <span>Big O Notation</span>
        </div>

        <div className="ds-complexity-table-wrapper">
          <table className="ds-complexity-table">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Best Case</th>
                <th>Average Case</th>
                <th>Worst Case</th>
              </tr>
            </thead>

            <tbody>
              {timeComplexity.map((item) => (
                <tr key={item.operation}>
                  <td>{item.operation}</td>
                  <td>
                    <span className="ds-complexity-value">
                      {item.best}
                    </span>
                  </td>
                  <td>
                    <span className="ds-complexity-value">
                      {item.average}
                    </span>
                  </td>
                  <td>
                    <span className="ds-complexity-value">
                      {item.worst}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ds-space-card">
        <div className="ds-space-icon">
          <HardDrive size={22} />
        </div>

        <div className="ds-space-content">
          <h3>Space Complexity</h3>
          <p>{spaceComplexity}</p>
        </div>
      </div>

      {notes.length > 0 && (
        <div className="ds-complexity-notes">
          <div className="ds-notes-heading">
            <Info size={18} />
            <h3>Important Notes</h3>
          </div>

          <ul>
            {notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
