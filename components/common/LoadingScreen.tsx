"use client";

import { motion } from "framer-motion";

type LoadingScreenProps = {
  progress: number;
};

export function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
      className="absolute inset-0 z-50 flex items-center justify-center bg-[#03040a]"
    >
      <div className="w-[min(92vw,520px)] space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 shadow-[0_0_35px_rgba(66,214,255,0.2)] backdrop-blur-xl">
        <h1 className="text-center font-[family-name:var(--font-orbitron)] text-3xl font-semibold tracking-[0.2em] text-white md:text-4xl">
          Algorithm Visualizer
        </h1>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut", duration: 0.28 }}
          />
        </div>
        <p className="text-center text-sm text-slate-300">Loading {progress}%</p>
      </div>
    </motion.section>
  );
}
