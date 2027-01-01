
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  LIST_INTRODUCTION,
  LIST_OPERATIONS,
  LIST_CODES,
  LIST_COMPLEXITY,
  LIST_COMPLEXITY_NOTES,
} from "./constants/list";

import "./list.css";

export default function LinkedListPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Linked List"
        description="Understand how linked lists connect nodes dynamically using pointers and references."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...LIST_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={LIST_OPERATIONS}
            />

            <DSImplementation
              codes={LIST_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Linked List"
            description="Time complexity of common singly linked list operations. Complexity depends on whether the required node or its predecessor is already available."
            timeComplexity={LIST_COMPLEXITY}
            spaceComplexity="O(n) for storing n nodes. Each node stores its data and an additional pointer or reference to the next node."
            notes={LIST_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
