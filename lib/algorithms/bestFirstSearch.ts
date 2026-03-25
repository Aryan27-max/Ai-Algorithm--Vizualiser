import {
  fromKey,
  getNeighbors,
  manhattan,
  reconstructPath,
  toKey,
} from "./grid";
import { SearchInput, SearchResult } from "./types";

type QueueNode = {
  key: string;
  h: number;
};

export function runBestFirstSearch(input: SearchInput): SearchResult {
  const startKey = toKey(input.start.row, input.start.col);
  const endKey = toKey(input.end.row, input.end.col);

  const visited = new Set<string>();
  const inOpenSet = new Set<string>([startKey]);
  const queue: QueueNode[] = [{ key: startKey, h: manhattan(input.start, input.end) }];
  const parentMap = new Map<string, string>();
  const steps: SearchResult["steps"] = [];

  while (queue.length > 0) {
    queue.sort((a, b) => a.h - b.h);
    const currentNode = queue.shift();

    if (!currentNode || visited.has(currentNode.key)) {
      continue;
    }

    inOpenSet.delete(currentNode.key);
    visited.add(currentNode.key);

    const current = fromKey(currentNode.key);

    if (currentNode.key === endKey) {
      steps.push({
        closedKey: currentNode.key,
        openKeys: [...inOpenSet],
        current,
        cost: { h: currentNode.h },
      });
      const pathKeys = reconstructPath(parentMap, startKey, endKey);
      return { steps, pathKeys, found: true };
    }

    const neighbors = getNeighbors(current, input.rows, input.cols);
    for (const neighbor of neighbors) {
      const neighborKey = toKey(neighbor.row, neighbor.col);
      if (input.walls.has(neighborKey) || visited.has(neighborKey)) {
        continue;
      }

      if (!parentMap.has(neighborKey)) {
        parentMap.set(neighborKey, currentNode.key);
      }

      if (!inOpenSet.has(neighborKey)) {
        inOpenSet.add(neighborKey);
        queue.push({ key: neighborKey, h: manhattan(neighbor, input.end) });
      }
    }

    steps.push({
      closedKey: currentNode.key,
      openKeys: [...inOpenSet],
      current,
      cost: { h: currentNode.h },
    });
  }

  return { steps, pathKeys: [], found: false };
}
