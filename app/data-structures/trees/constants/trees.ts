
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const TREE_INTRODUCTION = {
  title: "Introduction to Trees",
  description:
    "A tree is a non-linear hierarchical data structure consisting of nodes connected through edges. It represents relationships between elements in a parent-child structure, starting from a root node.",
  definition:
    "A tree is a connected, acyclic, non-linear data structure consisting of nodes and edges, where one node acts as the root and the remaining nodes form hierarchical parent-child relationships.",
  keyPoints: [
    "A tree consists of nodes connected through edges.",
    "The topmost node is called the root.",
    "A node can have zero or more child nodes.",
    "A node with no children is called a leaf node.",
    "A node directly connected above another node is its parent.",
    "Nodes sharing the same parent are called siblings.",
    "The depth of a node is the number of edges from the root to that node.",
    "The height of a tree is the maximum number of edges on a path from the root to a leaf.",
    "A tree with n nodes contains exactly n - 1 edges.",
    "Common tree types include binary trees, binary search trees, AVL trees, and heaps.",
  ],
  image: "/data-structures/tree.png",
  imageAlt: "Tree data structure showing root, parent, child and leaf nodes",
};

export const TREE_OPERATIONS: DSOperation[] = [
  {
    name: "Insertion",
    description:
      "Adding a new node to the tree while maintaining its structural rules.",
    steps: [
      "Create a new node containing the required value.",
      "Check whether the tree is empty.",
      "If empty, make the new node the root.",
      "Otherwise, identify the appropriate position according to the tree type.",
      "Connect the new node to its parent.",
    ],
    example:
      "In a binary search tree, inserting 30 into a tree containing 20 and 40 places 30 as the left child of 40.",
  },
  {
    name: "Deletion",
    description:
      "Removing an existing node while maintaining the tree's structural properties.",
    steps: [
      "Search for the node that needs to be deleted.",
      "Identify the node's children and parent.",
      "Remove or replace the node according to the tree type.",
      "Reconnect the affected nodes.",
      "Ensure the tree structure remains valid.",
    ],
    example:
      "In a binary search tree, deleting a leaf node simply removes it and updates its parent's reference.",
  },
  {
    name: "Searching",
    description:
      "Finding a particular value by visiting nodes according to the tree's structure.",
    steps: [
      "Start from the root node.",
      "Compare the current node's value with the target.",
      "If the value matches, return the node.",
      "Otherwise, explore the appropriate child or subtree.",
      "Continue until the value is found or no suitable node remains.",
    ],
    example:
      "In a binary search tree, searching for 30 in a tree rooted at 20 first moves to the right subtree.",
  },
  {
    name: "Traversal",
    description:
      "Visiting every node in a tree in a particular order.",
    steps: [
      "Preorder: Visit the root, traverse the left subtree, then the right subtree.",
      "Inorder: Traverse the left subtree, visit the root, then traverse the right subtree.",
      "Postorder: Traverse the left subtree, traverse the right subtree, then visit the root.",
      "Level Order: Visit nodes level by level from top to bottom.",
    ],
    example:
      "For a tree with root 20, left child 10 and right child 30, preorder gives 20, 10, 30.",
  },
];

