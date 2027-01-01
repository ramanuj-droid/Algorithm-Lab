
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type {
  DSCodeLanguage,
} from "@/app/data-structures/components/DSImplementation";
import type {
  DSComplexityRow,
} from "@/app/data-structures/components/DSComplexity";

export const TRIES_INTRODUCTION = {
  title: "Trie (Prefix Tree)",
  description:
    "A Trie is a tree-based data structure used to store and retrieve strings efficiently, especially when working with prefixes.",
  definition:
    "A Trie is a specialized tree in which each node represents a character of a string. Characters are stored along paths from the root, and a marker identifies the end of a complete word.",
  keyPoints: [
    "Each node represents a character.",
    "The root node represents an empty prefix.",
    "A path from the root represents a prefix or word.",
    "A terminal marker indicates the end of a complete word.",
    "Multiple words can share common prefixes.",
    "Tries are commonly used in autocomplete and dictionary searches.",
  ],
};

export const TRIES_OPERATIONS: DSOperation[] = [
  {
    name: "1. Insert",
    description:
      "Insert a word into the Trie by creating nodes for characters that do not already exist.",
    steps: [
      "Start from the root node.",
      "Read each character of the word.",
      "Check whether the current node has a child for that character.",
      "Create a new node if the character does not exist.",
      "Move to the child node and continue.",
      "Mark the final node as the end of a word.",
    ],
    example: 'Insert "cat" into an empty Trie.',
  },
  {
    name: "2. Search",
    description:
      "Check whether a complete word exists in the Trie.",
    steps: [
      "Start from the root node.",
      "Follow the child node corresponding to each character.",
      "If a required character is missing, the word does not exist.",
      "After processing all characters, check the end-of-word marker.",
      "Return true only if the final node marks a complete word.",
    ],
    example: 'Search "cat" after inserting "cat" and "car".',
  },
  {
    name: "3. Prefix Search",
    description:
      "Check whether at least one stored word begins with a given prefix.",
    steps: [
      "Start from the root node.",
      "Traverse the characters of the prefix.",
      "If any required character is missing, return false.",
      "If all characters are found, return true.",
      "A complete-word marker is not required.",
    ],
    example: 'Check whether the prefix "ca" exists.',
  },
  {
    name: "4. Delete",
    description:
      "Remove a word while preserving nodes that are still required by other words.",
    steps: [
      "Traverse the Trie to locate the word.",
      "Check that the final node marks a complete word.",
      "Remove its end-of-word marker.",
      "Delete unnecessary nodes that have no children and are not terminal nodes.",
      "Preserve shared prefixes used by other words.",
    ],
    example: 'Delete "car" while keeping "cat" in the Trie.',
  },
];

export const TRIES_CODES: Record<DSCodeLanguage, string> = {
  python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()

            node = node.children[char]

        node.is_end = True

    def search(self, word):
        node = self.root

        for char in word:
            if char not in node.children:
                return False

            node = node.children[char]

        return node.is_end

    def starts_with(self, prefix):
        node = self.root

        for char in prefix:
            if char not in node.children:
                return False

            node = node.children[char]

        return True


trie = Trie()
trie.insert("cat")
trie.insert("car")

print(trie.search("cat"))       # True
print(trie.search("can"))       # False
print(trie.starts_with("ca"))   # True`,

  java: `import java.util.HashMap;
import java.util.Map;

class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    boolean isEnd = false;
}

class Trie {
    private TrieNode root;

    public Trie() {
        root = new TrieNode();
    }

    public void insert(String word) {
        TrieNode node = root;

        for (char ch : word.toCharArray()) {
            node.children.putIfAbsent(ch, new TrieNode());
            node = node.children.get(ch);
        }

        node.isEnd = true;
    }

    public boolean search(String word) {
        TrieNode node = root;

        for (char ch : word.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return false;
            }

            node = node.children.get(ch);
        }

        return node.isEnd;
    }

    public boolean startsWith(String prefix) {
        TrieNode node = root;

        for (char ch : prefix.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return false;
            }

            node = node.children.get(ch);
        }

        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Trie trie = new Trie();

        trie.insert("cat");
        trie.insert("car");

        System.out.println(trie.search("cat"));
        System.out.println(trie.search("can"));
        System.out.println(trie.startsWith("ca"));
    }
}`,

  cpp: `#include <iostream>
#include <unordered_map>
#include <string>
using namespace std;

struct TrieNode {
    unordered_map<char, TrieNode*> children;
    bool isEnd = false;
};

class Trie {
private:
    TrieNode* root;

public:
    Trie() {
        root = new TrieNode();
    }

    void insert(string word) {
        TrieNode* node = root;

        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                node->children[ch] = new TrieNode();
            }

            node = node->children[ch];
        }

        node->isEnd = true;
    }

    bool search(string word) {
        TrieNode* node = root;

        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }

            node = node->children[ch];
        }

        return node->isEnd;
    }

    bool startsWith(string prefix) {
        TrieNode* node = root;

        for (char ch : prefix) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }

            node = node->children[ch];
        }

        return true;
    }
};

int main() {
    Trie trie;

    trie.insert("cat");
    trie.insert("car");

    cout << trie.search("cat") << endl;
    cout << trie.search("can") << endl;
    cout << trie.startsWith("ca") << endl;

    return 0;
}`,

  javascript: `class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;

    for (const char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }

      node = node.children[char];
    }

    node.isEnd = true;
  }

  search(word) {
    let node = this.root;

    for (const char of word) {
      if (!node.children[char]) {
        return false;
      }

      node = node.children[char];
    }

    return node.isEnd;
  }

  startsWith(prefix) {
    let node = this.root;

    for (const char of prefix) {
      if (!node.children[char]) {
        return false;
      }

      node = node.children[char];
    }

    return true;
  }
}

const trie = new Trie();

trie.insert("cat");
trie.insert("car");

console.log(trie.search("cat"));      // true
console.log(trie.search("can"));      // false
console.log(trie.startsWith("ca"));   // true`,
};

export const TRIES_COMPLEXITY: DSComplexityRow[] = [
  {
    operation: "Insert",
    best: "O(L)",
    average: "O(L)",
    worst: "O(L)",
  },
  {
    operation: "Search",
    best: "O(L)",
    average: "O(L)",
    worst: "O(L)",
  },
  {
    operation: "Prefix Search",
    best: "O(P)",
    average: "O(P)",
    worst: "O(P)",
  },
  {
    operation: "Delete",
    best: "O(L)",
    average: "O(L)",
    worst: "O(L)",
  },
];

export const TRIES_COMPLEXITY_NOTES = [
  "L represents the length of the word being processed.",
  "P represents the length of the prefix being searched.",
  "Time complexity depends on the number of characters, not directly on the number of stored words.",
  "Each character traversal takes O(1) average time when child lookup uses a hash map.",
  "Space complexity depends on the total number of nodes created.",
  "Words with common prefixes share nodes and can reduce storage requirements.",
  "The actual memory usage depends on the child representation and character set.",
];

export const TRIES_SPACE_COMPLEXITY =
  "O(N × L) in the worst case, where N is the number of stored words and L is their maximum length.";
