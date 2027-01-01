
import Link from "next/link";
import {
  Home,
  ChevronRight,
  Layers3,
  ArrowRight,
  Grid3X3,
  Link2,
  Layers,
  List,
  GitBranch,
  Network,
  Binary,
  Workflow,
} from "lucide-react";

import "./data.css";

const DATA_STRUCTURES = [
  {
    title: "Array",
    description: "Linear collection of elements stored in contiguous memory.",
    href: "/data-structures/arrays",
    icon: Grid3X3,
  },
  {
    title: "Linked List",
    description: "Linear collection of nodes connected by pointers.",
    href: "/data-structures/linked-lists",
    icon: Link2,
  },
  {
    title: "Stack",
    description: "Follows LIFO (Last In, First Out) principle.",
    href: "/data-structures/stacks",
    icon: Layers,
  },
  {
    title: "Queue",
    description: "Follows FIFO (First In, First Out) principle.",
    href: "/data-structures/queues",
    icon: List,
  },
  {
    title: "Tree",
    description: "Hierarchical structure of nodes and edges.",
    href: "/data-structures/trees",
    icon: GitBranch,
  },
  {
    title: "Binary Tree",
    description: "A tree where each node has at most two children.",
    href: "/data-structures/trees",
    icon: Workflow,
  },
  {
    title: "Heap",
    description: "A complete binary tree that satisfies heap property.",
    href: "/data-structures/heaps",
    icon: Binary,
  },
  {
    title: "Graph",
    description: "A collection of nodes connected by edges.",
    href: "/data-structures/graphs",
    icon: Network,
  },
];

export default function DataStructuresPage() {
  return (
    <main className="data-page">
      {/* Breadcrumb */}
      <div className="data-breadcrumb">
        <Link href="/">
          <Home size={17} />
          <span>Home</span>
        </Link>

        <ChevronRight size={17} />

        <span className="data-breadcrumb-active">
          Data Structure
        </span>
      </div>

      {/* Heading */}
      <section className="data-hero">
        <div className="data-hero-icon">
          <Layers3 size={42} />
        </div>

        <div>
          <h1>Data Structures</h1>
          <p>
            Explore fundamental data structures, their
            operations and visualizations.
          </p>
        </div>
      </section>

      {/* Data Structure Cards */}
      <section className="data-grid">
        {DATA_STRUCTURES.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              href={item.href}
              className="data-card"
              key={item.title}
            >
              <div className="data-card-visual">
                <Icon size={76} strokeWidth={1.7} />
              </div>

              <div className="data-card-content">
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>

                <div className="data-card-arrow">
                  <ArrowRight size={21} />
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
