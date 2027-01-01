
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const STACK_INTRODUCTION = {
  title: "Introduction to Stacks",
  description:
    "A stack is a linear data structure that follows the Last In, First Out (LIFO) principle. Elements are added and removed from the same end, known as the top of the stack.",
  definition:
    "A stack is a linear data structure in which insertion and deletion operations take place at one end called the top. The last element inserted is the first element removed.",
  keyPoints: [
    "Stack follows the Last In, First Out (LIFO) principle.",
    "Insertion is performed using the push operation.",
    "Deletion is performed using the pop operation.",
    "The top represents the most recently inserted element.",
    "Peek or top retrieves the top element without removing it.",
    "A stack can be implemented using arrays or linked lists.",
    "Stack overflow occurs when a fixed-capacity stack is full.",
    "Stack underflow occurs when attempting to remove an element from an empty stack.",
  ],
  image: "/data-structures/stack.png",
  imageAlt: "Stack data structure showing LIFO order and top pointer",
};

export const STACK_OPERATIONS: DSOperation[] = [
  {
    name: "Push",
    description:
      "Adding a new element to the top of the stack.",
    steps: [
      "Check whether the stack has available capacity if it is fixed-size.",
      "Create or identify the new element.",
      "Move the top position to the new element.",
      "Insert the element at the top.",
    ],
    example:
      "Push 30 into [10, 20] to get [10, 20, 30]. The top element becomes 30.",
  },
  {
    name: "Pop",
    description:
      "Removing the element currently present at the top of the stack.",
    steps: [
      "Check whether the stack is empty.",
      "If empty, report stack underflow.",
      "Retrieve the top element.",
      "Remove the top element and update the top position.",
    ],
    example:
      "Pop from [10, 20, 30] removes 30, leaving [10, 20].",
  },
  {
    name: "Peek",
    description:
      "Retrieving the top element without removing it from the stack.",
    steps: [
      "Check whether the stack is empty.",
      "If empty, report that no element is available.",
      "Access the element at the top position.",
      "Return the element without modifying the stack.",
    ],
    example:
      "Peek from [10, 20, 30] returns 30. The stack remains unchanged.",
  },
  {
    name: "isEmpty",
    description:
      "Checking whether the stack contains any elements.",
    steps: [
      "Check the current number of elements or top position.",
      "If the stack contains zero elements, return true.",
      "Otherwise, return false.",
    ],
    example:
      "isEmpty() returns true for [] and false for [10, 20].",
  },
  {
    name: "isFull",
    description:
      "Checking whether a fixed-capacity stack has reached its maximum capacity.",
    steps: [
      "Check the current number of elements.",
      "Compare it with the maximum stack capacity.",
      "If both values are equal, return true.",
      "Otherwise, return false.",
    ],
    example:
      "For a stack with capacity 3, [10, 20, 30] is full.",
  },
];

export const STACK_CODES: Record<DSCodeLanguage, string> = {
  python: `# Stack implementation using Python

class Stack:
    def __init__(self):
        self.items = []

    # Push
    def push(self, data):
        self.items.append(data)

    # Pop
    def pop(self):
        if self.is_empty():
            return "Stack Underflow"

        return self.items.pop()

    # Peek
    def peek(self):
        if self.is_empty():
            return "Stack is Empty"

        return self.items[-1]

    # Check Empty
    def is_empty(self):
        return len(self.items) == 0

    # Display
    def display(self):
        print(self.items)


stack = Stack()

stack.push(10)
stack.push(20)
stack.push(30)

stack.display()

print("Top:", stack.peek())
print("Removed:", stack.pop())

stack.display()`,

  java: `// Stack implementation using Java

import java.util.ArrayList;

class Stack {
    private ArrayList<Integer> items = new ArrayList<>();

    // Push
    void push(int data) {
        items.add(data);
    }

    // Pop
    int pop() {
        if (isEmpty()) {
            throw new RuntimeException("Stack Underflow");
        }

        return items.remove(items.size() - 1);
    }

    // Peek
    int peek() {
        if (isEmpty()) {
            throw new RuntimeException("Stack is Empty");
        }

        return items.get(items.size() - 1);
    }

    // Check Empty
    boolean isEmpty() {
        return items.isEmpty();
    }

    // Display
    void display() {
        System.out.println(items);
    }

    public static void main(String[] args) {
        Stack stack = new Stack();

        stack.push(10);
        stack.push(20);
        stack.push(30);

        stack.display();

        System.out.println("Top: " + stack.peek());
        System.out.println("Removed: " + stack.pop());

        stack.display();
    }
}`,

  cpp: `// Stack implementation using C++

#include <iostream>
using namespace std;

class Stack {
private:
    int arr[100];
    int top;
    int capacity;

public:
    Stack(int size) {
        top = -1;
        capacity = size;
    }

    // Push
    void push(int data) {
        if (top == capacity - 1) {
            cout << "Stack Overflow" << endl;
            return;
        }

        arr[++top] = data;
    }

    // Pop
    void pop() {
        if (top == -1) {
            cout << "Stack Underflow" << endl;
            return;
        }

        cout << "Removed: " << arr[top--] << endl;
    }

    // Peek
    int peek() {
        if (top == -1) {
            cout << "Stack is Empty" << endl;
            return -1;
        }

        return arr[top];
    }

    // Check Empty
    bool isEmpty() {
        return top == -1;
    }

    // Display
    void display() {
        for (int i = top; i >= 0; i--) {
            cout << arr[i] << " ";
        }

        cout << endl;
    }
};

int main() {
    Stack stack(100);

    stack.push(10);
    stack.push(20);
    stack.push(30);

    stack.display();

    cout << "Top: " << stack.peek() << endl;
    stack.pop();

    stack.display();

    return 0;
}`,

  javascript: `// Stack implementation using JavaScript

class Stack {
    constructor() {
        this.items = [];
    }

    // Push
    push(data) {
        this.items.push(data);
    }

    // Pop
    pop() {
        if (this.isEmpty()) {
            return "Stack Underflow";
        }

        return this.items.pop();
    }

    // Peek
    peek() {
        if (this.isEmpty()) {
            return "Stack is Empty";
        }

        return this.items[this.items.length - 1];
    }

    // Check Empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Display
    display() {
        console.log(this.items);
    }
}

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

stack.display();

console.log("Top:", stack.peek());
console.log("Removed:", stack.pop());

stack.display();`,
};

export const STACK_COMPLEXITY = [
  {
    operation: "Push",
    best: "O(1)",
    average: "O(1)",
    worst: "O(n)",
  },
  {
    operation: "Pop",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Peek",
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

export const STACK_COMPLEXITY_NOTES = [
  "Push normally takes O(1) time. Dynamic array resizing can occasionally make an individual push O(n).",
  "Pop removes the top element and takes O(1) time.",
  "Peek accesses the top element without removing it, taking O(1) time.",
  "Searching requires checking elements and can take O(n) time.",
  "Traversal visits all elements and takes O(n) time.",
  "A stack storing n elements requires O(n) space.",
];
