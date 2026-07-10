"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl text-center"
      >

        <div className="text-8xl mb-6">🚧</div>

        <h1 className="text-7xl font-black text-amber-400">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-white">
          Page Not Found
        </h2>

        <p className="mt-6 text-zinc-400 leading-8">
          Sorry, the page you are looking for doesn't exist,
          has been moved, or the URL is incorrect.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <Link
            href="/"
            className="flex items-center gap-2 rounded-2xl bg-amber-500 px-7 py-4 font-bold text-black transition hover:bg-amber-600"
          >
            <Home size={20} />
            Home
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 rounded-2xl border border-zinc-700 px-7 py-4 font-bold text-white transition hover:bg-zinc-800"
          >
            <Search size={20} />
            Browse Businesses
          </Link>

        </div>

      </motion.div>

    </main>
  );
}