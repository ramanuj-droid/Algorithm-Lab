
import type { DSOperation } from "@/app/data-structures/components/DSOperations";
import type { DSCodeLanguage } from "@/app/data-structures/components/DSImplementation";

export const GRAPH_INTRODUCTION = {
  title: "Introduction to Graphs",
  description:
    "A graph is a non-linear data structure consisting of vertices and edges. It represents relationships and connections between different entities and is widely used in networks, maps, social media, and routing systems.",
  definition:
    "A graph is a mathematical and computational structure represented as G = (V, E), where V is a set of vertices (nodes) and E is a set of edges connecting pairs of vertices.",
  keyPoints: [
    "A graph consists of vertices and edges.",
    "Vertices represent entities or objects.",
    "Edges represent connections or relationships between vertices.",
    "An undirected graph has edges without a specific direction.",
    "A directed graph has edges with a defined direction.",
    "A weighted graph assigns a value or cost to each edge.",
    "An unweighted graph treats all edges equally.",
    "A path is a sequence of vertices connected through edges.",
    "A cycle is a path that starts and ends at the same vertex.",
    "A connected graph has a path between every pair of vertices.",
    "Graphs can be represented using adjacency matrices or adjacency lists.",
    "BFS and DFS are two fundamental graph traversal algorithms.",
  ],
  image: "/data-structures/graph.png",
  imageAlt: "Graph data structure showing vertices and connecting edges",
};

export const GRAPH_OPERATIONS: DSOperation[] = [
  {
    name: "Insertion of Vertex",
    description:
      "Adding a new vertex to the graph.",
    steps: [
      "Create a new vertex with a unique identifier.",
      "Add the vertex to the graph.",
      "Initialize its adjacency list or matrix entry.",
      "The new vertex can now be connected to other vertices.",
    ],
    example:
      "Adding vertex D to a graph containing A, B, and C creates a new vertex D.",
  },
  {
    name: "Insertion of Edge",
    description:
      "Creating a connection between two vertices.",
    steps: [
      "Select the source vertex.",
      "Select the destination vertex.",
      "Check whether both vertices exist.",
      "Add the connection to the graph representation.",
      "For an undirected graph, update both vertices' adjacency lists.",
    ],
    example:
      "Adding an edge between A and B connects the two vertices. In an undirected graph, both A and B reference each other.",
  },
  {
    name: "Deletion",
    description:
      "Removing a vertex or an edge from the graph.",
    steps: [
      "Identify the vertex or edge to remove.",
      "If removing an edge, remove its connection from the graph.",
      "For an undirected graph, remove the connection from both endpoints.",
      "If removing a vertex, also remove all edges connected to it.",
      "Update the graph representation.",
    ],
    example:
      "Deleting edge A-B removes the connection between A and B without deleting either vertex.",
  },
  {
    name: "Breadth First Search (BFS)",
    description:
      "Traversing a graph level by level using a queue. BFS explores all immediate neighbors before moving to the next level.",
    steps: [
      "Select a starting vertex.",
      "Mark the starting vertex as visited.",
      "Insert it into a queue.",
      "Remove the front vertex from the queue.",
      "Visit all its unvisited neighbors and add them to the queue.",
      "Repeat until the queue becomes empty.",
    ],
    example:
      "For A connected to B and C, and B connected to D, BFS starting from A visits A, B, C, D (depending on neighbor order).",
  },
  {
    name: "Depth First Search (DFS)",
    description:
      "Traversing a graph by exploring one path as deeply as possible before backtracking. DFS can use recursion or a stack.",
    steps: [
      "Select a starting vertex.",
      "Mark the starting vertex as visited.",
      "Visit an unvisited adjacent vertex.",
      "Continue exploring deeper vertices.",
      "Backtrack when no unvisited neighbor remains.",
      "Continue until all reachable vertices are visited.",
    ],
    example:
      "For A connected to B and C, and B connected to D, DFS starting from A may visit A, B, D, C.",
  },
  {
    name: "Searching",
    description:
      "Finding a particular vertex or determining whether it is reachable from a starting vertex.",
    steps: [
      "Select the starting vertex.",
      "Choose BFS or DFS for traversal.",
      "Mark visited vertices to avoid repeated processing.",
      "Compare each visited vertex with the target.",
      "Stop when the target is found or all reachable vertices are explored.",
    ],
    example:
      "Search for D starting from A using BFS to determine whether D is reachable.",
  },
];

