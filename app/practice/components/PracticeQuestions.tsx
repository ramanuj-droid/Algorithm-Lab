
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ListFilter,
  Search,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import {
  PRACTICE_QUESTIONS,
  QUESTION_TOPICS,
  QUESTION_TEXT,
  DIFFICULTY_OPTIONS,
} from "../constants/question";

import "./PracticeQuestions.css";

export default function PracticeQuestions() {
  const [topic, setTopic] = useState("All Topics");
  const [difficulty, setDifficulty] = useState("All Difficulty");
  const [search, setSearch] = useState("");

  const filteredQuestions = useMemo(() => {
    return PRACTICE_QUESTIONS.filter((question) => {
      const matchesTopic =
        topic === "All Topics" || question.topic === topic;

      const matchesDifficulty =
        difficulty === "All Difficulty" ||
        question.difficulty === difficulty;

      const matchesSearch =
        question.title.toLowerCase().includes(search.toLowerCase());

      return matchesTopic && matchesDifficulty && matchesSearch;
    });
  }, [topic, difficulty, search]);

  return (
    <section className="practice-questions">
      {/* Header */}
      <div className="practice-questions-header">
        <div className="practice-questions-heading">
          <div className="practice-questions-icon">
            <ListFilter size={22} />
          </div>

          <div>
            <h2>{QUESTION_TEXT.title}</h2>
            <p>{QUESTION_TEXT.subtitle}</p>
          </div>
        </div>

        <span className="practice-question-count">
          {filteredQuestions.length} Questions
        </span>
      </div>

      {/* Filters */}
      <div className="practice-question-filters">
        <div className="practice-filter-select">
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="All Topics">All Topics</option>

            {QUESTION_TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown size={16} />
        </div>

        <div className="practice-filter-select">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            {DIFFICULTY_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown size={16} />
        </div>

        <div className="practice-question-search">
          <Search size={18} />

          <input
            type="text"
            placeholder={QUESTION_TEXT.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="practice-table-wrapper">
        <table className="practice-table">
          <thead>
            <tr>
              <th className="practice-number-column">#</th>
              <th>Question</th>
              <th>Topic</th>
              <th>Difficulty</th>
              <th className="practice-action-column">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredQuestions.map((question, index) => (
              <tr key={question.id}>
                <td>{index + 1}</td>

                <td className="practice-question-name">
                  {question.title}
                </td>

                <td className="practice-question-topic">
                  {question.topic}
                </td>

                <td>
                  <span
                    className={`practice-difficulty ${question.difficulty.toLowerCase()}`}
                  >
                    {question.difficulty}
                  </span>
                </td>

                <td>
                  <Link
                    href={`/practice/${question.slug}`}
                    className="practice-solve-btn"
                  >
                    {QUESTION_TEXT.solve}
                    <ArrowRight size={16} />
                  </Link>
                </td>
              </tr>
            ))}

            {filteredQuestions.length === 0 && (
              <tr>
                <td colSpan={5} className="practice-empty">
                  {QUESTION_TEXT.noResults}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
