"use client";

import { MemoNodeCell } from "./NodeCell";

type GridProps = {
  rows: number;
  cols: number;
  startKey: string;
  endKey: string;
  walls: Set<string>;
  openSet: Set<string>;
  closedSet: Set<string>;
  pathSet: Set<string>;
  onCellClick: (row: number, col: number) => void;
};

function keyFromPosition(row: number, col: number): string {
  return `${row},${col}`;
}

export function Grid({
  rows,
  cols,
  startKey,
  endKey,
  walls,
  openSet,
  closedSet,
  pathSet,
  onCellClick,
}: GridProps) {
  const cells = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const key = keyFromPosition(row, col);
      cells.push(
        <MemoNodeCell
          key={key}
          row={row}
          col={col}
          isStart={key === startKey}
          isEnd={key === endKey}
          isWall={walls.has(key)}
          isOpen={openSet.has(key)}
          isClosed={closedSet.has(key)}
          isPath={pathSet.has(key)}
          onClick={onCellClick}
        />,
      );
    }
  }

  return (
    <div className="grid-bg rounded-2xl border border-white/15 bg-slate-950/60 p-3 shadow-[inset_0_0_20px_rgba(66,214,255,0.1)]">
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {cells}
      </div>
    </div>
  );
}
