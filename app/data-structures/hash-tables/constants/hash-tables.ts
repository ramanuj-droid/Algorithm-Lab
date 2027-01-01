
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const HASH_TABLE_INTRODUCTION = {
  title: "Introduction to Hash Tables",
  description:
    "A hash table is a data structure that stores key-value pairs and uses a hash function to calculate where each value should be stored. It provides efficient insertion, deletion, and lookup operations.",
  definition:
    "A hash table is a data structure that maps keys to values using a hash function, which converts each key into an index in an underlying array. When multiple keys map to the same index, a collision-handling technique is required.",
  keyPoints: [
    "A hash table stores data in key-value pairs.",
    "A hash function converts a key into an array index.",
    "The calculated index determines where a value is stored.",
    "A collision occurs when multiple keys map to the same index.",
    "Separate chaining handles collisions using buckets such as linked lists.",
    "Open addressing handles collisions by finding another available slot.",
    "Load factor measures the ratio of stored entries to table capacity.",
    "Resizing and rehashing help maintain efficient performance.",
    "Average insertion, deletion, and lookup operations take O(1) time.",
    "Worst-case operations can take O(n) time.",
  ],
  image: "/data-structures/hash-table.png",
  imageAlt: "Hash table showing keys, hash function, array indexes and collisions",
};

export const HASH_TABLE_OPERATIONS: DSOperation[] = [
  {
    name: "Insertion",
    description:
      "Adding a new key-value pair to the hash table by calculating the key's hash index.",
    steps: [
      "Accept the key and its associated value.",
      "Pass the key through the hash function.",
      "Calculate the corresponding array index.",
      "Store the key-value pair at the calculated position.",
      "If a collision occurs, use the selected collision-handling technique.",
      "Update the table size and resize when necessary.",
    ],
    example:
      "Insert key 'name' with value 'Alex'. The hash function calculates an index and stores the pair at that location.",
  },
  {
    name: "Searching / Lookup",
    description:
      "Retrieving the value associated with a particular key.",
    steps: [
      "Accept the key to search for.",
      "Calculate its hash using the hash function.",
      "Determine the corresponding array index.",
      "Check the bucket or slot at that index.",
      "Resolve collisions if multiple keys share the index.",
      "Return the value if the key is found.",
    ],
    example:
      "Searching for 'name' calculates its hash index and returns the associated value 'Alex'.",
  },
  {
    name: "Deletion",
    description:
      "Removing a key-value pair from the hash table.",
    steps: [
      "Accept the key that needs to be deleted.",
      "Calculate the key's hash index.",
      "Locate the key in the corresponding bucket or slot.",
      "Remove the key-value pair.",
      "Maintain the collision-handling structure.",
      "Update the table size.",
    ],
    example:
      "Delete key 'name' to remove its associated value 'Alex' from the hash table.",
  },
  {
    name: "Collision Handling",
    description:
      "Managing situations where two or more different keys produce the same hash index.",
    steps: [
      "Calculate the hash index for each key.",
      "Check whether the calculated index is already occupied.",
      "If using separate chaining, store colliding entries in the same bucket.",
      "If using open addressing, search for another available slot.",
      "Maintain the ability to locate each key during lookup and deletion.",
    ],
    example:
      "If keys 12 and 22 both hash to index 2, separate chaining stores both entries in bucket 2.",
  },
  {
    name: "Resizing and Rehashing",
    description:
      "Increasing the hash table capacity and redistributing existing entries when the load factor becomes too high.",
    steps: [
      "Calculate the current load factor.",
      "Compare it with the configured threshold.",
      "Create a larger underlying array.",
      "Recalculate the hash index for every existing key.",
      "Insert each key-value pair into its new position.",
      "Replace the old table with the resized table.",
    ],
    example:
      "If a table with capacity 10 stores 8 entries, its load factor is 0.8. A resizing policy may increase its capacity.",
  },
];

