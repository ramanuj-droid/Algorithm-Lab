"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, CodeXml } from "lucide-react";

import { SIDEBAR_ITEMS } from "../constants/sidebar";
import "./Sidebar.css";

export default function Sidebar() {
  const pathname = usePathname();

  const dataStructures = SIDEBAR_ITEMS.find(
    (item) => item.title === "Data Structures"
  );

  const isDataStructureActive =
    dataStructures?.children?.some(
      (child) => pathname === child.href
    ) ?? false;

  const [isDataStructuresOpen, setIsDataStructuresOpen] =
    useState(isDataStructureActive);

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <CodeXml size={27} strokeWidth={2.5} />
        </div>

        <span className="sidebar-logo-text">Algo Lab</span>
        <span className="sidebar-beta">Beta</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-navigation">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;

          if (item.children) {
            return (
              <div
                className="sidebar-group"
                key={item.title}
              >
                <button
                  className={`sidebar-link sidebar-dropdown-trigger ${
                    isDataStructureActive ? "active" : ""
                  }`}
                  onClick={() =>
                    setIsDataStructuresOpen(
                      !isDataStructuresOpen
                    )
                  }
                  aria-expanded={isDataStructuresOpen}
                >
                  <Icon size={20} />
                  <span>{item.title}</span>
                  <ChevronDown
                    size={17}
                    className={`sidebar-chevron ${
                      isDataStructuresOpen ? "open" : ""
                    }`}
                  />
                </button>

                {isDataStructuresOpen && (
                  <div className="sidebar-submenu">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      const isActive =
                        pathname === child.href;

                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`sidebar-sublink ${
                            isActive ? "active" : ""
                          }`}
                        >
                          <ChildIcon size={17} />
                          <span>{child.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const isActive =
            pathname === item.href;

          return (
            <Link
              href={item.href!}
              key={item.title}
              className={`sidebar-link ${
                isActive ? "active" : ""
              }`}
            >
              <Icon size={20} />

              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-content">
          <div className="sidebar-footer-icon">
            <CodeXml size={24} />
          </div>

          <h3>Master DSA</h3>

          <p>
            Visualize algorithms, understand complexity
            and strengthen your problem-solving skills.
          </p>

          <Link href="/practice" className="sidebar-footer-link">
            Start Practicing
          </Link>
        </div>
      </div>
    </aside>
  );
}