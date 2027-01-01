
import type { DSOperation } from "@/app/components/data-structures/DSOperations";
import type { DSCodeLanguage } from "@/app/components/data-structures/DSImplementation";

export const ARRAY_OPERATIONS: DSOperation[] = [
  {
    name: "Traversal",
    description:
      "Visiting each element of an array one by one to access, display, or process its value.",
    steps: [
      "Start from the first index (0).",
      "Access the element at the current index.",
      "Process or display the element.",
      "Move to the next index.",
      "Continue until the last element is reached.",
    ],
    example: "For [10, 20, 30], traversal visits 10, then 20, then 30.",
  },
  {
    name: "Insertion",
    description:
      "Adding a new element at a specific position in an array. Existing elements may need to be shifted.",
    steps: [
      "Identify the position where the element should be inserted.",
      "Shift elements from that position one place to the right.",
      "Insert the new element at the required index.",
      "Update the array size if using a dynamic array.",
    ],
    example:
      "Insert 25 at index 2 in [10, 20, 30, 40] to get [10, 20, 25, 30, 40].",
  },
  {
    name: "Deletion",
    description:
      "Removing an element from a specific position. Elements after the deleted position are shifted to the left.",
    steps: [
      "Identify the index of the element to delete.",
      "Remove the element from that position.",
      "Shift subsequent elements one place to the left.",
      "Update the array size if using a dynamic array.",
    ],
    example:
      "Delete the element at index 1 from [10, 20, 30, 40] to get [10, 30, 40].",
  },
  {
    name: "Searching",
    description:
      "Finding the position of a particular element in an array.",
    steps: [
      "Start from the first element.",
      "Compare the current element with the target value.",
      "If they match, return the current index.",
      "Otherwise, move to the next element.",
      "If no match is found, return -1.",
    ],
    example:
      "Search for 30 in [10, 20, 30, 40]. The element is found at index 2.",
  },
];

export const ARRAY_CODES: Record<DSCodeLanguage, string> = {
  python: `# Array implementation using Python

arr = [10, 20, 30, 40]

# Traversal
for element in arr:
    print(element)

# Insertion
arr.insert(2, 25)
print("After insertion:", arr)

# Deletion
arr.pop(1)
print("After deletion:", arr)

# Searching
target = 30

if target in arr:
    print("Found at index:", arr.index(target))
else:
    print("Element not found")`,

  java: `// Array operations using Java

public class ArrayOperations {
    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40};

        // Traversal
        for (int element : arr) {
            System.out.println(element);
        }

        // Searching
        int target = 30;
        int index = -1;

        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                index = i;
                break;
            }
        }

        System.out.println("Index: " + index);
    }
}`,

  cpp: `// Array operations using C++

#include <iostream>
using namespace std;

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int size = 5;

    // Traversal
    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    // Searching
    int target = 30;
    int index = -1;

    for (int i = 0; i < size; i++) {
        if (arr[i] == target) {
            index = i;
            break;
        }
    }

    cout << "\\nIndex: " << index;

    return 0;
}`,

  javascript: `// Array operations using JavaScript

let arr = [10, 20, 30, 40];

// Traversal
arr.forEach((element) => {
    console.log(element);
});

// Insertion
arr.splice(2, 0, 25);
console.log("After insertion:", arr);

// Deletion
arr.splice(1, 1);
console.log("After deletion:", arr);

// Searching
const target = 30;
const index = arr.indexOf(target);

console.log("Index:", index);`,
};

export const ARRAY_COMPLEXITY = [
  {
    operation: "Access",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Search (Linear)",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Search (Binary)",
    best: "O(1)",
    average: "O(log n)",
    worst: "O(log n)",
  },
  {
    operation: "Insertion",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Deletion",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Traversal",
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
];

export const ARRAY_INTRODUCTION = {
  title: "Introduction to Arrays",
  description:
    "Arrays are one of the most fundamental linear data structures in programming. They allow us to store multiple elements under a single variable and access them using indexes.",
  definition:
    "An array is a collection of elements of the same data type, stored in sequential memory locations and accessed through numeric indexes.",
  keyPoints: [
    "Elements are stored in contiguous memory locations.",
    "Each element has a unique index.",
    "Array indexing generally starts from zero.",
    "Direct element access takes O(1) time.",
    "Traditional fixed-size arrays have a predefined capacity.",
    "Dynamic arrays can automatically resize when required.",
  ],
  image: "/data-structures/arrays.png",
  imageAlt: "Array data structure showing indexed elements in memory",
};

export const ARRAY_COMPLEXITY_NOTES = [
  "Accessing an element by index takes constant time: O(1).",
  "Linear search checks elements one by one and takes O(n) in the worst case.",
  "Binary search requires the array to be sorted.",
  "Insertion and deletion at the beginning or middle generally require shifting elements.",
  "Appending to a dynamic array is O(1) amortized, although resizing can occasionally take O(n).",
];
