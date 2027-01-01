
export type CodeLanguage =
  | "c"
  | "cpp"
  | "csharp"
  | "python"
  | "java"
  | "javascript";

// Language Options

export interface CodeLanguageOption {
  id: CodeLanguage;
  name: string;
  extension: string;
}

export const CODE_LANGUAGES: CodeLanguageOption[] = [
  {
    id: "c",
    name: "C",
    extension: ".c",
  },
  {
    id: "cpp",
    name: "C++",
    extension: ".cpp",
  },
  {
    id: "csharp",
    name: "C#",
    extension: ".cs",
  },
  {
    id: "python",
    name: "Python",
    extension: ".py",
  },
  {
    id: "java",
    name: "Java",
    extension: ".java",
  },
  {
    id: "javascript",
    name: "JavaScript",
    extension: ".js",
  },
];

// General Code Text

export const CODE_TEXT = {
  title: "Code Workspace",
  subtitle: "Write your solution here",
  solution: "Solution",
  reset: "Reset",
  run: "Run Code",
  submit: "Submit",
  fullscreen: "Fullscreen editor",
};

// Default Code Templates

export const ALGORITHM_CODE: Record<CodeLanguage, string> = {
  c: `#include <stdio.h>

int main() {
    // Write your solution here

    return 0;
}`,

  cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Write your solution here

    return 0;
}`,

  csharp: `using System;

class Program {
    static void Main() {
        // Write your solution here
    }
}`,

  python: `def two_sum(nums, target):
    # Write your solution here
    pass


# Test your solution
nums = [2, 7, 11, 15]
target = 9

print(two_sum(nums, target))`,

  java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here

        return new int[]{};
    }
}`,

  javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Write your solution here
}

// Test your solution
const nums = [2, 7, 11, 15];
const target = 9;

console.log(twoSum(nums, target));`,
};

// Language Display Names

export const LANGUAGE_NAMES: Record<CodeLanguage, string> = {
  c: "C",
  cpp: "C++",
  csharp: "C#",
  python: "Python",
  java: "Java",
  javascript: "JavaScript",
};
