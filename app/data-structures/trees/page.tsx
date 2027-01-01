
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  TREE_INTRODUCTION,
  TREE_OPERATIONS,
  TREE_CODES,
  TREE_COMPLEXITY,
  TREE_COMPLEXITY_NOTES,
} from "./constants/trees";

import "./trees.css";

export default function TreesPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Trees"
        description="Understand hierarchical data structures, node relationships, and tree traversal techniques."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...TREE_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={TREE_OPERATIONS}
            />

            <DSImplementation
              codes={TREE_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Tree"
            description="Time complexity of common binary search tree operations and standard tree traversals."
            timeComplexity={TREE_COMPLEXITY}
            spaceComplexity="O(n) for storing n nodes. Recursive traversal also requires O(h) auxiliary call-stack space, where h represents the height of the tree."
            notes={TREE_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
