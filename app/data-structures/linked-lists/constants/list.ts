
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const LIST_INTRODUCTION = {
  title: "Introduction to Linked Lists",
  description:
    "A linked list is a linear data structure where elements are stored in individual nodes. Each node contains data and a reference to the next node, allowing elements to be connected without requiring contiguous memory.",
  definition:
    "A linked list is a dynamic linear data structure consisting of nodes, where each node stores data and one or more pointers that connect it to other nodes.",
  keyPoints: [
    "Elements are stored in separate nodes rather than contiguous memory locations.",
    "Each node contains data and a pointer or reference.",
    "The first node is called the head.",
    "The last node points to null in a singly linked list.",
    "Linked lists can grow and shrink dynamically.",
    "Sequential traversal is required to access elements.",
    "Common types include singly, doubly, and circular linked lists.",
  ],
  image: "/data-structures/linked-list.png",
  imageAlt: "Linked list nodes connected through pointers",
};

export const LIST_OPERATIONS: DSOperation[] = [
  {
    name: "Traversal",
    description:
      "Visiting every node in the linked list by following the next pointer from the head.",
    steps: [
      "Start from the head node.",
      "Access or process the current node's data.",
      "Move to the next node using its next pointer.",
      "Repeat until the current node becomes null.",
    ],
    example:
      "For 10 → 20 → 30 → null, traversal visits 10, then 20, then 30.",
  },
  {
    name: "Insertion",
    description:
      "Adding a new node to the linked list at the beginning, end, or a specified position.",
    steps: [
      "Create a new node containing the required data.",
      "Identify the position where the node should be inserted.",
      "Update the necessary next pointers.",
      "Update the head if insertion happens at the beginning.",
    ],
    example:
      "Insert 15 between 10 and 20 to get 10 → 15 → 20.",
  },
  {
    name: "Deletion",
    description:
      "Removing an existing node by changing the links between surrounding nodes.",
    steps: [
      "Identify the node that needs to be deleted.",
      "Find the previous node if required.",
      "Update the previous node's next pointer to skip the target node.",
      "Update the head if the first node is deleted.",
      "Release the deleted node when using manual memory management.",
    ],
    example:
      "Delete 20 from 10 → 20 → 30 to get 10 → 30.",
  },
  {
    name: "Searching",
    description:
      "Finding a particular value by checking nodes sequentially from the head.",
    steps: [
      "Start from the head node.",
      "Compare the current node's data with the target.",
      "If they match, return the current position.",
      "Otherwise, move to the next node.",
      "Return -1 if the end of the list is reached without a match.",
    ],
    example:
      "Search for 30 in 10 → 20 → 30. The value is found at position 2.",
  },
];

