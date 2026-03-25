export type Point = {
  row: number;
  col: number;
};

export type AlgorithmType = "best-first" | "a-star";

export type SearchInput = {
  rows: number;
  cols: number;
  start: Point;
  end: Point;
  walls: Set<string>;
};

export type StepCost = {
  g?: number;
  h: number;
  f?: number;
};

export type SearchStep = {
  closedKey: string;
  openKeys: string[];
  current: Point;
  cost: StepCost;
};

export type SearchResult = {
  steps: SearchStep[];
  pathKeys: string[];
  found: boolean;
};
