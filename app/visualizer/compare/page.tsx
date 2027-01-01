import VisualiserHeader from "../components/VisualiserHeader";
import CompareWorkspace from "./components/CompareWorkspace";
import CompareAnalysis from "./components/CompareAnalysis";

export default function ComparePage() {
  return (
    <div className="compare-page">
      <VisualiserHeader />
      <CompareWorkspace />
      <CompareAnalysis />
    </div>
  );
}