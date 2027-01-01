
import Link from "next/link";
import {
  Home,
  ChevronRight,
  Brain,
  Target,
  GitFork,
  Undo2,
  Network,
  Search,
  ArrowRight,
} from "lucide-react";

import "./algo.css";

const ALGORITHM_TYPES = [
  {
    title: "Dynamic Programming",
    description:
      "Solve complex problems by breaking them into overlapping subproblems and storing their results.",
    examples: "Fibonacci, Knapsack, LCS",
    href: "/algorithms/dynamic-programming",
    icon: Brain,
  },
  {
    title: "Greedy Algorithms",
    description:
      "Make the locally optimal choice at each step to build an efficient solution.",
    examples: "Activity Selection, Huffman, Kruskal",
    href: "/algorithms/greedy",
    icon: Target,
  },
  {
    title: "Divide and Conquer",
    description:
      "Divide a problem into smaller independent parts, solve them and combine the results.",
    examples: "Merge Sort, Quick Sort, Binary Search",
    href: "/algorithms/divide-and-conquer",
    icon: GitFork,
  },
  {
    title: "Backtracking",
    description:
      "Explore possible solutions and backtrack whenever a choice cannot lead to a valid result.",
    examples: "N-Queens, Sudoku, Rat in a Maze",
    href: "/algorithms/backtracking",
    icon: Undo2,
  },
  {
    title: "Branch and Bound",
    description:
      "Explore possible solutions while pruning branches that cannot improve the current best result.",
    examples: "TSP, 0/1 Knapsack, Assignment",
    href: "/algorithms/branch-and-bound",
    icon: Network,
  },
  {
    title: "Brute Force",
    description:
      "Try all possible candidates systematically until a valid solution is found.",
    examples: "Linear Search, String Matching, Subsets",
    href: "/algorithms/brute-force",
    icon: Search,
  },
];

export default function AlgorithmsPage() {
  return (
    <main className="algo-page">
      {/* Breadcrumb */}
      <div className="algo-breadcrumb">
        <Link href="/">
          <Home size={17} />
          <span>Home</span>
        </Link>

        <ChevronRight size={17} />

        <span className="algo-breadcrumb-active">
          Algorithms
        </span>
      </div>

      {/* Heading */}
      <section className="algo-hero">
        <div className="algo-hero-icon">
          <GitFork size={42} />
        </div>

        <div>
          <h1>Algorithms Library</h1>
          <p>
            Explore algorithmic techniques, understand their
            approaches and master problem solving.
          </p>
        </div>
      </section>

      {/* Algorithm Categories */}
      <section className="algo-grid">
        {ALGORITHM_TYPES.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              href={item.href}
              className="algo-card"
              key={item.title}
            >
              <div className="algo-card-visual">
                <Icon size={76} strokeWidth={1.7} />
              </div>

              <div className="algo-card-content">
                <div className="algo-card-info">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <span className="algo-examples">
                    {item.examples}
                  </span>
                </div>

                <div className="algo-card-arrow">
                  <ArrowRight size={21} />
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}