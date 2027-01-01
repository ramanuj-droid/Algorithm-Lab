
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const HEAP_INTRODUCTION = {
  title: "Introduction to Heaps",
  description:
    "A heap is a specialized tree-based data structure that satisfies the heap property. It is commonly implemented as a complete binary tree and is widely used in priority queues and heap sort.",
  definition:
    "A binary heap is a complete binary tree in which every parent node follows a specific ordering relationship with its children. In a Min Heap, the parent is smaller than or equal to its children, while in a Max Heap, the parent is greater than or equal to its children.",
  keyPoints: [
    "A binary heap is a complete binary tree.",
    "A Min Heap has the smallest element at the root.",
    "A Max Heap has the largest element at the root.",
    "The heap property must be maintained after insertion and deletion.",
    "Heaps are commonly represented using arrays.",
    "For a zero-based array, the left child of index i is at 2i + 1.",
    "For a zero-based array, the right child of index i is at 2i + 2.",
    "The parent of index i is at floor((i - 1) / 2), for i greater than zero.",
    "Building a heap from n elements takes O(n) time.",
    "Heaps are commonly used in priority queues and heap sort.",
  ],
  image: "/data-structures/heap.png",
  imageAlt: "Binary heap showing parent and child relationships",
};

export const HEAP_OPERATIONS: DSOperation[] = [
  {
    name: "Insertion",
    description:
      "Adding a new element to the heap while maintaining the complete binary tree structure and heap property.",
    steps: [
      "Insert the new element at the next available position.",
      "Compare the inserted element with its parent.",
      "For a Min Heap, swap if the child is smaller than its parent.",
      "For a Max Heap, swap if the child is larger than its parent.",
      "Continue moving upward until the heap property is restored.",
    ],
    example:
      "Insert 5 into Min Heap [10, 20, 30]. The resulting heap is [5, 10, 30, 20].",
  },
  {
    name: "Deletion / Extract Root",
    description:
      "Removing the root element, which is the minimum in a Min Heap or maximum in a Max Heap.",
    steps: [
      "Store the root element that needs to be removed.",
      "Move the last element to the root position.",
      "Remove the last position from the heap.",
      "Compare the new root with its children.",
      "Swap with the appropriate child if the heap property is violated.",
      "Continue moving downward until the heap property is restored.",
    ],
    example:
      "Extract the minimum from Min Heap [10, 20, 30]. The result is [20, 30].",
  },
  {
    name: "Peek",
    description:
      "Retrieving the root element without removing it from the heap.",
    steps: [
      "Check whether the heap is empty.",
      "Access the root element at index 0.",
      "Return the root without modifying the heap.",
    ],
    example:
      "Peek from Min Heap [10, 20, 30] returns 10.",
  },
  {
    name: "Heapify",
    description:
      "Restoring the heap property by moving an element downward or upward as required.",
    steps: [
      "Start at the node that may violate the heap property.",
      "Compare the node with its children.",
      "Select the smaller child for a Min Heap or larger child for a Max Heap.",
      "Swap when the parent-child relationship violates the heap property.",
      "Continue until the node reaches a valid position.",
    ],
    example:
      "In a Min Heap, if a parent has value 40 and its children are 20 and 30, swap it with 20.",
  },
  {
    name: "Build Heap",
    description:
      "Converting an unordered array into a valid binary heap.",
    steps: [
      "Start from the last non-leaf node.",
      "Apply heapify to that node.",
      "Move backward through the remaining non-leaf nodes.",
      "Continue until the root has also been heapified.",
      "The resulting array represents a valid heap.",
    ],
    example:
      "An unordered array [40, 10, 30, 50, 20] can be rearranged into a valid Min Heap.",
  },
];

