
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  QUEUE_INTRODUCTION,
  QUEUE_OPERATIONS,
  QUEUE_CODES,
  QUEUE_COMPLEXITY,
  QUEUE_COMPLEXITY_NOTES,
} from "./constants/queue";

import "./queue.css";

export default function QueuePage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Queue"
        description="Learn how queues organize data using the First In, First Out (FIFO) principle."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="ds-tab-content">
        {activeTab === "introduction" && (
          <DSIntroduction
            {...QUEUE_INTRODUCTION}
          />
        )}

        {activeTab === "operations" && (
          <div className="ds-operations-implementation">
            <DSOperations
              operations={QUEUE_OPERATIONS}
            />

            <DSImplementation
              codes={QUEUE_CODES}
            />
          </div>
        )}

        {activeTab === "complexity" && (
          <DSComplexity
            title="Queue"
            description="Time complexity of common queue operations. These values assume an efficient queue implementation using a circular array or linked list."
            timeComplexity={QUEUE_COMPLEXITY}
            spaceComplexity="O(n) for storing n elements. A queue requires storage for its elements along with the front and rear tracking information."
            notes={QUEUE_COMPLEXITY_NOTES}
          />
        )}
      </div>
    </main>
  );
}
