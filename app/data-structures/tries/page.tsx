
"use client";

import { useState } from "react";

import DSHeader from "../components/DSHeader";
import DSTabs, { DSTabType } from "../components/DSTabs";
import DSIntroduction from "../components/DSIntroduction";
import DSOperations from "../components/DSOperations";
import DSImplementation from "../components/DSImplementation";
import DSComplexity from "../components/DSComplexity";

import {
  TRIES_INTRODUCTION,
  TRIES_OPERATIONS,
  TRIES_CODES,
  TRIES_COMPLEXITY,
  TRIES_COMPLEXITY_NOTES,
  TRIES_SPACE_COMPLEXITY,
} from "./constants/tries";

import "./tries.css";

export default function TriesPage() {
  const [activeTab, setActiveTab] =
    useState<DSTabType>("introduction");

  return (
    <main className="data-structure-page">
      <DSHeader
        title="Trie (Prefix Tree)"
        description="Learn how Tries store strings efficiently and support fast word and prefix searching."
      />

      <DSTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === "introduction" && (
        <section className="ds-tab-content">
          <DSIntroduction
            title={TRIES_INTRODUCTION.title}
            description={TRIES_INTRODUCTION.description}
            definition={TRIES_INTRODUCTION.definition}
            keyPoints={TRIES_INTRODUCTION.keyPoints}
            image="/data-structures/trie.png"
            imageAlt="Trie data structure diagram"
          />
        </section>
      )}

      {activeTab === "operations" && (
        <section className="ds-tab-content ds-operations-implementation">
          <DSOperations operations={TRIES_OPERATIONS} />

          <DSImplementation codes={TRIES_CODES} />
        </section>
      )}

      {activeTab === "complexity" && (
        <section className="ds-tab-content">
          <DSComplexity
            title="Trie Complexity Analysis"
            description="Time and space complexity of common Trie operations."
            timeComplexity={TRIES_COMPLEXITY}
            spaceComplexity={TRIES_SPACE_COMPLEXITY}
            notes={TRIES_COMPLEXITY_NOTES}
          />
        </section>
      )}
    </main>
  );
}
