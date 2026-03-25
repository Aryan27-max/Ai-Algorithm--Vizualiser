"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const heroCopy =
  "AI search algorithms help computers find the best route from one point to another. They explore choices, compare options, and move toward a goal while avoiding blocked paths.";

export function LandingContent() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 py-16">
      <motion.div
        className="glass-panel relative w-full max-w-5xl rounded-3xl p-8 md:p-14"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="pointer-events-none absolute -top-24 left-1/4 h-52 w-52 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

        <motion.p
          className="mb-6 text-sm uppercase tracking-[0.35em] text-cyan-300/85"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          Interactive Graph Search Playground
        </motion.p>

        <motion.h1
          className="font-[family-name:var(--font-orbitron)] text-4xl font-semibold leading-tight text-white md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
        >
          Visualize AI Search Algorithms
        </motion.h1>

        <motion.p
          className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65 }}
        >
          {heroCopy}
        </motion.p>

        <motion.div
          className="mt-11 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <LandingButton href="/best-first-search" label="Best First Search" />
          <LandingButton href="/a-star" label="A* Algorithm" />
        </motion.div>
      </motion.div>
    </section>
  );
}

type LandingButtonProps = {
  href: string;
  label: string;
};

function LandingButton({ href, label }: LandingButtonProps) {
  return (
    <motion.div whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
      <Link
        href={href}
        className="glow-button inline-flex min-w-56 items-center justify-center rounded-xl border border-cyan-300/40 bg-gradient-to-r from-cyan-500/30 to-violet-500/30 px-6 py-3 text-sm font-medium tracking-wide text-white transition hover:border-cyan-200/80 hover:shadow-[0_0_26px_rgba(132,93,255,0.55)]"
      >
        {label}
      </Link>
    </motion.div>
  );
}
