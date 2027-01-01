
import VisualiserHeader from "../components/VisualiserHeader";
import ComplexityHeader from "./components/ComplexityHeader";
import ComplexityAnalysis from "./components/ComplexityAnalysis";

export default function ComplexityPage() {
  return (
    <div className="complexity-page">
      <VisualiserHeader />

      <ComplexityHeader algorithmName="Bubble Sort" />

      <ComplexityAnalysis
        best="O(n)"
        average="O(n²)"
        worst="O(n²)"
        space="O(1)"
      />
    </div>
  );
}
