
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  STACK_INTRODUCTION,
  STACK_OPERATIONS,
  STACK_CODES,
  STACK_COMPLEXITY,
  STACK_COMPLEXITY_NOTES,
} from "./constants/stack";

import "./stack.css";

export default function StackPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Stack"
        description="Learn how stacks organize data using the Last In, First Out (LIFO) principle."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...STACK_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={STACK_OPERATIONS}
            />

            <DSImplementation
              codes={STACK_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Stack"
            description="Time complexity of common stack operations. These values assume a conventional stack implementation."
            timeComplexity={STACK_COMPLEXITY}
            spaceComplexity="O(n) for storing n elements. Stack implementations using arrays or linked lists require storage for the elements and their underlying structure."
            notes={STACK_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
