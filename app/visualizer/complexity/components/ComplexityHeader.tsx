
import { ChartNoAxesCombined } from "lucide-react";
import "./ComplexityHeader.css";

interface ComplexityHeaderProps {
  algorithmName?: string;
}

export default function ComplexityHeader({
  algorithmName = "Bubble Sort",
}: ComplexityHeaderProps) {
  return (
    <div className="complexity-header">
      <div className="complexity-heading">
        <div className="complexity-heading-icon">
          <ChartNoAxesCombined size={20} />
        </div>

        <div>
          <h2>Complexity Analysis</h2>
          <p>Performance analysis of {algorithmName}</p>
        </div>
      </div>

      <span className="complexity-algorithm">
        {algorithmName}
      </span>
    </div>
  );
}
