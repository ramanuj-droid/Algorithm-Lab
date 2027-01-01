"use client";

import {  BookOpen,  Settings2,  ChartNoAxesCombined,} from "lucide-react";
import "./DSTabs.css";

export type DSTabType =  | "introduction"  | "operations"  | "complexity";

interface DSTabsProps {
  activeTab: DSTabType;
  onTabChange: (tab: DSTabType) => void;
}

const TABS = [
  {  id: "introduction" as DSTabType, label: "Introduction",    icon: BookOpen,  },
  {  id: "operations" as DSTabType,   label: "Operations & Implementation",    icon: Settings2,  },
  {  id: "complexity" as DSTabType,   label: "Complexity Analysis",    icon: ChartNoAxesCombined,  },
];

export default function DSTabs({
  activeTab,
  onTabChange,
}: DSTabsProps) {
  return (
    <div className="ds-tabs-wrapper">
      <div className="ds-tabs">
        {TABS.map((tab) => {
          const Icon = tab.icon;

          return (
            <button key={tab.id}
              type="button"
              className={`ds-tab ${ activeTab === tab.id ? "active" : "" }`}
              onClick={() => onTabChange(tab.id)}>
              <Icon size={17} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
