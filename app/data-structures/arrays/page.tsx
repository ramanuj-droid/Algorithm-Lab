
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import { ARRAY_OPERATIONS, ARRAY_CODES, ARRAY_COMPLEXITY, ARRAY_INTRODUCTION, ARRAY_COMPLEXITY_NOTES,} from "./constants/arrays";

import "./arrays.css";

export default function ArraysPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader title="Arrays"
        description="Learn how arrays store, access, and manage data using indexed memory locations."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction {...ARRAY_INTRODUCTION} />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations operations={ARRAY_OPERATIONS} />

            <DSImplementation
              codes={ARRAY_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Array"
            description="Time complexity of common array operations. These values assume a conventional array; insertion and deletion costs depend on the position and whether resizing is required."
            timeComplexity={ARRAY_COMPLEXITY}
            spaceComplexity="O(n) for storing n elements. An array uses contiguous memory for its elements. Auxiliary space depends on the operation being performed."
            notes={ARRAY_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
