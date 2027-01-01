
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  GRAPH_INTRODUCTION,
  GRAPH_OPERATIONS,
  GRAPH_CODES,
  GRAPH_COMPLEXITY,
  GRAPH_COMPLEXITY_NOTES,
} from "./constants/graphs";

import "./graphs.css";

export default function GraphsPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Graphs"
        description="Learn how graphs represent relationships, networks, and connections using vertices and edges."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...GRAPH_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={GRAPH_OPERATIONS}
            />

            <DSImplementation
              codes={GRAPH_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Graph"
            description="Time complexity of common graph operations using an adjacency-list representation."
            timeComplexity={GRAPH_COMPLEXITY}
            spaceComplexity="O(V + E) for an adjacency-list representation, where V is the number of vertices and E is the number of edges."
            notes={GRAPH_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
