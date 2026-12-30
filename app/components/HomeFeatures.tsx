
import Link from "next/link";
import {
  PlayCircle,
  ChartNoAxesCombined,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

import "./HomeFeatures.css";

const FEATURES = [
  {
    title: "Algorithm Visualizer",
    description:
      "Watch algorithms execute step by step. Understand how sorting, searching and graph algorithms work.",
    icon: PlayCircle,
    href: "/visualizer",
    label: "Explore Algorithms",
    number: "01",
  },
  {
    title: "Complexity Analyser",
    description:
      "Understand time and space complexity through mathematical analysis and performance comparisons.",
    icon: ChartNoAxesCombined,
    href: "/complexity",
    label: "Analyse Complexity",
    number: "02",
  },
  {
    title: "Data Structures",
    description:
      "Explore arrays, linked lists, trees, graphs and other structures through interactive operations.",
    icon: Layers3,
    href: "/data-structures/arrays",
    label: "Explore Structures",
    number: "03",
  },
];

export default function HomeFeatures() {
  return (
    <section className="home-features">
      <div className="features-heading">
        <div>
          <span className="features-eyebrow">
            EXPLORE ALGO LAB
          </span>

          <h2>Everything you need to master DSA</h2>

          <p>
            Learn concepts, visualize execution and
            understand algorithm performance.
          </p>
        </div>
      </div>

      <div className="features-grid">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
              href={feature.href}
              className="feature-card"
              key={feature.number}
            >
              <div className="feature-card-top">
                <div className="feature-icon">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <span className="feature-number">
                  {feature.number}
                </span>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="feature-card-bottom">
                <span>{feature.label}</span>

                <ArrowUpRight size={18} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
