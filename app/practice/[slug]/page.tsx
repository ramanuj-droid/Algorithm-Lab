import { notFound } from "next/navigation";

import ProblemHeader from "./components/ProblemHeader";
import ProblemDescription from "./components/ProblemDescription";
import CodeWorkspace from "./components/CodeWorkspace";
import TestCasePanel from "./components/TestCasePanel";

import { PRACTICE_QUESTIONS } from "../constants/question";

import "./problem.css";

interface ProblemPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PROBLEM_CONTENT: Record<
  string,
  {
    description: string;
    examples: {
      input: string;
      output: string;
      explanation?: string;
    }[];
    constraints: string[];
    hints: string[];
    testCases: {
      id: number;
      input: string;
      expectedOutput: string;
    }[];
  }
> = {
  "two-sum": {
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume that each input has exactly one solution, and you may not use the same element twice.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation:
          "nums[0] + nums[1] == 9, so return [0,1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10⁴",
      "-10⁹ <= nums[i] <= 10⁹",
      "-10⁹ <= target <= 10⁹",
      "Only one valid answer exists.",
    ],
    hints: [
      "Think about how you can find the complement of each number.",
      "Consider using a hash map to reduce lookup time.",
    ],
    testCases: [
      {
        id: 1,
        input: "nums = [2,7,11,15], target = 9",
        expectedOutput: "[0,1]",
      },
      {
        id: 2,
        input: "nums = [3,2,4], target = 6",
        expectedOutput: "[1,2]",
      },
      {
        id: 3,
        input: "nums = [3,3], target = 6",
        expectedOutput: "[0,1]",
      },
    ],
  },
};

export default async function ProblemPage({
  params,
}: ProblemPageProps) {
  const { slug } = await params;

  const question = PRACTICE_QUESTIONS.find(
    (item) => item.slug === slug
  );

  if (!question) {
    notFound();
  }

  const problem = PROBLEM_CONTENT[slug];

  return (
    <main className="problem-page">

      <ProblemHeader
        title={question.title}
        difficulty={question.difficulty}
        topic={question.topic}
        questionNumber={question.id}
      />

      <div className="problem-workspace">

        {/* Left Column */}
        <div className="problem-left-column">
          <ProblemDescription
            description={
              problem?.description ??
              "The detailed problem statement for this question is coming soon."
            }
            examples={problem?.examples ?? []}
            constraints={problem?.constraints ?? []}
            hints={problem?.hints ?? []}
          />
        </div>

        {/* Right Column */}
        <div className="problem-right-column">

          <CodeWorkspace
            initialLanguage="python"
          />

          <TestCasePanel
            testCases={problem?.testCases ?? []}
          />

        </div>

      </div>

    </main>
  );
}