export const GRAPH_CODES: Record<DSCodeLanguage, string> = {
  python: `# Graph implementation using Python
# Adjacency List + BFS + DFS

from collections import deque

class Graph:
    def __init__(self):
        self.adj = {}

    # Add Vertex
    def add_vertex(self, vertex):
        if vertex not in self.adj:
            self.adj[vertex] = []

    # Add Undirected Edge
    def add_edge(self, u, v):
        self.add_vertex(u)
        self.add_vertex(v)

        self.adj[u].append(v)
        self.adj[v].append(u)

    # BFS
    def bfs(self, start):
        visited = {start}
        queue = deque([start])

        while queue:
            vertex = queue.popleft()
            print(vertex, end=" ")

            for neighbor in self.adj[vertex]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)

    # DFS
    def dfs(self, start, visited=None):
        if visited is None:
            visited = set()

        visited.add(start)
        print(start, end=" ")

        for neighbor in self.adj[start]:
            if neighbor not in visited:
                self.dfs(neighbor, visited)


graph = Graph()

graph.add_edge("A", "B")
graph.add_edge("A", "C")
graph.add_edge("B", "D")
graph.add_edge("C", "E")

print("BFS:")
graph.bfs("A")

print("\\nDFS:")
graph.dfs("A")`,

  java: `// Graph implementation using Java
// Adjacency List + BFS + DFS

import java.util.*;

class Graph {
    private Map<Integer, List<Integer>> adj = new HashMap<>();

    // Add Vertex
    void addVertex(int vertex) {
        adj.putIfAbsent(vertex, new ArrayList<>());
    }

    // Add Undirected Edge
    void addEdge(int u, int v) {
        addVertex(u);
        addVertex(v);

        adj.get(u).add(v);
        adj.get(v).add(u);
    }

    // BFS
    void bfs(int start) {
        Set<Integer> visited = new HashSet<>();
        Queue<Integer> queue = new LinkedList<>();

        visited.add(start);
        queue.offer(start);

        while (!queue.isEmpty()) {
            int vertex = queue.poll();
            System.out.print(vertex + " ");

            for (int neighbor : adj.get(vertex)) {
                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.offer(neighbor);
                }
            }
        }
    }

    // DFS
    void dfs(int vertex, Set<Integer> visited) {
        visited.add(vertex);
        System.out.print(vertex + " ");

        for (int neighbor : adj.get(vertex)) {
            if (!visited.contains(neighbor)) {
                dfs(neighbor, visited);
            }
        }
    }

    public static void main(String[] args) {
        Graph graph = new Graph();

        graph.addEdge(1, 2);
        graph.addEdge(1, 3);
        graph.addEdge(2, 4);
        graph.addEdge(3, 5);

        System.out.println("BFS:");
        graph.bfs(1);

        System.out.println("\\nDFS:");
        graph.dfs(1, new HashSet<>());
    }
}`,

  cpp: `// Graph implementation using C++
// Adjacency List + BFS + DFS

#include <iostream>
#include <vector>
#include <queue>
using namespace std;

class Graph {
private:
    vector<vector<int>> adj;

public:
    Graph(int vertices) {
        adj.resize(vertices);
    }

    // Add Undirected Edge
    void addEdge(int u, int v) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    // BFS
    void bfs(int start) {
        vector<bool> visited(adj.size(), false);
        queue<int> q;

        visited[start] = true;
        q.push(start);

        while (!q.empty()) {
            int vertex = q.front();
            q.pop();

            cout << vertex << " ";

            for (int neighbor : adj[vertex]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    q.push(neighbor);
                }
            }
        }
    }

    // DFS
    void dfsHelper(int vertex, vector<bool>& visited) {
        visited[vertex] = true;
        cout << vertex << " ";

        for (int neighbor : adj[vertex]) {
            if (!visited[neighbor]) {
                dfsHelper(neighbor, visited);
            }
        }
    }

    void dfs(int start) {
        vector<bool> visited(adj.size(), false);
        dfsHelper(start, visited);
    }
};

int main() {
    Graph graph(5);

    graph.addEdge(0, 1);
    graph.addEdge(0, 2);
    graph.addEdge(1, 3);
    graph.addEdge(2, 4);

    cout << "BFS: ";
    graph.bfs(0);

    cout << "\\nDFS: ";
    graph.dfs(0);

    return 0;
}`,

  javascript: `// Graph implementation using JavaScript
// Adjacency List + BFS + DFS

class Graph {
    constructor() {
        this.adj = new Map();
    }

    // Add Vertex
    addVertex(vertex) {
        if (!this.adj.has(vertex)) {
            this.adj.set(vertex, []);
        }
    }

    // Add Undirected Edge
    addEdge(u, v) {
        this.addVertex(u);
        this.addVertex(v);

        this.adj.get(u).push(v);
        this.adj.get(v).push(u);
    }

    // BFS
    bfs(start) {
        const visited = new Set([start]);
        const queue = [start];
        let front = 0;

        while (front < queue.length) {
            const vertex = queue[front++];

            console.log(vertex);

            for (const neighbor of this.adj.get(vertex)) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
    }

    // DFS
    dfs(start, visited = new Set()) {
        visited.add(start);
        console.log(start);

        for (const neighbor of this.adj.get(start)) {
            if (!visited.has(neighbor)) {
                this.dfs(neighbor, visited);
            }
        }
    }
}

const graph = new Graph();

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "E");

console.log("BFS:");
graph.bfs("A");

console.log("DFS:");
graph.dfs("A");`,
};

export const GRAPH_COMPLEXITY = [
  {
    operation: "Add Vertex",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Add Edge",
    best: "O(1)",
    average: "O(1)",
    worst: "O(1)",
  },
  {
    operation: "Remove Edge",
    best: "O(1)",
    average: "O(deg(v))",
    worst: "O(V)",
  },
  {
    operation: "Remove Vertex",
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
  {
    operation: "BFS",
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
  {
    operation: "DFS",
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
  {
    operation: "Search",
    best: "O(1)",
    average: "O(V + E)",
    worst: "O(V + E)",
  },
];

export const GRAPH_COMPLEXITY_NOTES = [
  "V represents the number of vertices and E represents the number of edges.",
  "The complexity values assume an adjacency-list representation.",
  "Adding a vertex takes O(1) average time when the graph uses a hash-based adjacency list.",
  "Adding an edge takes O(1) time when adjacency lists are maintained using dynamic arrays and the graph is undirected.",
  "Removing an edge requires searching the relevant adjacency list, taking O(deg(v)) time for an endpoint with degree deg(v).",
  "Removing a vertex requires removing its adjacency list and references from neighboring vertices, taking O(V + E) in the general case.",
  "BFS and DFS take O(V + E) time when traversing the entire graph.",
  "A graph represented by an adjacency list requires O(V + E) space.",
];
