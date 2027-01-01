
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface PracticeQuestion {
  id: number;
  title: string;
  topic: string;
  difficulty: Difficulty;
  slug: string;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface ProblemTestCase {
  id: number;
  input: string;
  expectedOutput: string;
}

export interface ProblemContent {
  description: string;
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  testCases: ProblemTestCase[];
}

// Practice Page Text

export const QUESTION_TEXT = {
  title: "Practice Questions",
  subtitle: "Choose a problem and sharpen your problem-solving skills.",
  searchPlaceholder: "Search questions...",
  allTopics: "All Topics",
  allDifficulty: "All Difficulty",
  solve: "Solve",
  noResults: "No questions found.",
};

// Available Topics

export const QUESTION_TOPICS = [
  "Arrays",
  "Strings",
  "Linked List",
  "Stack",
  "Queue",
  "Trees",
  "Graphs",
  "Sorting",
  "Searching",
  "Dynamic Programming",
  "Greedy",
  "Backtracking",
];

// Difficulty Filters

export const DIFFICULTY_OPTIONS = [
  "All Difficulty",
  "Easy",
  "Medium",
  "Hard",
];

// Practice Questions

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    title: "Two Sum",
    topic: "Arrays",
    difficulty: "Easy",
    slug: "two-sum",
  },
  {
    id: 2,
    title: "Valid Parentheses",
    topic: "Stack",
    difficulty: "Easy",
    slug: "valid-parentheses",
  },
  {
    id: 3,
    title: "Reverse a Linked List",
    topic: "Linked List",
    difficulty: "Easy",
    slug: "reverse-linked-list",
  },
  {
    id: 4,
    title: "Binary Search",
    topic: "Searching",
    difficulty: "Easy",
    slug: "binary-search",
  },
  {
    id: 5,
    title: "Merge Two Sorted Lists",
    topic: "Linked List",
    difficulty: "Medium",
    slug: "merge-two-sorted-lists",
  },
  {
    id: 6,
    title: "Longest Substring Without Repeating Characters",
    topic: "Strings",
    difficulty: "Medium",
    slug: "longest-substring",
  },
  {
    id: 7,
    title: "Binary Tree Inorder Traversal",
    topic: "Trees",
    difficulty: "Medium",
    slug: "binary-tree-inorder",
  },
  {
    id: 8,
    title: "Coin Change",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    slug: "coin-change",
  },
  {
    id: 9,
    title: "Dijkstra's Shortest Path",
    topic: "Graphs",
    difficulty: "Hard",
    slug: "dijkstra-shortest-path",
  },
  {
    id: 10,
    title: "N-Queens Problem",
    topic: "Backtracking",
    difficulty: "Hard",
    slug: "n-queens",
  },
  {
    id: 11,
    title: "Merge Sort",
    topic: "Sorting",
    difficulty: "Medium",
    slug: "merge-sort",
  },
  {
    id: 12,
    title: "Activity Selection",
    topic: "Greedy",
    difficulty: "Medium",
    slug: "activity-selection",
  },
];

// Problem Statements and Test Cases

export const PROBLEM_CONTENT: Record<string, ProblemContent> = {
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
