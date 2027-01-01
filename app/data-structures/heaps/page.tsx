
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  HEAP_INTRODUCTION,
  HEAP_OPERATIONS,
  HEAP_CODES,
  HEAP_COMPLEXITY,
  HEAP_COMPLEXITY_NOTES,
} from "./constants/heaps";

import "./heaps.css";

export default function HeapsPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Heaps"
        description="Understand how binary heaps organize elements using the Min Heap and Max Heap properties."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...HEAP_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={HEAP_OPERATIONS}
            />

            <DSImplementation
              codes={HEAP_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Heap"
            description="Time complexity of common binary heap operations, based on an array-backed Min Heap or Max Heap."
            timeComplexity={HEAP_COMPLEXITY}
            spaceComplexity="O(n) for storing n elements in the heap array. Standard in-place heap sort requires O(1) auxiliary space."
            notes={HEAP_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
