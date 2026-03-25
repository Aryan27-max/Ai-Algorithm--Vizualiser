import { AlgorithmVisualizer } from "../../components/visualizer/AlgorithmVisualizer";

export default function BestFirstSearchPage() {
  return (
    <AlgorithmVisualizer
      algorithm="best-first"
      title="Best First Search"
      shortDescription="Best First Search always chooses the next node that appears closest to the goal using a heuristic distance."
      studentExplanation="Think of it like chasing the goal's direction first. It is often quick, but it may ignore longer-term costs and can miss the truly shortest route."
    />
  );
}
