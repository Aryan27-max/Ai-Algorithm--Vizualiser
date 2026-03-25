"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { LandingContent } from "@/components/landing/LandingContent";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          window.clearInterval(interval);
          window.setTimeout(() => setLoading(false), 420);
          return 100;
        }

        const next = current + Math.floor(Math.random() * 7) + 2;
        return Math.min(100, next);
      });
    }, 60);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <AnimatePresence>
        {loading && <LoadingScreen progress={progress} />}
      </AnimatePresence>
      {!loading && <LandingContent />}
    </main>
  );
}

