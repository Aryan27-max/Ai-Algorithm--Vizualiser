"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { runAStar } from "@/lib/algorithms/aStar";
import { runBestFirstSearch } from "@/lib/algorithms/bestFirstSearch";
import { toKey } from "@/lib/algorithms/grid";
import { AlgorithmType, StepCost } from "@/lib/algorithms/types";
import { Controls } from "./Controls";
import { Grid } from "./Grid";
import { Legend } from "./Legend";

const ROWS = 20;
const COLS = 20;

const INITIAL_START = { row: 2, col: 3 };
const INITIAL_END = { row: 17, col: 16 };

type EditMode = "wall" | "start" | "end";

type VisualizerProps = {
	algorithm: AlgorithmType;
	title: string;
	shortDescription: string;
	studentExplanation: string;
};

export function AlgorithmVisualizer({
	algorithm,
	title,
	shortDescription,
	studentExplanation,
}: VisualizerProps) {
	const [start, setStart] = useState(INITIAL_START);
	const [end, setEnd] = useState(INITIAL_END);
	const [walls, setWalls] = useState<Set<string>>(new Set());
	const [openSet, setOpenSet] = useState<Set<string>>(new Set());
	const [closedSet, setClosedSet] = useState<Set<string>>(new Set());
	const [pathSet, setPathSet] = useState<Set<string>>(new Set());
	const [editMode, setEditMode] = useState<EditMode>("wall");
	const [speed, setSpeed] = useState(50);
	const [isRunning, setIsRunning] = useState(false);
	const [statusText, setStatusText] = useState("Ready to visualize.");
	const [latestCost, setLatestCost] = useState<StepCost | null>(null);
	const [visitedCount, setVisitedCount] = useState(0);
	const [pathLength, setPathLength] = useState(0);

	const timeoutsRef = useRef<number[]>([]);

	const startKey = useMemo(() => toKey(start.row, start.col), [start]);
	const endKey = useMemo(() => toKey(end.row, end.col), [end]);

	const clearAnimation = useCallback(() => {
		for (const timeout of timeoutsRef.current) {
			window.clearTimeout(timeout);
		}
		timeoutsRef.current = [];
	}, []);

	const clearSearchState = useCallback(() => {
		setOpenSet(new Set());
		setClosedSet(new Set());
		setPathSet(new Set());
		setVisitedCount(0);
		setPathLength(0);
		setLatestCost(null);
	}, []);

	const onCellClick = useCallback(
		(row: number, col: number) => {
			if (isRunning) {
				return;
			}

			const key = toKey(row, col);

			if (editMode === "wall") {
				if (key === startKey || key === endKey) {
					return;
				}

				setWalls((current) => {
					const next = new Set(current);
					if (next.has(key)) {
						next.delete(key);
					} else {
						next.add(key);
					}
					return next;
				});
				return;
			}

			if (editMode === "start" && key !== endKey) {
				setWalls((current) => {
					const next = new Set(current);
					next.delete(key);
					return next;
				});
				setStart({ row, col });
				return;
			}

			if (editMode === "end" && key !== startKey) {
				setWalls((current) => {
					const next = new Set(current);
					next.delete(key);
					return next;
				});
				setEnd({ row, col });
			}
		},
		[editMode, endKey, isRunning, startKey],
	);

	const handleStart = useCallback(() => {
		clearAnimation();
		clearSearchState();
		setIsRunning(true);
		setStatusText("Searching...");

		const input = {
			rows: ROWS,
			cols: COLS,
			start,
			end,
			walls,
		};

		const result =
			algorithm === "a-star" ? runAStar(input) : runBestFirstSearch(input);

		result.steps.forEach((step, index) => {
			const timeout = window.setTimeout(() => {
				setClosedSet((current) => {
					const next = new Set(current);
					next.add(step.closedKey);
					return next;
				});
				setOpenSet(new Set(step.openKeys));
				setVisitedCount(index + 1);
				setLatestCost(step.cost);
			}, index * speed);

			timeoutsRef.current.push(timeout);
		});

		const pathStartDelay = result.steps.length * speed;

		result.pathKeys.forEach((pathKey, index) => {
			const timeout = window.setTimeout(() => {
				setPathSet((current) => {
					const next = new Set(current);
					next.add(pathKey);
					return next;
				});
				setPathLength(index + 1);
			}, pathStartDelay + index * speed);

			timeoutsRef.current.push(timeout);
		});

		const finalTimeout = window.setTimeout(() => {
			setStatusText(result.found ? "Path found." : "No path found.");
			setIsRunning(false);
		}, pathStartDelay + result.pathKeys.length * speed + 20);

		timeoutsRef.current.push(finalTimeout);
	}, [algorithm, clearAnimation, clearSearchState, end, speed, start, walls]);

	const handleReset = useCallback(() => {
		clearAnimation();
		setIsRunning(false);
		setWalls(new Set());
		setStart(INITIAL_START);
		setEnd(INITIAL_END);
		clearSearchState();
		setStatusText("Grid reset.");
	}, [clearAnimation, clearSearchState]);

	const handleRandomize = useCallback(() => {
		if (isRunning) {
			return;
		}

		clearAnimation();
		clearSearchState();
		setStatusText("Random obstacles generated.");

		const next = new Set<string>();
		for (let row = 0; row < ROWS; row += 1) {
			for (let col = 0; col < COLS; col += 1) {
				const key = toKey(row, col);
				if (key === startKey || key === endKey) {
					continue;
				}

				if (Math.random() < 0.26) {
					next.add(key);
				}
			}
		}

		setWalls(next);
	}, [clearAnimation, clearSearchState, endKey, isRunning, startKey]);

	return (
		<main className="min-h-screen px-4 py-8 text-slate-100 md:px-10 md:py-10">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="mx-auto max-w-7xl space-y-6"
			>
				<div className="flex items-center justify-between">
					<Link
						href="/"
						className="text-xs uppercase tracking-[0.24em] text-cyan-300 transition hover:text-cyan-200"
					>
						Back to Landing
					</Link>
					<span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs text-slate-300">
						{algorithm === "a-star" ? "f(n) = g + h" : "h(n) driven"}
					</span>
				</div>

				<div className="grid gap-6 lg:grid-cols-[340px_1fr]">
					<aside className="glass-panel rounded-2xl p-6">
						<h1 className="font-[family-name:var(--font-orbitron)] text-3xl text-white">
							{title}
						</h1>
						<p className="mt-4 text-sm leading-7 text-slate-300">{shortDescription}</p>

						<div className="mt-6 space-y-3 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-slate-200">
							<p>
								<span className="text-cyan-300">Status:</span> {statusText}
							</p>
							<p>
								<span className="text-cyan-300">Visited Nodes:</span> {visitedCount}
							</p>
							<p>
								<span className="text-cyan-300">Path Length:</span> {pathLength}
							</p>
							{latestCost && (
								<p>
									<span className="text-cyan-300">Latest Cost:</span>{" "}
									g={latestCost.g ?? "-"} h={latestCost.h} f={latestCost.f ?? "-"}
								</p>
							)}
						</div>

						<p className="mt-6 text-sm leading-7 text-slate-300">{studentExplanation}</p>
					</aside>

					<section className="space-y-4">
						<Controls
							editMode={editMode}
							setEditMode={setEditMode}
							speed={speed}
							setSpeed={setSpeed}
							onStart={handleStart}
							onReset={handleReset}
							onRandomize={handleRandomize}
							isRunning={isRunning}
						/>

						<Grid
							rows={ROWS}
							cols={COLS}
							startKey={startKey}
							endKey={endKey}
							walls={walls}
							openSet={openSet}
							closedSet={closedSet}
							pathSet={pathSet}
							onCellClick={onCellClick}
						/>

						<Legend />

						<p className="glass-panel rounded-xl p-4 text-sm leading-7 text-slate-300">
							How it works: click cells to place walls, then set start/end points and run
							the search. Blue nodes are discovered candidates, yellow nodes are fully
							explored, and the neon cyan trail is the final route from start to goal.
						</p>
					</section>
				</div>
			</motion.div>
		</main>
	);
}

