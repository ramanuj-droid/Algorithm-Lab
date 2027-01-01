
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const QUEUE_INTRODUCTION = {
  title: "Introduction to Queues",
  description:
    "A queue is a linear data structure that follows the First In, First Out (FIFO) principle. Elements are inserted at the rear and removed from the front, maintaining their insertion order.",
  definition:
    "A queue is a linear data structure in which insertion takes place at the rear and deletion takes place at the front. The first element inserted is the first element removed.",
  keyPoints: [
    "Queue follows the First In, First Out (FIFO) principle.",
    "Insertion is performed using the enqueue operation.",
    "Deletion is performed using the dequeue operation.",
    "The front points to the first element in the queue.",
    "The rear points to the last element in the queue.",
    "Peek retrieves the front element without removing it.",
    "Queues can be implemented using arrays or linked lists.",
    "Common queue types include simple, circular, priority, and deque.",
  ],
  image: "/data-structures/queue.png",
  imageAlt: "Queue data structure showing front, rear and FIFO order",
};

export const QUEUE_OPERATIONS: DSOperation[] = [
  {
    name: "Enqueue",
    description:
      "Adding a new element to the rear of the queue.",
    steps: [
      "Check whether the queue has available capacity if it is fixed-size.",
      "Create or identify the new element.",
      "Insert the element at the rear.",
      "Update the rear position.",
      "If the queue was empty, initialize the front position as well.",
    ],
    example:
      "Enqueue 30 into [10, 20] to get [10, 20, 30]. The rear element becomes 30.",
  },
  {
    name: "Dequeue",
    description:
      "Removing the element from the front of the queue.",
    steps: [
      "Check whether the queue is empty.",
      "If empty, report queue underflow.",
      "Retrieve the element at the front.",
      "Move the front position to the next element.",
      "Update the queue state if it becomes empty.",
    ],
    example:
      "Dequeue from [10, 20, 30] removes 10, leaving [20, 30].",
  },
  {
    name: "Peek / Front",
    description:
      "Retrieving the front element without removing it from the queue.",
    steps: [
      "Check whether the queue is empty.",
      "If empty, report that no element is available.",
      "Access the element at the front position.",
      "Return the element without modifying the queue.",
    ],
    example:
      "Peek from [10, 20, 30] returns 10. The queue remains unchanged.",
  },
  {
    name: "isEmpty",
    description:
      "Checking whether the queue contains any elements.",
    steps: [
      "Check the current number of elements.",
      "If the number of elements is zero, return true.",
      "Otherwise, return false.",
    ],
    example:
      "isEmpty() returns true for [] and false for [10, 20].",
  },
  {
    name: "isFull",
    description:
      "Checking whether a fixed-capacity queue has reached its maximum capacity.",
    steps: [
      "Check the current number of elements.",
      "Compare it with the maximum queue capacity.",
      "If both values are equal, return true.",
      "Otherwise, return false.",
    ],
    example:
      "For a queue with capacity 3, [10, 20, 30] is full.",
  },
];

export const QUEUE_CODES: Record<DSCodeLanguage, string> = {
  python: `# Queue implementation using Python

from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    # Enqueue
    def enqueue(self, data):
        self.items.append(data)

    # Dequeue
    def dequeue(self):
        if self.is_empty():
            return "Queue Underflow"

        return self.items.popleft()

    # Peek
    def peek(self):
        if self.is_empty():
            return "Queue is Empty"

        return self.items[0]

    # Check Empty
    def is_empty(self):
        return len(self.items) == 0

    # Display
    def display(self):
        print(list(self.items))


queue = Queue()

queue.enqueue(10)
queue.enqueue(20)
queue.enqueue(30)

queue.display()

print("Front:", queue.peek())
print("Removed:", queue.dequeue())

queue.display()`,

  java: `// Queue implementation using Java

import java.util.LinkedList;
import java.util.Queue;

public class QueueExample {
    public static void main(String[] args) {

        Queue<Integer> queue = new LinkedList<>();

        // Enqueue
        queue.offer(10);
        queue.offer(20);
        queue.offer(30);

        System.out.println("Queue: " + queue);

        // Peek
        System.out.println("Front: " + queue.peek());

        // Dequeue
        System.out.println("Removed: " + queue.poll());

        // Check Empty
        System.out.println("Is Empty: " + queue.isEmpty());

        System.out.println("Queue: " + queue);
    }
}`,

  cpp: `// Queue implementation using C++

#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;

    // Enqueue
    q.push(10);
    q.push(20);
    q.push(30);

    // Peek / Front
    cout << "Front: " << q.front() << endl;

    // Dequeue
    q.pop();

    // Display
    queue<int> temp = q;

    while (!temp.empty()) {
        cout << temp.front() << " ";
        temp.pop();
    }

    cout << endl;

    // Check Empty
    cout << "Is Empty: " << q.empty() << endl;

    return 0;
}`,

  javascript: `// Queue implementation using JavaScript

class Queue {
    constructor() {
        this.items = [];
        this.frontIndex = 0;
    }

    // Enqueue
    enqueue(data) {
        this.items.push(data);
    }

    // Dequeue
    dequeue() {
        if (this.isEmpty()) {
            return "Queue Underflow";
        }

        const value = this.items[this.frontIndex];
        this.frontIndex++;

        return value;
    }

    // Peek
    peek() {
        if (this.isEmpty()) {
            return "Queue is Empty";
        }

        return this.items[this.frontIndex];
    }

    // Check Empty
    isEmpty() {
        return this.frontIndex >= this.items.length;
    }

    // Display
    display() {
        console.log(this.items.slice(this.frontIndex));
    }
}

const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

queue.display();

console.log("Front:", queue.peek());
console.log("Removed:", queue.dequeue());

queue.display();`,
};

export const QUEUE_COMPLEXITY = [
  {
    operation: "Enqueue",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Dequeue",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Peek / Front",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "isEmpty",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "isFull",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Search",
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

export const QUEUE_COMPLEXITY_NOTES = [
  "Enqueue takes O(1) time in a linked-list queue with a maintained rear pointer or a circular array queue.",
  "Dequeue takes O(1) time in a linked-list queue or circular array queue.",
  "Using a normal JavaScript array with shift() for dequeue takes O(n) because elements are re-indexed.",
  "Peek accesses the front element without removing it and takes O(1) time.",
  "Searching requires checking elements and takes O(n) time in the worst case.",
  "A queue storing n elements requires O(n) space.",
];