export const LIST_CODES: Record<DSCodeLanguage, string> = {
  python: `# Singly Linked List using Python

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class LinkedList:
    def __init__(self):
        self.head = None

    # Insertion
    def insert(self, data):
        new_node = Node(data)

        if self.head is None:
            self.head = new_node
            return

        current = self.head

        while current.next:
            current = current.next

        current.next = new_node

    # Traversal
    def display(self):
        current = self.head

        while current:
            print(current.data, end=" -> ")
            current = current.next

        print("None")

    # Searching
    def search(self, target):
        current = self.head
        position = 0

        while current:
            if current.data == target:
                return position

            current = current.next
            position += 1

        return -1

    # Deletion
    def delete(self, target):
        current = self.head

        if current and current.data == target:
            self.head = current.next
            return True

        previous = None

        while current:
            if current.data == target:
                previous.next = current.next
                return True

            previous = current
            current = current.next

        return False


linked_list = LinkedList()

linked_list.insert(10)
linked_list.insert(20)
linked_list.insert(30)

linked_list.display()
print("Position:", linked_list.search(20))
linked_list.delete(20)
linked_list.display()`,

  java: `// Singly Linked List using Java

class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    Node head;

    // Insertion
    void insert(int data) {
        Node newNode = new Node(data);

        if (head == null) {
            head = newNode;
            return;
        }

        Node current = head;

        while (current.next != null) {
            current = current.next;
        }

        current.next = newNode;
    }

    // Traversal
    void display() {
        Node current = head;

        while (current != null) {
            System.out.print(current.data + " -> ");
            current = current.next;
        }

        System.out.println("null");
    }

    // Searching
    int search(int target) {
        Node current = head;
        int position = 0;

        while (current != null) {
            if (current.data == target) {
                return position;
            }

            current = current.next;
            position++;
        }

        return -1;
    }

    // Deletion
    void delete(int target) {
        if (head == null) return;

        if (head.data == target) {
            head = head.next;
            return;
        }

        Node current = head;

        while (current.next != null) {
            if (current.next.data == target) {
                current.next = current.next.next;
                return;
            }

            current = current.next;
        }
    }
}`,

  cpp: `// Singly Linked List using C++

#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;

    Node(int value) {
        data = value;
        next = nullptr;
    }
};

class LinkedList {
private:
    Node* head;

public:
    LinkedList() {
        head = nullptr;
    }

    // Insertion
    void insert(int data) {
        Node* newNode = new Node(data);

        if (head == nullptr) {
            head = newNode;
            return;
        }

        Node* current = head;

        while (current->next != nullptr) {
            current = current->next;
        }

        current->next = newNode;
    }

    // Traversal
    void display() {
        Node* current = head;

        while (current != nullptr) {
            cout << current->data << " -> ";
            current = current->next;
        }

        cout << "nullptr" << endl;
    }

    // Searching
    int search(int target) {
        Node* current = head;
        int position = 0;

        while (current != nullptr) {
            if (current->data == target) {
                return position;
            }

            current = current->next;
            position++;
        }

        return -1;
    }

    // Deletion
    void deleteNode(int target) {
        if (head == nullptr) return;

        if (head->data == target) {
            Node* temp = head;
            head = head->next;
            delete temp;
            return;
        }

        Node* current = head;

        while (current->next != nullptr) {
            if (current->next->data == target) {
                Node* temp = current->next;
                current->next = temp->next;
                delete temp;
                return;
            }

            current = current->next;
        }
    }
};`,

  javascript: `// Singly Linked List using JavaScript

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    // Insertion
    insert(data) {
        const newNode = new Node(data);

        if (!this.head) {
            this.head = newNode;
            return;
        }

        let current = this.head;

        while (current.next) {
            current = current.next;
        }

        current.next = newNode;
    }

    // Traversal
    display() {
        let current = this.head;

        while (current) {
            console.log(current.data);
            current = current.next;
        }
    }

    // Searching
    search(target) {
        let current = this.head;
        let position = 0;

        while (current) {
            if (current.data === target) {
                return position;
            }

            current = current.next;
            position++;
        }

        return -1;
    }

    // Deletion
    delete(target) {
        if (!this.head) return;

        if (this.head.data === target) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;

        while (current.next) {
            if (current.next.data === target) {
                current.next = current.next.next;
                return;
            }

            current = current.next;
        }
    }
}

const list = new LinkedList();

list.insert(10);
list.insert(20);
list.insert(30);

list.display();
console.log("Position:", list.search(20));
list.delete(20);
list.display();`,
};

export const LIST_COMPLEXITY = [
  {
    operation: "Access",
    best: "O(1)",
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
    operation: "Insertion at Beginning",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Insertion at End",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Insertion at Position",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Deletion at Beginning",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Deletion at Position",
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

export const LIST_COMPLEXITY_NOTES = [
  "Accessing an element requires traversal from the head, so it takes O(n) time.",
  "Searching requires sequential traversal and takes O(n) time in the worst case.",
  "Insertion at the beginning takes O(1) because only the head pointer needs updating.",
  "Insertion at the end takes O(n) without a tail pointer, but O(1) with a maintained tail pointer.",
  "Deletion takes O(1) when the target node and necessary previous-node reference are already available.",
  "Linked lists require additional memory for storing pointers or references.",
];
