import {
  fromKey,
  getNeighbors,
  manhattan,
  reconstructPath,
  toKey,
} from "./grid";
import { SearchInput, SearchResult } from "./types";

type Score = {
  g: number;
  h: number;
  f: number;
};

export function runAStar(input: SearchInput): SearchResult {
  const startKey = toKey(input.start.row, input.start.col);
  const endKey = toKey(input.end.row, input.end.col);

  const openSet = new Set<string>([startKey]);
  const closedSet = new Set<string>();
  const parentMap = new Map<string, string>();
  const scores = new Map<string, Score>();
  const steps: SearchResult["steps"] = [];

  scores.set(startKey, {
    g: 0,
    h: manhattan(input.start, input.end),
    f: manhattan(input.start, input.end),
  });

  while (openSet.size > 0) {
    let currentKey: string | null = null;
    let bestScore: Score | null = null;

    for (const key of openSet) {
      const score = scores.get(key);
      if (!score) {
        continue;
      }

      if (
        !bestScore ||
        score.f < bestScore.f ||
        (score.f === bestScore.f && score.h < bestScore.h)
      ) {
        bestScore = score;
        currentKey = key;
      }
    }

    if (!currentKey || !bestScore) {
      break;
    }

    openSet.delete(currentKey);
    closedSet.add(currentKey);

    const current = fromKey(currentKey);

    if (currentKey === endKey) {
      steps.push({
        closedKey: currentKey,
        openKeys: [...openSet],
        current,
        cost: { g: bestScore.g, h: bestScore.h, f: bestScore.f },
      });
      const pathKeys = reconstructPath(parentMap, startKey, endKey);
      return { steps, pathKeys, found: true };
    }

    const neighbors = getNeighbors(current, input.rows, input.cols);

    for (const neighbor of neighbors) {
      const neighborKey = toKey(neighbor.row, neighbor.col);
      if (input.walls.has(neighborKey) || closedSet.has(neighborKey)) {
        continue;
      }

      const tentativeG = bestScore.g + 1;
      const previous = scores.get(neighborKey);

      if (!previous || tentativeG < previous.g) {
        const h = manhattan(neighbor, input.end);
        const nextScore = { g: tentativeG, h, f: tentativeG + h };
        scores.set(neighborKey, nextScore);
        parentMap.set(neighborKey, currentKey);
        openSet.add(neighborKey);
      }
    }

    steps.push({
      closedKey: currentKey,
      openKeys: [...openSet],
      current,
      cost: { g: bestScore.g, h: bestScore.h, f: bestScore.f },
    });
  }

  return { steps, pathKeys: [], found: false };
}
