"use client";

import { motion } from "framer-motion";
import { memo } from "react";

type NodeCellProps = {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isOpen: boolean;
  isClosed: boolean;
  isPath: boolean;
  onClick: (row: number, col: number) => void;
};

function getCellClassName({
  isStart,
  isEnd,
  isWall,
  isOpen,
  isClosed,
  isPath,
}: Omit<NodeCellProps, "row" | "col" | "onClick">) {
  if (isStart) {
    return "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.75)]";
  }

  if (isEnd) {
    return "bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.75)]";
  }

  if (isWall) {
    return "bg-zinc-900/95";
  }

  if (isPath) {
    return "bg-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.7)]";
  }

  if (isClosed) {
    return "bg-amber-300/90";
  }

  if (isOpen) {
    return "bg-sky-500/90";
  }

  return "bg-slate-900/65 hover:bg-slate-700/70";
}

function NodeCell(props: NodeCellProps) {
  const className = getCellClassName(props);

  return (
    <motion.button
      type="button"
      onClick={() => props.onClick(props.row, props.col)}
      whileTap={{ scale: 0.88 }}
      animate={{
        opacity: props.isWall ? 0.95 : 1,
        scale: props.isPath ? 1.04 : 1,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`h-5 w-5 rounded-[4px] border border-white/8 transition-colors ${className}`}
      aria-label={`Cell ${props.row}, ${props.col}`}
    />
  );
}

export const MemoNodeCell = memo(NodeCell);
