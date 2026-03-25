import { Point } from "./types";

export function toKey(row: number, col: number): string {
  return `${row},${col}`;
}

export function fromKey(key: string): Point {
  const [row, col] = key.split(",").map(Number);
  return { row, col };
}

export function manhattan(a: Point, b: Point): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

export function getNeighbors(point: Point, rows: number, cols: number): Point[] {
  const candidates = [
    { row: point.row - 1, col: point.col },
    { row: point.row + 1, col: point.col },
    { row: point.row, col: point.col - 1 },
    { row: point.row, col: point.col + 1 },
  ];

  return candidates.filter(
    (candidate) =>
      candidate.row >= 0 &&
      candidate.row < rows &&
      candidate.col >= 0 &&
      candidate.col < cols,
  );
}

export function reconstructPath(
  parentMap: Map<string, string>,
  startKey: string,
  endKey: string,
): string[] {
  const path: string[] = [];

  if (!parentMap.has(endKey) && startKey !== endKey) {
    return path;
  }

  let current = endKey;
  while (current !== startKey) {
    path.push(current);
    const parent = parentMap.get(current);

    if (!parent) {
      return [];
    }

    current = parent;
  }

  path.reverse();
  return path;
}
