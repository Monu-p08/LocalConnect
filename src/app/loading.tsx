"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center px-6">

      <div className="text-center">

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
          className="mx-auto h-20 w-20 rounded-full border-4 border-zinc-700 border-t-amber-500"
        />

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 1,
          }}
          className="mt-8 text-3xl font-bold text-amber-400"
        >
          Loading...
        </motion.h1>

        <p className="mt-3 text-zinc-400">
          Please wait while we prepare everything.
        </p>

      </div>

    </main>
  );
}