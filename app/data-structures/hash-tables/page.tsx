
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  HASH_TABLE_INTRODUCTION,
  HASH_TABLE_OPERATIONS,
  HASH_TABLE_CODES,
  HASH_TABLE_COMPLEXITY,
  HASH_TABLE_COMPLEXITY_NOTES,
} from "./constants/hash-tables";

import "./hash-tables.css";

export default function HashTablesPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Hash Tables"
        description="Learn how hash functions organize key-value pairs for efficient data storage and retrieval."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...HASH_TABLE_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={HASH_TABLE_OPERATIONS}
            />

            <DSImplementation
              codes={HASH_TABLE_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Hash Table"
            description="Time complexity of common hash table operations using a separate chaining implementation."
            timeComplexity={HASH_TABLE_COMPLEXITY}
            spaceComplexity="O(n + m), where n is the number of stored key-value pairs and m is the number of buckets in the underlying table."
            notes={HASH_TABLE_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