export const HEAP_CODES: Record<DSCodeLanguage, string> = {
  python: `# Min Heap implementation using Python

class MinHeap:
    def __init__(self):
        self.heap = []

    # Insertion
    def insert(self, value):
        self.heap.append(value)
        self._heapify_up(len(self.heap) - 1)

    def _heapify_up(self, index):
        while index > 0:
            parent = (index - 1) // 2

            if self.heap[parent] <= self.heap[index]:
                break

            self.heap[parent], self.heap[index] = (
                self.heap[index],
                self.heap[parent]
            )

            index = parent

    # Extract Minimum
    def extract_min(self):
        if not self.heap:
            return None

        if len(self.heap) == 1:
            return self.heap.pop()

        minimum = self.heap[0]
        self.heap[0] = self.heap.pop()
        self._heapify_down(0)

        return minimum

    def _heapify_down(self, index):
        size = len(self.heap)

        while True:
            smallest = index
            left = 2 * index + 1
            right = 2 * index + 2

            if left < size and self.heap[left] < self.heap[smallest]:
                smallest = left

            if right < size and self.heap[right] < self.heap[smallest]:
                smallest = right

            if smallest == index:
                break

            self.heap[index], self.heap[smallest] = (
                self.heap[smallest],
                self.heap[index]
            )

            index = smallest

    # Peek
    def peek(self):
        return self.heap[0] if self.heap else None


heap = MinHeap()

heap.insert(30)
heap.insert(10)
heap.insert(20)

print("Heap:", heap.heap)
print("Minimum:", heap.peek())
print("Extracted:", heap.extract_min())
print("Updated Heap:", heap.heap)`,

  java: `// Min Heap implementation using Java

import java.util.ArrayList;

class MinHeap {
    private ArrayList<Integer> heap = new ArrayList<>();

    // Insertion
    void insert(int value) {
        heap.add(value);
        heapifyUp(heap.size() - 1);
    }

    void heapifyUp(int index) {
        while (index > 0) {
            int parent = (index - 1) / 2;

            if (heap.get(parent) <= heap.get(index)) {
                break;
            }

            swap(parent, index);
            index = parent;
        }
    }

    // Extract Minimum
    int extractMin() {
        if (heap.isEmpty()) {
            throw new RuntimeException("Heap is Empty");
        }

        int minimum = heap.get(0);
        int last = heap.remove(heap.size() - 1);

        if (!heap.isEmpty()) {
            heap.set(0, last);
            heapifyDown(0);
        }

        return minimum;
    }

    void heapifyDown(int index) {
        int size = heap.size();

        while (true) {
            int smallest = index;
            int left = 2 * index + 1;
            int right = 2 * index + 2;

            if (left < size &&
                heap.get(left) < heap.get(smallest)) {
                smallest = left;
            }

            if (right < size &&
                heap.get(right) < heap.get(smallest)) {
                smallest = right;
            }

            if (smallest == index) break;

            swap(index, smallest);
            index = smallest;
        }
    }

    void swap(int i, int j) {
        int temp = heap.get(i);
        heap.set(i, heap.get(j));
        heap.set(j, temp);
    }

    // Peek
    int peek() {
        if (heap.isEmpty()) {
            throw new RuntimeException("Heap is Empty");
        }

        return heap.get(0);
    }

    public static void main(String[] args) {
        MinHeap h = new MinHeap();

        h.insert(30);
        h.insert(10);
        h.insert(20);

        System.out.println("Minimum: " + h.peek());
        System.out.println("Extracted: " + h.extractMin());
    }
}`,

  cpp: `// Min Heap implementation using C++

#include <iostream>
#include <vector>
using namespace std;

class MinHeap {
private:
    vector<int> heap;

    void heapifyUp(int index) {
        while (index > 0) {
            int parent = (index - 1) / 2;

            if (heap[parent] <= heap[index]) {
                break;
            }

            swap(heap[parent], heap[index]);
            index = parent;
        }
    }

    void heapifyDown(int index) {
        int size = heap.size();

        while (true) {
            int smallest = index;
            int left = 2 * index + 1;
            int right = 2 * index + 2;

            if (left < size &&
                heap[left] < heap[smallest]) {
                smallest = left;
            }

            if (right < size &&
                heap[right] < heap[smallest]) {
                smallest = right;
            }

            if (smallest == index) break;

            swap(heap[index], heap[smallest]);
            index = smallest;
        }
    }

public:
    // Insertion
    void insert(int value) {
        heap.push_back(value);
        heapifyUp(heap.size() - 1);
    }

    // Extract Minimum
    int extractMin() {
        if (heap.empty()) {
            cout << "Heap is Empty" << endl;
            return -1;
        }

        int minimum = heap[0];
        heap[0] = heap.back();
        heap.pop_back();

        if (!heap.empty()) {
            heapifyDown(0);
        }

        return minimum;
    }

    // Peek
    int peek() {
        if (heap.empty()) return -1;
        return heap[0];
    }
};

int main() {
    MinHeap h;

    h.insert(30);
    h.insert(10);
    h.insert(20);

    cout << "Minimum: " << h.peek() << endl;
    cout << "Extracted: " << h.extractMin() << endl;

    return 0;
}`,

  javascript: `// Min Heap implementation using JavaScript

class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Insertion
    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }

    heapifyUp(index) {
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (this.heap[parent] <= this.heap[index]) {
                break;
            }

            [this.heap[parent], this.heap[index]] =
                [this.heap[index], this.heap[parent]];

            index = parent;
        }
    }

    // Extract Minimum
    extractMin() {
        if (this.heap.length === 0) return null;

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const minimum = this.heap[0];
        this.heap[0] = this.heap.pop();

        this.heapifyDown(0);

        return minimum;
    }

    heapifyDown(index) {
        const size = this.heap.length;

        while (true) {
            let smallest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (
                left < size &&
                this.heap[left] < this.heap[smallest]
            ) {
                smallest = left;
            }

            if (
                right < size &&
                this.heap[right] < this.heap[smallest]
            ) {
                smallest = right;
            }

            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] =
                [this.heap[smallest], this.heap[index]];

            index = smallest;
        }
    }

    // Peek
    peek() {
        return this.heap.length ? this.heap[0] : null;
    }
}

const heap = new MinHeap();

heap.insert(30);
heap.insert(10);
heap.insert(20);

console.log("Heap:", heap.heap);
console.log("Minimum:", heap.peek());
console.log("Extracted:", heap.extractMin());
console.log("Updated Heap:", heap.heap);`,
};

export const HEAP_COMPLEXITY = [
  {
    operation: "Peek",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Insertion",
    best: "O(1)",
    average: "O(log n)",
    worst: "O(log n)",
  },
  {
    operation: "Extract Min / Max",
    best: "O(log n)",
    average: "O(log n)",
    worst: "O(log n)",
  },
  {
    operation: "Heapify",
    best: "O(1)",
    average: "O(log n)",
    worst: "O(log n)",
  },
  {
    operation: "Build Heap",
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Search",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Heap Sort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
  },
];

export const HEAP_COMPLEXITY_NOTES = [
  "Accessing the root element using peek takes O(1) time.",
  "Insertion takes O(log n) in the worst case because an element may move from a leaf to the root.",
  "Extracting the minimum or maximum takes O(log n) because heapify-down may traverse the tree height.",
  "Building a heap using bottom-up heapification takes O(n), not O(n log n).",
  "Searching for an arbitrary value takes O(n) in the worst case because a heap is not fully sorted.",
  "Heap sort takes O(n log n) time and uses O(1) auxiliary space for its in-place array implementation.",
  "A binary heap containing n elements requires O(n) storage.",
];
