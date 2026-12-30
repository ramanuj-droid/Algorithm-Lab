
import {
  Home,
  PlayCircle,
  ChartNoAxesCombined,
  Layers,
  BookOpen,
  Code2,
  Settings,
  Grid3X3,
  List,
  Boxes,
  GitBranch,
  Network,
  Binary,
  Database,
  TreeDeciduous,
  Workflow,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  {
    title: "Home",
    href: "/",
    icon: Home,
  },
  {
    title: "Algo Visualizer",
    href: "/visualizer",
    icon: PlayCircle,
  },
  {
    title: "Complexity Analyser",
    href: "/complexity",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Data Structures",
    icon: Layers,
    children: [
      {
        title: "Arrays",
        href: "/data-structures/arrays",
        icon: Grid3X3,
      },
      {
        title: "Linked Lists",
        href: "/data-structures/linked-lists",
        icon: List,
      },
      {
        title: "Stacks",
        href: "/data-structures/stacks",
        icon: Boxes,
      },
      {
        title: "Queues",
        href: "/data-structures/queues",
        icon: Workflow,
      },
      {
        title: "Hash Tables",
        href: "/data-structures/hash-tables",
        icon: Database,
      },
      {
        title: "Trees",
        href: "/data-structures/trees",
        icon: TreeDeciduous,
      },
      {
        title: "Heaps",
        href: "/data-structures/heaps",
        icon: Binary,
      },
      {
        title: "Graphs",
        href: "/data-structures/graphs",
        icon: Network,
      },
      {
        title: "Tries",
        href: "/data-structures/tries",
        icon: GitBranch,
      },
      {
        title: "Disjoint Set",
        href: "/data-structures/disjoint-set",
        icon: Workflow,
      },
      {
        title: "Segment Trees",
        href: "/data-structures/segment-trees",
        icon: GitBranch,
      },
      {
        title: "Fenwick Trees",
        href: "/data-structures/fenwick-trees",
        icon: Binary,
      },
    ],
  },
  {
    title: "Algorithms Library",
    href: "/algorithms",
    icon: BookOpen,
  },
  {
    title: "Practice",
    href: "/practice",
    icon: Code2,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];