export const HASH_TABLE_CODES: Record<DSCodeLanguage, string> = {
  python: `# Hash Table implementation using Python
# Separate Chaining

class HashTable:
    def __init__(self, capacity=10):
        self.capacity = capacity
        self.table = [[] for _ in range(capacity)]

    # Hash Function
    def hash_function(self, key):
        return hash(key) % self.capacity

    # Insert
    def insert(self, key, value):
        index = self.hash_function(key)
        bucket = self.table[index]

        for i, (existing_key, _) in enumerate(bucket):
            if existing_key == key:
                bucket[i] = (key, value)
                return

        bucket.append((key, value))

    # Search
    def search(self, key):
        index = self.hash_function(key)

        for existing_key, value in self.table[index]:
            if existing_key == key:
                return value

        return None

    # Delete
    def delete(self, key):
        index = self.hash_function(key)
        bucket = self.table[index]

        for i, (existing_key, _) in enumerate(bucket):
            if existing_key == key:
                bucket.pop(i)
                return True

        return False

    # Display
    def display(self):
        for index, bucket in enumerate(self.table):
            print(index, ":", bucket)


ht = HashTable()

ht.insert("name", "Alex")
ht.insert("age", 22)
ht.insert("city", "Delhi")

ht.display()

print("Search:", ht.search("name"))

ht.delete("age")
print("After deletion:")
ht.display()`,

  java: `// Hash Table implementation using Java
// Separate Chaining

import java.util.LinkedList;

class HashTable {
    private static final int SIZE = 10;

    private LinkedList<Entry>[] table;

    static class Entry {
        String key;
        String value;

        Entry(String key, String value) {
            this.key = key;
            this.value = value;
        }
    }

    HashTable() {
        table = new LinkedList[SIZE];

        for (int i = 0; i < SIZE; i++) {
            table[i] = new LinkedList<>();
        }
    }

    // Hash Function
    int hashFunction(String key) {
        return Math.floorMod(key.hashCode(), SIZE);
    }

    // Insert
    void insert(String key, String value) {
        int index = hashFunction(key);

        for (Entry entry : table[index]) {
            if (entry.key.equals(key)) {
                entry.value = value;
                return;
            }
        }

        table[index].add(new Entry(key, value));
    }

    // Search
    String search(String key) {
        int index = hashFunction(key);

        for (Entry entry : table[index]) {
            if (entry.key.equals(key)) {
                return entry.value;
            }
        }

        return null;
    }

    // Delete
    boolean delete(String key) {
        int index = hashFunction(key);

        return table[index].removeIf(
            entry -> entry.key.equals(key)
        );
    }

    public static void main(String[] args) {
        HashTable ht = new HashTable();

        ht.insert("name", "Alex");
        ht.insert("age", "22");

        System.out.println(ht.search("name"));

        ht.delete("age");
    }
}`,

  cpp: `// Hash Table implementation using C++
// Separate Chaining

#include <iostream>
#include <vector>
#include <list>
#include <string>
using namespace std;

class HashTable {
private:
    static const int SIZE = 10;

    vector<list<pair<string, string>>> table;

    // Hash Function
    int hashFunction(string key) {
        int hash = 0;

        for (char ch : key) {
            hash = (hash * 31 + ch) % SIZE;
        }

        return hash;
    }

public:
    HashTable() {
        table.resize(SIZE);
    }

    // Insert
    void insert(string key, string value) {
        int index = hashFunction(key);

        for (auto& entry : table[index]) {
            if (entry.first == key) {
                entry.second = value;
                return;
            }
        }

        table[index].push_back({key, value});
    }

    // Search
    string search(string key) {
        int index = hashFunction(key);

        for (auto& entry : table[index]) {
            if (entry.first == key) {
                return entry.second;
            }
        }

        return "Not Found";
    }

    // Delete
    void remove(string key) {
        int index = hashFunction(key);

        for (auto it = table[index].begin();
             it != table[index].end(); ++it) {

            if (it->first == key) {
                table[index].erase(it);
                return;
            }
        }
    }

    // Display
    void display() {
        for (int i = 0; i < SIZE; i++) {
            cout << i << ": ";

            for (auto& entry : table[i]) {
                cout << "(" << entry.first
                     << ", " << entry.second << ") ";
            }

            cout << endl;
        }
    }
};

int main() {
    HashTable ht;

    ht.insert("name", "Alex");
    ht.insert("age", "22");
    ht.insert("city", "Delhi");

    ht.display();

    cout << "Search: " << ht.search("name") << endl;

    ht.remove("age");

    return 0;
}`,

  javascript: `// Hash Table implementation using JavaScript
// Separate Chaining

class HashTable {
    constructor(capacity = 10) {
        this.capacity = capacity;
        this.table = Array.from(
            { length: capacity },
            () => []
        );
    }

    // Hash Function
    hashFunction(key) {
        let hash = 0;

        for (const char of key) {
            hash = (hash * 31 + char.charCodeAt(0))
                % this.capacity;
        }

        return hash;
    }

    // Insert
    insert(key, value) {
        const index = this.hashFunction(key);
        const bucket = this.table[index];

        for (const entry of bucket) {
            if (entry.key === key) {
                entry.value = value;
                return;
            }
        }

        bucket.push({ key, value });
    }

    // Search
    search(key) {
        const index = this.hashFunction(key);

        for (const entry of this.table[index]) {
            if (entry.key === key) {
                return entry.value;
            }
        }

        return null;
    }

    // Delete
    delete(key) {
        const index = this.hashFunction(key);
        const bucket = this.table[index];

        const position = bucket.findIndex(
            entry => entry.key === key
        );

        if (position === -1) return false;

        bucket.splice(position, 1);
        return true;
    }

    // Display
    display() {
        this.table.forEach((bucket, index) => {
            console.log(index, bucket);
        });
    }
}

const ht = new HashTable();

ht.insert("name", "Alex");
ht.insert("age", 22);
ht.insert("city", "Delhi");

ht.display();

console.log("Search:", ht.search("name"));

ht.delete("age");
ht.display();`,
};

export const HASH_TABLE_COMPLEXITY = [
  {
    operation: "Insertion",
    best: "O(1)",
    average: "O(1)",
    worst: "O(n)",
  },
  {
    operation: "Search / Lookup",
    best: "O(1)",
    average: "O(1)",
    worst: "O(n)",
  },
  {
    operation: "Deletion",
    best: "O(1)",
    average: "O(1)",
    worst: "O(n)",
  },
  {
    operation: "Collision Handling",
    best: "O(1)",
    average: "O(1)",
    worst: "O(n)",
  },
  {
    operation: "Resizing / Rehashing",
    best: "O(n)",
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

export const HASH_TABLE_COMPLEXITY_NOTES = [
  "Insertion, lookup, and deletion take O(1) average time when the hash function distributes keys effectively.",
  "Worst-case operations can take O(n) when many keys collide in the same bucket.",
  "Separate chaining stores colliding entries in the same bucket.",
  "Open addressing searches for another available slot when a collision occurs.",
  "The load factor is calculated as the number of stored entries divided by the table capacity.",
  "Resizing requires redistributing existing entries and generally takes O(n) time.",
  "Hash tables require O(n + m) space, where n is the number of entries and m is the number of buckets.",
];
