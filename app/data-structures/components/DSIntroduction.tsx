
import "./DSIntroduction.css";

interface DSIntroductionProps {
  title: string;
  description: string;
  definition: string;
  keyPoints: string[];
  image?: string;
  imageAlt?: string;
}

export default function DSIntroduction({ title, description, definition, keyPoints, image, imageAlt,
}: DSIntroductionProps) {
  return (
    <section className="ds-introduction">

      {/* Introduction */}
      <div className="ds-intro-card">
        <div className="ds-content-heading">
          <span className="ds-heading-line" />
          <h2>Introduction</h2>
        </div>

        <p className="ds-intro-description">
          {description}
        </p>

        {image && (
          <div className="ds-intro-image">
            <img src={image} alt={imageAlt || `${title} data structure diagram`}
            />
          </div>
        )}
      </div>

      {/* Definition */}
      <div className="ds-definition-card">
        <div className="ds-content-heading">
          <span className="ds-heading-line" />
          <h2>What is {title}?</h2>
        </div>

        <p>{definition}</p>
      </div>

      {/* Key Points */}
      <div className="ds-keypoints-card">
        <div className="ds-content-heading">
          <span className="ds-heading-line" />
          <h2>Key Concepts</h2>
        </div>

        <ul className="ds-keypoints-list">
          {keyPoints.map((point, index) => (
            <li key={index}>
              <span className="ds-keypoint-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}