export const TREE_CODES: Record<DSCodeLanguage, string> = {
  python: `# Binary Tree implementation using Python

class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None


# Preorder Traversal
def preorder(root):
    if root:
        print(root.data, end=" ")
        preorder(root.left)
        preorder(root.right)


# Inorder Traversal
def inorder(root):
    if root:
        inorder(root.left)
        print(root.data, end=" ")
        inorder(root.right)


# Postorder Traversal
def postorder(root):
    if root:
        postorder(root.left)
        postorder(root.right)
        print(root.data, end=" ")


# Create a binary tree
root = Node(20)
root.left = Node(10)
root.right = Node(30)

root.left.left = Node(5)
root.left.right = Node(15)

print("Preorder:")
preorder(root)

print("\\nInorder:")
inorder(root)

print("\\nPostorder:")
postorder(root)`,

  java: `// Binary Tree implementation using Java

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}

class BinaryTree {

    // Preorder Traversal
    void preorder(Node root) {
        if (root == null) return;

        System.out.print(root.data + " ");
        preorder(root.left);
        preorder(root.right);
    }

    // Inorder Traversal
    void inorder(Node root) {
        if (root == null) return;

        inorder(root.left);
        System.out.print(root.data + " ");
        inorder(root.right);
    }

    // Postorder Traversal
    void postorder(Node root) {
        if (root == null) return;

        postorder(root.left);
        postorder(root.right);
        System.out.print(root.data + " ");
    }

    public static void main(String[] args) {
        BinaryTree tree = new BinaryTree();

        Node root = new Node(20);
        root.left = new Node(10);
        root.right = new Node(30);

        root.left.left = new Node(5);
        root.left.right = new Node(15);

        System.out.println("Preorder:");
        tree.preorder(root);

        System.out.println("\\nInorder:");
        tree.inorder(root);

        System.out.println("\\nPostorder:");
        tree.postorder(root);
    }
}`,

  cpp: `// Binary Tree implementation using C++

#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;

    Node(int value) {
        data = value;
        left = nullptr;
        right = nullptr;
    }
};

// Preorder Traversal
void preorder(Node* root) {
    if (root == nullptr) return;

    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

// Inorder Traversal
void inorder(Node* root) {
    if (root == nullptr) return;

    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

// Postorder Traversal
void postorder(Node* root) {
    if (root == nullptr) return;

    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}

int main() {
    Node* root = new Node(20);

    root->left = new Node(10);
    root->right = new Node(30);

    root->left->left = new Node(5);
    root->left->right = new Node(15);

    cout << "Preorder: ";
    preorder(root);

    cout << "\\nInorder: ";
    inorder(root);

    cout << "\\nPostorder: ";
    postorder(root);

    return 0;
}`,

  javascript: `// Binary Tree implementation using JavaScript

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Preorder Traversal
function preorder(root) {
    if (root === null) return;

    console.log(root.data);
    preorder(root.left);
    preorder(root.right);
}

// Inorder Traversal
function inorder(root) {
    if (root === null) return;

    inorder(root.left);
    console.log(root.data);
    inorder(root.right);
}

// Postorder Traversal
function postorder(root) {
    if (root === null) return;

    postorder(root.left);
    postorder(root.right);
    console.log(root.data);
}

// Create a binary tree
const root = new Node(20);

root.left = new Node(10);
root.right = new Node(30);

root.left.left = new Node(5);
root.left.right = new Node(15);

console.log("Preorder:");
preorder(root);

console.log("Inorder:");
inorder(root);

console.log("Postorder:");
postorder(root);`,
};

export const TREE_COMPLEXITY = [
  {
    operation: "Search",
    best: "O(1)",
    average: "O(log n)",
    worst: "O(n)",
  },
  {
    operation: "Insertion",
    best: "O(1)",
    average: "O(log n)",
    worst: "O(n)",
  },
  {
    operation: "Deletion",
    best: "O(1)",
    average: "O(log n)",
    worst: "O(n)",
  },
  {
    operation: "Preorder Traversal",
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Inorder Traversal",
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Postorder Traversal",
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
  {
    operation: "Level Order Traversal",
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
  },
];

export const TREE_COMPLEXITY_NOTES = [
  "Search, insertion and deletion complexity depends on the tree structure and its height.",
  "For a balanced binary search tree, search, insertion and deletion generally take O(log n) time.",
  "For a skewed binary search tree, these operations can take O(n) time.",
  "All standard tree traversals visit every node exactly once and take O(n) time.",
  "Recursive traversal uses O(h) auxiliary call-stack space, where h is the tree height.",
  "A tree containing n nodes requires O(n) storage.",
  "The complexity table describes a general binary search tree for search, insertion and deletion.",
];
