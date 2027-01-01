
import {
  CheckCircle2,
  Target,
  Flame,
  Trophy,
} from "lucide-react";

import "./PracticeKpi.css";

const KPI_DATA = [
  {
    title: "Total Questions",
    value: "120",
    subtitle: "Available to practice",
    icon: Target,
    color: "purple",
  },
  {
    title: "Solved",
    value: "48",
    subtitle: "Questions completed",
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "Current Streak",
    value: "5 Days",
    subtitle: "Keep it going",
    icon: Flame,
    color: "orange",
  },
  {
    title: "Accuracy",
    value: "82%",
    subtitle: "Overall success rate",
    icon: Trophy,
    color: "blue",
  },
];

export default function PracticeKpi() {
  return (
    <section className="practice-kpi-grid">
      {KPI_DATA.map((item) => {
        const Icon = item.icon;

        return (
          <div
            className={`practice-kpi-card ${item.color}`}
            key={item.title}
          >
            <div className="practice-kpi-top">
              <div className="practice-kpi-icon">
                <Icon size={21} />
              </div>
            </div>

            <div className="practice-kpi-info">
              <span>{item.title}</span>
              <h2>{item.value}</h2>
              <p>{item.subtitle}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
