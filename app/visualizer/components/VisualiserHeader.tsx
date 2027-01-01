"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {  Activity,  Code2,  GitCompareArrows,  ChartNoAxesCombined,  ChevronRight,  Home,} from "lucide-react";
import "./VisualiserHeader.css";

const VISUALISER_TABS = [
  { label: "Visualizer", href: "/visualizer", icon: Activity },
  { label: "Compare", href: "/visualizer/compare", icon: GitCompareArrows },
  { label: "Code", href: "/visualizer/code", icon: Code2 },
  { label: "Complexity", href: "/visualizer/complexity", icon: ChartNoAxesCombined },
];

export default function VisualiserHeader() {
  const pathname = usePathname();
  return (
    <div className="visualiser-header">
      <div className="visualiser-breadcrumb">
        <Link href="/" className="breadcrumb-home">
          <Home size={15} />
          <span>Home</span>
        </Link>
        <ChevronRight size={14} className="breadcrumb-separator" />
        <span className="breadcrumb-current">Visualizer</span>
      </div>
      <nav className="visualiser-tabs">
        {VISUALISER_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href ||
            (tab.href !== "/visualizer" && pathname.startsWith(`${tab.href}/`));
          return (
            <Link key={tab.href} href={tab.href}
              className={`visualiser-tab ${isActive ? "active" : ""}`}>
              <Icon size={17} strokeWidth={2} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}