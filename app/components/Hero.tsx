
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

import "./Hero.css";

const HOME_TABS = [
  { label: "Overview", href: "/" },
  { label: "Visualizer", href: "/visualizer" },
  { label: "Complexity", href: "/complexity" },
  { label: "Data Structures", href: "/data-structures/arrays" },
];

export default function Hero() {
  const pathname = usePathname();

  const activeTab =
    HOME_TABS.find((tab) => tab.href === pathname)?.label ??
    "Overview";

  return (
    <section className="hero-section">
      <div className="hero-main">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Interactive DSA Learning Platform</span>
          </div>

          <h1>
            Understand Algorithms.
            <br />
            <span>Visualize Every Step.</span>
          </h1>

          <p>
            Explore algorithms, analyze complexity, and
            understand data structures through interactive
            visualizations.
          </p>

          <Link href="/visualizer" className="hero-cta">
            Explore Visualizer
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Right Illustration */}
        <div className="hero-image">
          <Image
            src="/hero.png"
            alt="Algo Lab algorithm visualization illustration"
            width={480}
            height={320}
            priority
            className="hero-illustration"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="hero-tabs">
        {HOME_TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`hero-tab ${
              activeTab === tab.label ? "active" : ""
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
