
import Link from "next/link";
import {
  ChevronRight,
  Home,
  ArrowLeft,
  CircleHelp,
} from "lucide-react";

import type { Difficulty } from "../constants/question";

import "./ProblemHeader.css";

interface ProblemHeaderProps {
  title: string;
  difficulty: Difficulty;
  topic: string;
  questionNumber?: number;
}

export default function ProblemHeader({
  title,
  difficulty,
  topic,
  questionNumber,
}: ProblemHeaderProps) {
  return (
    <section className="problem-header">
      <div className="problem-breadcrumb">
        <Link href="/">
          <Home size={16} />
          Home
        </Link>

        <ChevronRight size={16} />

        <Link href="/practice">
          Practice
        </Link>

        <ChevronRight size={16} />

        <span>{title}</span>
      </div>

      <div className="problem-header-main">
        <div className="problem-header-left">
          <Link
            href="/practice"
            className="problem-back-btn"
          >
            <ArrowLeft size={18} />
            Back to Practice
          </Link>

          <div className="problem-title-row">
            <div className="problem-title-icon">
              <CircleHelp size={25} />
            </div>

            <div>
              <h1>{title}</h1>

              <div className="problem-meta">
                <span
                  className={`problem-difficulty ${difficulty.toLowerCase()}`}
                >
                  {difficulty}
                </span>

                <span className="problem-topic">
                  {topic}
                </span>

                {questionNumber !== undefined && (
                  <span className="problem-number">
                    Question #{questionNumber}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
