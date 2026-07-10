"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg text-center"
      >

        <div className="text-8xl mb-6">⚠️</div>

        <h1 className="text-5xl font-black text-red-500">
          Something Went Wrong
        </h1>

        <p className="mt-6 text-zinc-400 leading-8">
          An unexpected error occurred while loading this page.
        </p>

        <button
          onClick={reset}
          className="mt-10 rounded-2xl bg-amber-500 px-8 py-4 font-bold text-black transition hover:bg-amber-600"
        >
          Try Again
        </button>

      </motion.div>

    </main>
  );
}