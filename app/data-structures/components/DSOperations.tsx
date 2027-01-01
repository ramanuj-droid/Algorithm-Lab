
import "./DSOperations.css";

export interface DSOperation {
  name: string;
  description: string;
  steps: string[];
  example?: string;
}

interface DSOperationsProps {
  operations: DSOperation[];
}

export default function DSOperations({
  operations,
}: DSOperationsProps) {
  return (
    <section className="ds-operations">
      <div className="ds-operations-heading">
        <div>
          <span className="ds-section-label">DATA STRUCTURE GUIDE</span>
          <h2>Operations</h2>
          <p>
            Understand the common operations and how they work.
          </p>
        </div>
      </div>

      <div className="ds-operations-list">
        {operations.map((operation, index) => (
          <article
            className="ds-operation-card"
            key={`${operation.name}-${index}`}
          >
            <div className="ds-operation-top">
              <span className="ds-operation-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{operation.name}</h3>
            </div>

            <p className="ds-operation-description">
              {operation.description}
            </p>

            {operation.steps.length > 0 && (
              <div className="ds-operation-steps">
                <h4>How it works</h4>

                <ol>
                  {operation.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {operation.example && (
              <div className="ds-operation-example">
                <span>Example</span>
                <code>{operation.example}</code>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
