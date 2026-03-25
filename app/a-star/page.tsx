import { AlgorithmVisualizer } from "../../components/visualizer/AlgorithmVisualizer";

export default function AStarPage() {
  return (
    <AlgorithmVisualizer
      algorithm="a-star"
      title="A* Algorithm"
      shortDescription="A* combines travel cost and heuristic estimate with f(n)=g(n)+h(n), balancing speed and path quality."
      studentExplanation="A* tracks how far it has already traveled (g) and how far it still estimates to go (h). This usually gives the optimal path on a grid with uniform movement cost."
    />
  );
}
