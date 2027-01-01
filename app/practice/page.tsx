
import PracticeKpi from "./components/PracticeKpi";
import PracticeQuestions from "./components/PracticeQuestions";

import "./practice.css";

export default function PracticePage() {
  return (
    <main className="practice-page">
      {/* Breadcrumb */}
      <div className="practice-breadcrumb">
        <span>Home</span>
        <span className="practice-breadcrumb-separator">›</span>
        <span className="practice-breadcrumb-current">
          Practice
        </span>
      </div>

      {/* Hero */}
      <section className="practice-hero">
        <div className="practice-hero-icon">
          <span>◎</span>
        </div>

        <div>
          <h1>Practice</h1>
          <p>
            Solve coding questions and improve your
            problem-solving skills.
          </p>
        </div>
      </section>

      {/* KPI Cards */}
      <PracticeKpi />

      {/* Questions */}
      <PracticeQuestions />
    </main>
  );
}
